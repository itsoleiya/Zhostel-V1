import { useEffect, useState } from "react";
import { nye } from "../data/nye";
import { upcomingEvents, upcomingSection } from "../data/upcoming";
import type { UpcomingEvent } from "../data/types";
import { assetUrl } from "../utils/assets";
import { zoom } from "./Alive";
import "./Upcoming.css";

const pad = (n: number) => String(n).padStart(2, "0");

function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(t);
  }, [intervalMs]);
  return now;
}

function Countdown({ event, now }: { event: UpcomingEvent; now: number }) {
  const start = Date.parse(event.startsAt);
  const end = Date.parse(event.endsAt);
  if (now >= start && now < end) {
    return <p className="upc-live"><span aria-hidden="true" />Happening now</p>;
  }
  const s = Math.max(0, Math.floor((start - now) / 1000));
  const parts = [
    { v: Math.floor(s / 86400), l: "Days" },
    { v: Math.floor((s % 86400) / 3600), l: "Hrs" },
    { v: Math.floor((s % 3600) / 60), l: "Min" },
    { v: s % 60, l: "Sec" },
  ];
  return (
    <div className="upc-count">
      {/* Screen readers get one calm sentence instead of a ticking clock. */}
      <p className="sr-only">Starts in {parts[0].v} days and {parts[1].v} hours.</p>
      <ul aria-hidden="true">
        {parts.map((p) => (
          <li key={p.l}><b>{pad(p.v)}</b><span>{p.l}</span></li>
        ))}
      </ul>
    </div>
  );
}

function isExternal(url: string) { return /^https?:\/\//.test(url); }

function Btn({ href, kind, children }: { href: string; kind: "primary" | "ghost"; children: React.ReactNode }) {
  const ext = isExternal(href);
  // Relative URLs point at static pages in this site (e.g. events/new-years-eve/); prefix the deploy base.
  if (!ext && !href.startsWith("/")) href = import.meta.env.BASE_URL + href;
  return (
    <a className={`upc-btn upc-btn--${kind}`} href={href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}>
      {children}{ext && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Options that are fully paid, from the same live count the reservation page uses. */
function useSoldOut(eventId?: string) {
  const [full, setFull] = useState<string[]>([]);
  useEffect(() => {
    if (!eventId) return;
    let on = true;
    import("../lib/supabase").then(({ supabase }) => supabase().rpc("event_reservation_seats", { p_event_id: eventId })).then(({ data }) => {
      if (on) setFull(((data as { venue_id: string; capacity: number; paid: number }[] | null) ?? []).filter((r) => r.paid >= r.capacity).map((r) => r.venue_id));
    }).catch(() => {});
    return () => { on = false; };
  }, [eventId]);
  return full;
}

/** "Coming up" event cards with live countdowns. One event = one centered card; two or more = two columns. */
export default function Upcoming({ id = "coming-up" }: { id?: string }) {
  const now = useNow();
  const live = upcomingEvents.filter((e) => now < Date.parse(e.endsAt));
  const full = useSoldOut(live.length === 1 ? live[0].reservationsId : undefined);
  if (live.length === 0) return null;
  const [only] = live;
  const closed = Boolean(only.closesAt && now >= Date.parse(only.closesAt));

  if (live.length === 1 && only.options) {
    return (
      <section className="upc upc--feature" id={id} aria-labelledby={`${id}-title`}>
        <div className="container">
          <header className="upc-head">
            <div>
              <p className="upc-kicker">{upcomingSection.kicker}</p>
              <h2 className="upc-card__title" id={`${id}-title`}>{only.title}</h2>
            </div>
            <div className="upc-head__when">
              <p className="upc-date">{only.dateText}</p>
              <p className="upc-venue">{only.venue}</p>
              <Countdown event={only} now={now} />
            </div>
          </header>
          <ul className="upc-options">
            {only.options.map((o) => (
              <li key={o.name}>
                <img {...zoom} src={assetUrl(o.photo)} width={1000} height={667} alt={o.alt} decoding="async" />
                <div className="upc-option__row">
                  <h3>{o.name}</h3>
                  <p className="upc-option__price"><b>{o.price}</b> per person</p>
                </div>
                <p className="upc-option__line">{o.line}</p>
                {full.includes(o.id) ? <p className="upc-soldout">Sold out</p> : now >= Date.parse(only.startsAt) ? null : closed ? <a className="upc-btn upc-btn--primary" href={`tel:${nye.contact.phoneTel}`}>Call for last-minute slots</a> : <Btn href={o.url} kind="primary">Reserve the {o.name}</Btn>}
              </li>
            ))}
          </ul>
          <div className="upc-both">
            <p><b>Included on both decks:</b> {only.included?.join(" · ")}. Dress code: white.</p>
            <a href={only.secondary.url} target="_blank" rel="noopener noreferrer">{only.secondary.label}<span className="sr-only"> (book a room, opens in a new tab)</span></a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`upc${live.length === 1 ? " upc--single" : ""}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <p className="upc-kicker">{upcomingSection.kicker}</p>
        <h2 className="upc-title" id={`${id}-title`}>{upcomingSection.title}</h2>
        <div className="upc-grid">
          {live.map((e) => (
            <article className="upc-card" key={e.id} aria-labelledby={`${id}-${e.id}`}>
              <img className="upc-card__img" src={/^(https?:)?\/\//.test(e.image) ? e.image : import.meta.env.BASE_URL + e.image} alt={e.imageAlt} loading="lazy" decoding="async" />
              <div className="upc-card__body">
                <p className="upc-pill"><span aria-hidden="true" />{e.tag}</p>
                <h3 className="upc-card__title" id={`${id}-${e.id}`}>{e.title}</h3>
                <p className="upc-date">{e.dateText}</p>
                <p className="upc-venue">{e.venue}</p>
                <Countdown event={e} now={now} />
                <p className="upc-desc">{e.description}</p>
                <div className="upc-actions">
                  <Btn href={e.primary.url} kind="primary">{e.primary.label}</Btn>
                  <Btn href={e.secondary.url} kind="ghost">{e.secondary.label}</Btn>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
