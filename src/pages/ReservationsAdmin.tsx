import { useCallback, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { nye } from "../data/nye";
import { Login } from "./CareersAdmin";
import "./CareersAdmin.css";
import "./ReservationsAdmin.css";

type Row = {
  id: string; created_at: string; venue_id: string; guests: number; full_name: string; mobile: string; email: string | null;
  notes: string | null; source: string; status: string; amount_paid: number | null; payment_ref: string | null;
  staff_notes: string | null; created_by: string | null;
};
type Venue = { venue_id: string; label: string; price: number; capacity: number };

const EVENT_ID = nye.eventId;
const STATUSES = [
  { value: "new", label: "New" },
  { value: "awaiting_payment", label: "Awaiting payment" },
  { value: "paid", label: "Paid / confirmed" },
  { value: "cancelled", label: "Cancelled" },
];
const SOURCES = [
  { value: "website", label: "Website" }, { value: "phone", label: "Phone / text" }, { value: "messenger", label: "Messenger" },
  { value: "walk-in", label: "Walk-in" }, { value: "other", label: "Other" },
];
const label = (list: { value: string; label: string }[], v: string) => list.find((x) => x.value === v)?.label ?? v;
const php = (n: number) => "₱" + n.toLocaleString("en-PH");
const fmt = (iso: string) => new Date(iso).toLocaleString("en-PH", { timeZone: "Asia/Manila", dateStyle: "medium", timeStyle: "short" });

function Reservations({ email }: { email: string }) {
  const sb = supabase();
  const [rows, setRows] = useState<Row[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("all");
  const [venue, setVenue] = useState("all");
  const [q, setQ] = useState("");
  const [adding, setAdding] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    const [r, v] = await Promise.all([
      sb.from("event_reservations")
        .select("id, created_at, venue_id, guests, full_name, mobile, email, notes, source, status, amount_paid, payment_ref, staff_notes, created_by")
        .eq("event_id", EVENT_ID).order("created_at", { ascending: false }).limit(2000),
      sb.from("reservation_venues").select("venue_id, label, price, capacity").eq("event_id", EVENT_ID).order("sort"),
    ]);
    if (r.error || v.error) setError("Couldn't load reservations. Refresh the page or sign in again.");
    setRows((r.data as Row[]) ?? []);
    setVenues((v.data as Venue[]) ?? []);
    setLoading(false);
  }, [sb]);
  useEffect(() => { load(); }, [load]);

  const vmap = useMemo(() => Object.fromEntries(venues.map((v) => [v.venue_id, v])), [venues]);
  const due = (r: Row) => (vmap[r.venue_id]?.price ?? 0) * r.guests;

  const perVenue = venues.map((v) => {
    const mine = rows.filter((r) => r.venue_id === v.venue_id);
    const paid = mine.filter((r) => r.status === "paid").reduce((a, r) => a + r.guests, 0);
    const pending = mine.filter((r) => r.status === "new" || r.status === "awaiting_payment").reduce((a, r) => a + r.guests, 0);
    const collected = mine.filter((r) => r.status === "paid").reduce((a, r) => a + (r.amount_paid ?? due(r)), 0);
    return { ...v, paid, pending, collected };
  });
  const counts: Record<string, number> = { all: rows.length };
  for (const r of rows) counts[r.status] = (counts[r.status] ?? 0) + 1;

  const shown = rows.filter((r) => (status === "all" || r.status === status) && (venue === "all" || r.venue_id === venue)
    && (!q.trim() || `${r.full_name} ${r.mobile} ${r.email ?? ""} ${r.payment_ref ?? ""}`.toLowerCase().includes(q.trim().toLowerCase())));

  const patch = (id: string, change: Partial<Row>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...change } : r)));
  async function save(r: Row, change: Partial<Row>) {
    const prev: Partial<Row> = {};
    for (const k of Object.keys(change) as (keyof Row)[]) (prev as Record<string, unknown>)[k] = r[k];
    patch(r.id, change);
    const { error } = await sb.from("event_reservations").update(change).eq("id", r.id);
    if (error) { patch(r.id, prev); alert("Couldn't save. Try again."); }
  }
  async function setRowStatus(r: Row, value: string) {
    if (value === "paid") {
      const v = vmap[r.venue_id];
      const others = rows.filter((x) => x.venue_id === r.venue_id && x.status === "paid" && x.id !== r.id).reduce((a, x) => a + x.guests, 0);
      if (v && others + r.guests > v.capacity && !confirm(`This puts the ${v.label} over its limit of ${v.capacity} guests. Mark as paid anyway?`)) return;
      const change: Partial<Row> = { status: value };
      if (r.amount_paid == null) change.amount_paid = due(r);
      return save(r, change);
    }
    return save(r, { status: value });
  }
  async function remove(r: Row) {
    if (!confirm(`Delete the reservation of ${r.full_name}? This can't be undone. (To keep a record, set it to Cancelled instead.)`)) return;
    const { error } = await sb.from("event_reservations").delete().eq("id", r.id);
    if (error) alert("Couldn't delete. Try again."); else setRows((rs) => rs.filter((x) => x.id !== r.id));
  }

  function exportCsv() {
    const head = ["Received", "Name", "Mobile", "Email", "Venue", "Guests", "Amount due", "Status", "Amount paid", "Payment ref", "Source", "Added by", "Guest notes", "Team notes"];
    const cell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = rows.slice().sort((a, b) => a.full_name.localeCompare(b.full_name)).map((r) => [
      fmt(r.created_at), r.full_name, r.mobile, r.email, vmap[r.venue_id]?.label ?? r.venue_id, r.guests, due(r),
      label(STATUSES, r.status), r.amount_paid, r.payment_ref, label(SOURCES, r.source), r.created_by ?? "website", r.notes, r.staff_notes,
    ].map(cell).join(","));
    const blob = new Blob(["\ufeff" + [head.map(cell).join(","), ...lines].join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `nye-white-party-reservations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  return (
    <>
      <div className="rv-venues">
        {perVenue.map((v) => (
          <div key={v.venue_id} className={`rv-venue${v.paid >= v.capacity ? " is-full" : ""}`}>
            <h2>{v.label} <span className="ca-muted">{php(v.price)}/pax</span></h2>
            <div className="rv-bar" aria-hidden="true">
              <i style={{ width: `${Math.min(100, (v.paid / v.capacity) * 100)}%` }} />
              <i className="rv-bar__pending" style={{ width: `${Math.min(100 - Math.min(100, (v.paid / v.capacity) * 100), (v.pending / v.capacity) * 100)}%` }} />
            </div>
            <p><b>{v.paid}</b> of {v.capacity} paid · <b>{v.pending}</b> waiting for payment · <b>{Math.max(0, v.capacity - v.paid)}</b> left</p>
            <p className="ca-small">Collected: <b>{php(v.collected)}</b>{v.paid >= v.capacity ? <> · <b className="rv-full">FULL</b></> : null}</p>
          </div>
        ))}
      </div>

      <div className="ca-tabbar">
        <button className="ca-btn ca-btn--primary" onClick={() => setAdding((a) => !a)}>{adding ? "Close" : "+ Add reservation"}</button>
        <span className="rv-tools">
          <button className="ca-btn" onClick={exportCsv} disabled={!rows.length}>Download Excel (CSV)</button>
          <button className="ca-btn" onClick={load}>Refresh</button>
        </span>
      </div>
      {adding && <AddForm venues={venues} email={email} onAdded={(r) => { setRows((rs) => [r, ...rs]); setAdding(false); }} />}

      <div className="ca-stats rv-stats">
        {[{ value: "all", label: "All" }, ...STATUSES].map((s) => (
          <button key={s.value} className={`ca-stat${status === s.value ? " is-active" : ""}`} onClick={() => setStatus(s.value)}>
            <b>{counts[s.value] ?? 0}</b><span>{s.label}</span>
          </button>
        ))}
      </div>
      <div className="ca-filters">
        <select value={venue} onChange={(e) => setVenue(e.target.value)} aria-label="Venue">
          <option value="all">All venues</option>
          {venues.map((v) => <option key={v.venue_id} value={v.venue_id}>{v.label}</option>)}
        </select>
        <input type="search" placeholder="Search name, mobile, email or payment ref" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
      </div>
      {error && <p className="ca-error">{error}</p>}
      {loading ? <p className="ca-muted">Loading reservations…</p> : shown.length === 0 ? (
        <p className="ca-muted">No reservations {rows.length ? "match these filters" : "yet"}.</p>
      ) : (
        <ul className="ca-list">
          {shown.map((r) => (
            <li key={r.id} className={`ca-card rv-card rv-card--${r.status}`}>
              <div className="ca-card__main">
                <h2>{r.full_name}</h2>
                <p className="ca-pos">{vmap[r.venue_id]?.label ?? r.venue_id} · {r.guests} guest{r.guests === 1 ? "" : "s"} · {php(due(r))} due</p>
                <p className="ca-contact">
                  <a href={`tel:${r.mobile.replace(/[^\d+]/g, "")}`}>{r.mobile}</a>
                  {r.email ? <> · <a href={`mailto:${r.email}`}>{r.email}</a></> : null}
                </p>
                <p className="ca-muted ca-small">{label(SOURCES, r.source)} · {fmt(r.created_at)}{r.created_by ? ` · added by ${r.created_by}` : ""}</p>
                {r.notes && <p className="ca-message">{r.notes}</p>}
              </div>
              <div className="ca-card__side">
                <label className="ca-small" htmlFor={`st-${r.id}`}>Status</label>
                <select id={`st-${r.id}`} value={r.status} onChange={(e) => setRowStatus(r, e.target.value)}>
                  {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                <label className="ca-small" htmlFor={`am-${r.id}`}>Amount paid (₱)</label>
                <input id={`am-${r.id}`} type="number" min={0} inputMode="numeric" defaultValue={r.amount_paid ?? ""} key={`am-${r.amount_paid}`}
                  onBlur={(e) => { const v = e.target.value === "" ? null : Math.max(0, Math.round(Number(e.target.value))); if (v !== r.amount_paid) save(r, { amount_paid: v }); }} />
                <label className="ca-small" htmlFor={`rf-${r.id}`}>Payment reference</label>
                <input id={`rf-${r.id}`} defaultValue={r.payment_ref ?? ""} maxLength={200} placeholder="e.g. GCash ref no."
                  onBlur={(e) => { const v = e.target.value.trim() || null; if (v !== r.payment_ref) save(r, { payment_ref: v }); }} />
                <label className="ca-small" htmlFor={`nt-${r.id}`}>Team notes</label>
                <textarea id={`nt-${r.id}`} rows={2} defaultValue={r.staff_notes ?? ""} maxLength={5000}
                  onBlur={(e) => { const v = e.target.value.trim() || null; if (v !== r.staff_notes) save(r, { staff_notes: v }); }} />
                <button className="ca-btn ca-btn--danger" onClick={() => remove(r)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function AddForm({ venues, email, onAdded }: { venues: Venue[]; email: string; onAdded: (r: Row) => void }) {
  const sb = supabase();
  const [f, setF] = useState({ venue_id: venues[0]?.venue_id ?? "", guests: "2", full_name: "", mobile: "", email: "", source: "phone", status: "awaiting_payment", amount_paid: "", payment_ref: "", staff_notes: "" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((x) => ({ ...x, [k]: e.target.value }));
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    const guests = Math.round(Number(f.guests));
    if (!f.venue_id || !(guests >= 1 && guests <= 50)) { setErr("Choose a venue and 1 to 50 guests."); return; }
    if (f.full_name.trim().length < 2 || f.mobile.replace(/\D/g, "").length < 7) { setErr("Enter the guest's name and mobile number."); return; }
    setBusy(true);
    const v = venues.find((x) => x.venue_id === f.venue_id)!;
    const amount = f.amount_paid === "" ? (f.status === "paid" ? v.price * guests : null) : Math.max(0, Math.round(Number(f.amount_paid)));
    const { data, error } = await sb.from("event_reservations").insert({
      event_id: EVENT_ID, venue_id: f.venue_id, guests, full_name: f.full_name.trim(), mobile: f.mobile.trim(),
      email: f.email.trim().toLowerCase() || null, source: f.source, status: f.status, amount_paid: amount,
      payment_ref: f.payment_ref.trim() || null, staff_notes: f.staff_notes.trim() || null,
    }).select("id, created_at, venue_id, guests, full_name, mobile, email, notes, source, status, amount_paid, payment_ref, staff_notes, created_by").single();
    setBusy(false);
    if (error) { setErr("Couldn't save. Check the details and try again."); return; }
    onAdded(data as Row);
  }
  return (
    <form className="rv-add" onSubmit={submit}>
      <h2 className="ca-h2">Add a phone, Messenger or walk-in reservation</h2>
      <div className="rv-add__grid">
        <label>Venue<select value={f.venue_id} onChange={set("venue_id")}>{venues.map((v) => <option key={v.venue_id} value={v.venue_id}>{v.label} ({php(v.price)}/pax)</option>)}</select></label>
        <label>Guests<input type="number" min={1} max={50} value={f.guests} onChange={set("guests")} /></label>
        <label>Booked through<select value={f.source} onChange={set("source")}>{SOURCES.filter((s) => s.value !== "website").map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></label>
        <label>Guest name<input value={f.full_name} onChange={set("full_name")} maxLength={120} /></label>
        <label>Mobile<input value={f.mobile} onChange={set("mobile")} maxLength={30} /></label>
        <label>Email (optional)<input type="email" value={f.email} onChange={set("email")} maxLength={200} /></label>
        <label>Status<select value={f.status} onChange={set("status")}>{STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></label>
        <label>Amount paid ₱ (optional)<input type="number" min={0} value={f.amount_paid} onChange={set("amount_paid")} /></label>
        <label>Payment reference (optional)<input value={f.payment_ref} onChange={set("payment_ref")} maxLength={200} /></label>
      </div>
      <label>Team notes (optional)<textarea rows={2} value={f.staff_notes} onChange={set("staff_notes")} maxLength={5000} /></label>
      {err && <p className="ca-error">{err}</p>}
      <p className="ca-muted ca-small">Saved as added by {email}.</p>
      <button className="ca-btn ca-btn--primary" type="submit" disabled={busy}>{busy ? "Saving…" : "Save reservation"}</button>
    </form>
  );
}

/** NYE White Party reservations dashboard at /events/new-years-eve/admin/. Access: Supabase login + table reservation_admins. */
export default function ReservationsAdmin() {
  const sb = supabase();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    document.title = "NYE White Party reservations | Z Hostel";
    const robots = document.createElement("meta");
    robots.name = "robots"; robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    sb.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => { sub.subscription.unsubscribe(); robots.remove(); };
  }, [sb]);
  useEffect(() => {
    if (!session) { setAllowed(null); return; }
    sb.rpc("is_reservation_admin").then(({ data }) => setAllowed(data === true));
  }, [session, sb]);

  if (!ready) return <div className="ca-shell"><p className="ca-muted">Loading…</p></div>;
  if (!session) return <Login title="NYE White Party reservations" />;
  if (allowed === null) return <div className="ca-shell"><p className="ca-muted">Checking access…</p></div>;
  if (!allowed) {
    return (
      <div className="ca-shell ca-narrow">
        <h1>No access</h1>
        <p>{session.user.email} doesn't have access to reservations. Ask IT to add you.</p>
        <button className="ca-btn" onClick={() => sb.auth.signOut()}>Sign out</button>
      </div>
    );
  }
  return (
    <div className="ca-shell">
      <header className="ca-top">
        <div><p className="ca-brand">Z Hostel</p><h1>NYE White Party reservations</h1></div>
        <div className="ca-top__right">
          <span className="ca-muted ca-small">{session.user.email}</span>
          <button className="ca-btn" onClick={() => sb.auth.signOut()}>Sign out</button>
        </div>
      </header>
      <Reservations email={session.user.email ?? ""} />
    </div>
  );
}
