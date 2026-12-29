-- Applied to project pdiypxgvfzaiweiuhstf on 2026-12-18 (via Supabase MCP execute_sql).
-- Paid-event reservations (first use: New Year's Eve White Party 2026).
-- Guests send a reservation REQUEST on the website (no online payment); the resa team collects payment
-- privately and tracks status in the dashboard. Staff can also log phone / Messenger / walk-in bookings.
-- Access: table reservation_admins (separate from events_admins, so sales/marketing don't see event inquiries).

create table if not exists public.reservation_events (
  id text primary key,
  title text not null,
  event_date date not null,
  closes_at timestamptz not null            -- website requests stop after this
);

create table if not exists public.reservation_venues (
  event_id text not null references public.reservation_events(id) on delete cascade,
  venue_id text not null,
  label text not null,
  price integer not null,                    -- PHP per guest
  capacity integer not null,                 -- guests
  sort integer not null default 0,
  primary key (event_id, venue_id)
);

create table if not exists public.event_reservations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  event_id text not null references public.reservation_events(id),
  venue_id text not null,
  guests integer not null check (guests between 1 and 50),
  full_name text not null check (char_length(full_name) between 2 and 120),
  mobile text not null check (char_length(mobile) between 7 and 30),
  email text check (email is null or char_length(email) <= 200),
  notes text check (notes is null or char_length(notes) <= 1000),
  source text not null default 'website' check (source in ('website','phone','messenger','walk-in','other')),
  status text not null default 'new' check (status in ('new','awaiting_payment','paid','cancelled')),
  amount_paid integer check (amount_paid is null or amount_paid >= 0),
  payment_ref text check (payment_ref is null or char_length(payment_ref) <= 200),
  staff_notes text check (staff_notes is null or char_length(staff_notes) <= 5000),
  created_by text,                           -- staff email for dashboard entries; null for website
  client_ip text,
  notified_at timestamptz,
  foreign key (event_id, venue_id) references public.reservation_venues(event_id, venue_id)
);
create index if not exists event_reservations_event_idx on public.event_reservations(event_id, created_at desc);

create table if not exists public.reservation_admins (
  email text primary key,
  added_at timestamptz not null default now()
);

create or replace function public.is_reservation_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.reservation_admins a where a.email = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

alter table public.reservation_events enable row level security;
alter table public.reservation_venues enable row level security;
alter table public.event_reservations enable row level security;
alter table public.reservation_admins enable row level security;

-- Event + venue info (prices, capacities) is public.
drop policy if exists "public read reservation events" on public.reservation_events;
create policy "public read reservation events" on public.reservation_events for select to anon, authenticated using (true);
drop policy if exists "public read reservation venues" on public.reservation_venues;
create policy "public read reservation venues" on public.reservation_venues for select to anon, authenticated using (true);

-- Reservations: dashboard users only. Website guests go through event_reservation_submit().
drop policy if exists "reservation admins read" on public.event_reservations;
create policy "reservation admins read" on public.event_reservations for select to authenticated using (public.is_reservation_admin());
drop policy if exists "reservation admins add" on public.event_reservations;
create policy "reservation admins add" on public.event_reservations for insert to authenticated with check (public.is_reservation_admin());
drop policy if exists "reservation admins update" on public.event_reservations;
create policy "reservation admins update" on public.event_reservations for update to authenticated using (public.is_reservation_admin()) with check (public.is_reservation_admin());
drop policy if exists "reservation admins delete" on public.event_reservations;
create policy "reservation admins delete" on public.event_reservations for delete to authenticated using (public.is_reservation_admin());

revoke all on public.event_reservations from anon;
grant select, insert, update, delete on public.event_reservations to authenticated;
grant select on public.reservation_events, public.reservation_venues to anon, authenticated;
revoke all on public.reservation_admins from anon, authenticated;

-- Staff entries record who added them.
create or replace function public.event_reservations_stamp()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if auth.role() = 'authenticated' then new.created_by := lower(auth.jwt() ->> 'email'); end if;
  return new;
end; $$;
drop trigger if exists event_reservations_stamp on public.event_reservations;
create trigger event_reservations_stamp before insert on public.event_reservations
  for each row execute function public.event_reservations_stamp();

-- Seats per venue that are taken (paid) or on hold (new / awaiting payment). Public: counts only.
create or replace function public.event_reservation_seats(p_event_id text)
returns table (venue_id text, capacity integer, paid integer, pending integer)
language sql stable security definer set search_path = '' as $$
  select v.venue_id, v.capacity,
    coalesce(sum(r.guests) filter (where r.status = 'paid'), 0)::int,
    coalesce(sum(r.guests) filter (where r.status in ('new','awaiting_payment')), 0)::int
  from public.reservation_venues v
  left join public.event_reservations r on r.event_id = v.event_id and r.venue_id = v.venue_id
  where v.event_id = p_event_id
  group by v.venue_id, v.capacity, v.sort order by v.sort;
$$;

-- Website reservation request: honeypot, open window, venue not sold out (paid seats), 3/mobile/day, 8/IP/hour.
create or replace function public.event_reservation_submit(
  p_event_id text, p_venue_id text, p_guests integer, p_full_name text, p_mobile text,
  p_email text, p_notes text, p_website text default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_ip text := public.tabi_client_ip(); v_id uuid; v_cap int; v_paid int; v_closes timestamptz;
begin
  if coalesce(p_website, '') <> '' then raise exception 'rejected'; end if;
  select closes_at into v_closes from public.reservation_events where id = p_event_id;
  if v_closes is null then raise exception 'This event is not taking reservations.'; end if;
  if now() > v_closes then raise exception 'Online reservations for this event are closed. Please call or message our reservations team.'; end if;
  select capacity into v_cap from public.reservation_venues where event_id = p_event_id and venue_id = p_venue_id;
  if v_cap is null then raise exception 'Please choose a venue.'; end if;
  if p_guests is null or p_guests < 1 or p_guests > 20 then raise exception 'Please enter 1 to 20 guests. For bigger groups, call our reservations team.'; end if;
  select coalesce(sum(guests), 0) into v_paid from public.event_reservations
    where event_id = p_event_id and venue_id = p_venue_id and status = 'paid';
  if v_paid + p_guests > v_cap then raise exception 'Sorry, there are not enough slots left at this venue. Please try the other venue or call us.'; end if;
  if coalesce(btrim(p_full_name), '') = '' or coalesce(btrim(p_mobile), '') = '' then raise exception 'Please enter your name and mobile number.'; end if;
  if (select count(*) from public.event_reservations where event_id = p_event_id
      and regexp_replace(mobile, '\D', '', 'g') = regexp_replace(p_mobile, '\D', '', 'g') and created_at > now() - interval '1 day') >= 3 then
    raise exception 'We already received your request. Our reservations team will contact you soon.'; end if;
  if v_ip <> 'unknown' and (select count(*) from public.event_reservations where client_ip = v_ip and created_at > now() - interval '1 hour') >= 8 then
    raise exception 'Too many requests from this connection. Please try again later.'; end if;
  insert into public.event_reservations (event_id, venue_id, guests, full_name, mobile, email, notes, source, client_ip)
  values (p_event_id, p_venue_id, p_guests, btrim(p_full_name), btrim(p_mobile),
          nullif(lower(btrim(coalesce(p_email, ''))), ''), nullif(btrim(coalesce(p_notes, '')), ''), 'website', v_ip)
  returning id into v_id;
  return v_id;
end; $$;

revoke all on function public.event_reservation_submit(text,text,integer,text,text,text,text,text) from public;
grant execute on function public.event_reservation_submit(text,text,integer,text,text,text,text,text) to anon, authenticated;
grant execute on function public.event_reservation_seats(text) to anon, authenticated;
grant execute on function public.is_reservation_admin() to authenticated;

-- First event.
insert into public.reservation_events (id, title, event_date, closes_at)
values ('nye-2026', 'New Year''s Eve White Party', '2026-12-31', '2026-12-31 18:00:00+08')
on conflict (id) do update set title = excluded.title, event_date = excluded.event_date, closes_at = excluded.closes_at;
insert into public.reservation_venues (event_id, venue_id, label, price, capacity, sort) values
  ('nye-2026', 'sundeck', 'Sundeck', 1500, 60, 1),
  ('nye-2026', 'roofdeck', 'Roofdeck', 1000, 100, 2)
on conflict (event_id, venue_id) do update set label = excluded.label, price = excluded.price, capacity = excluded.capacity, sort = excluded.sort;

insert into public.reservation_admins (email) values
  ('reservations@zhostel.com'), ('it@virginbeachresort.com'), ('sales.manager@zhostel.com'), ('marketing@virginbeachresort.com')
on conflict (email) do nothing;

-- 2026-12-18: Front office added (to check website bookings).
insert into public.reservation_admins (email) values ('fo@zhostel.com') on conflict (email) do nothing;

-- 2026-12-23: Accounting added.
insert into public.reservation_admins (email) values ('accounting.manager@zhostel.com'), ('accounting.supervisor@virginbeachresort.com') on conflict (email) do nothing;

-- 2026-12-23: email now required on website requests (event_reservation_submit checks a valid email).

-- 2026-12-28: Roofdeck capacity lowered from 150 to 100 (applied to live DB; no reservations changed).

-- 2026-12-29: Operations added.
insert into public.reservation_admins (email) values ('operations@zhostel.com') on conflict (email) do nothing;
