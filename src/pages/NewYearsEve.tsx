import { track } from "../utils/track";
import { PhotoRiver, zoom } from "../components/Alive";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { nye, type NyeVenue } from "../data/nye";
import { usePageMeta } from "../utils/meta";
import { supabase } from "../lib/supabase";
import "./pages.css";
import "./NewYearsEve.css";

const php = (n: number) => `PHP ${n.toLocaleString("en-PH")}`;
type Seats = Record<string, { capacity: number; paid: number }>;
type Phase = "open" | "closed" | "over";
const phaseNow = (): Phase => {
  const t = Date.now();
  return t >= Date.parse(nye.endsAt) ? "over" : t >= Date.parse(nye.closesAt) ? "closed" : "open";
};

/** New Year's Eve White Party: event page + reservation request form (payment is collected by the resa team). */
export default function NewYearsEve() {
  usePageMeta({
    title: "New Year's Eve White Party at Z Hostel | Sundeck & Roofdeck",
    path: nye.path,
    description: "Thursday, Dec 31, 7PM til late. Sundeck PHP 1,500 or Roofdeck PHP 1,000 per pax, with drinks, a shooter and an open buffet of bar bites. Dress code: white.",
    image: `https://zhostel.com${nye.og}`,
  });

  const [phase] = useState<Phase>(phaseNow);
  const [seats, setSeats] = useState<Seats>({});
  const [venue, setVenue] = useState<string>("");
  const formRef = useRef<HTMLElement>(null);

  useEffect(() => {
    supabase().rpc("event_reservation_seats", { p_event_id: nye.eventId }).then(({ data }) => {
      const s: Seats = {};
      for (const r of (data as { venue_id: string; capacity: number; paid: number }[] | null) ?? []) s[r.venue_id] = { capacity: r.capacity, paid: r.paid };
      setSeats(s);
    });
    // Poster / social links: /events/new-years-eve/?venue=roofdeck#reserve
    const v = new URLSearchParams(window.location.search).get("venue");
    if (v && nye.venues.some((x) => x.id === v)) setVenue(v);
    if (v || window.location.hash === "#reserve") setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
  }, []);

  const soldOut = (id: string) => { const s = seats[id]; return !!s && s.paid >= s.capacity; };
  const reserve = (id: string) => { setVenue(id); formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  return (
    <div className="nye">
      <section className="nye-hero" aria-labelledby="nye-title">
        <div className="container nye-hero__inner">
          <div className="nye-hero__text">
            <p className="nye-kicker">{nye.presents}</p>
            <h1 id="nye-title">New Year's Eve<br />White Party</h1>
            <div className="nye-when">
              <p className="nye-date"><span className="sr-only">{nye.dateLong}: </span><span aria-hidden="true">12.31.26</span></p>
              <p className="nye-addr">5660 Don Pedro Street,<br />Poblacion Makati City</p>
            </div>
            <p className="nye-where"><span>At the</span> <b>Sundeck</b> <span>&amp;</span> <b>Roofdeck</b></p>
            <p className="nye-meta">{nye.time} · Dress code: <b>{nye.dressCode}</b></p>
            <p className="nye-intro">{nye.intro}</p>
            {phase === "over" ? (
              <p className="nye-note">This party is over. Thank you for celebrating with us! See what's next on our <Link to="/events-and-activities/">events page</Link>.</p>
            ) : (
              <div className="nye-actions">
                {phase === "open" && <a className="nye-btn" href="#reserve" onClick={(e) => { e.preventDefault(); formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>Reserve your slot</a>}
                <a className="nye-btn nye-btn--ghost" href="#venues">See prices</a>
              </div>
            )}
          </div>
          <div className="nye-hero__posters">
            {nye.venues.map((v) => (
              <a key={v.id} className={`nye-hero__poster nye-hero__poster--${v.id}`} href={v.posterFull} target="_blank" rel="noopener noreferrer">
                <img data-zoom={v.posterFull} src={v.poster} width={720} height={900} alt={v.alt} fetchPriority="high" />
                <span className="sr-only"> (view the full poster)</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="nye-sec nye-light" id="venues" aria-labelledby="nye-venues">
        <div className="container">
          <p className="nye-kicker">Pick your spot</p>
          <h2 id="nye-venues">Two decks. One party.</h2>
          <p className="nye-lead">Drinks, a shooter and the open buffet are included on both decks.</p>
          <div className="nye-venues">
            {nye.venues.map((v) => (
              <article key={v.id} className="nye-venue">
                <div className="nye-venue__img zoomable">
                  <img {...zoom} src={v.photo} width={1000} height={667} alt={v.photoAlt} loading="lazy" />
                </div>
                <div className="nye-venue__body">
                  <h3>{v.name}</h3>
                  <p className="nye-price"><span>PHP</span> <b>{v.price.toLocaleString("en-PH")}</b> <span>per pax</span></p>
                  <p className="nye-venue__line">{v.line}{v.extra ? <><br /><b>{v.extra}</b></> : null}</p>
                  {soldOut(v.id) ? <p className="nye-soldout">Sold out</p> : phase === "open" ? (
                    <button type="button" className="nye-btn" onClick={() => reserve(v.id)}>Reserve the {v.name}</button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nye-sec nye-sec--alt" aria-labelledby="nye-inc">
        <div className="container">
          <p className="nye-kicker">Party inclusions</p>
          <h2 id="nye-inc">What's included</h2>
          <ul className="nye-inc">
            {nye.inclusions.map((i) => (
              <li key={i.title}><b>{i.title}</b><span>{i.text}</span></li>
            ))}
            <li className="nye-inc--sundeck"><b>Sundeck only</b><span>Exclusive Sundeck access for a premium view of the fireworks display</span></li>
          </ul>
          <dl className="nye-facts">
            <div><dt>When</dt><dd>{nye.dateLong}, {nye.time}</dd></div>
            <div><dt>Dress code</dt><dd>{nye.dressCode}</dd></div>
            <div><dt>Where</dt><dd>{nye.address}</dd></div>
          </dl>
        </div>
      </section>

      <PhotoRiver set="nye" title="New Year’s Eve at Z, so far" />

      <section className="nye-sec nye-light" id="reserve" ref={formRef} aria-labelledby="nye-res">
        <div className="container">
          <p className="nye-kicker">Reservations</p>
          <h2 id="nye-res">Reserve your slot</h2>
          <ol className="nye-steps">
            {nye.steps.map((s, i) => (
              <li key={s.title}><span className="nye-steps__n">{i + 1}</span><b>{s.title}</b><span>{s.text}</span></li>
            ))}
          </ol>
          <div className="nye-res">
            <div className="nye-res__form">
              {phase === "open" ? (
                <ReserveForm venue={venue} setVenue={setVenue} soldOut={soldOut} />
              ) : phase === "closed" ? (
                <div className="nye-done"><h3>Online requests are closed</h3><p>Call or text us at <a href={`tel:${nye.contact.phoneTel}`}>{nye.contact.phoneDisplay}</a> to check for last-minute slots.</p></div>
              ) : (
                <div className="nye-done"><h3>This party is over</h3><p>Thank you for celebrating with us. Happy New Year!</p></div>
              )}
            </div>
            <aside className="nye-res__side" aria-label="Contact the reservations team">
              <h3>Prefer to talk?</h3>
              <p>Our reservations team can take your booking directly.</p>
              <ul className="nye-contact">
                <li><a href={`tel:${nye.contact.phoneTel}`}>Call {nye.contact.phoneDisplay}</a></li>
                <li><a href={`sms:${nye.contact.phoneTel}`}>Text {nye.contact.phoneDisplay}</a></li>
                <li><a href={nye.contact.messenger} target="_blank" rel="noopener noreferrer">Message us on Facebook<span className="sr-only"> (opens Messenger)</span></a></li>
                <li><a href={`mailto:${nye.contact.email}?subject=${encodeURIComponent("New Year's Eve White Party reservation")}`}>Email {nye.contact.email}</a></li>
              </ul>
              <p className="nye-safety"><b>Stay safe:</b> {nye.safety}</p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

function ReserveForm({ venue, setVenue, soldOut }: { venue: string; setVenue: (v: string) => void; soldOut: (id: string) => boolean }) {
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ v: NyeVenue; guests: number } | null>(null);
  const sel = nye.venues.find((v) => v.id === venue);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!sel) { setError("Please choose the Sundeck or the Roofdeck."); return; }
    if (name.trim().length < 2) { setError("Please enter your full name."); return; }
    if (mobile.replace(/\D/g, "").length < 10) { setError("Please enter a valid mobile number, e.g. 0917 123 4567."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setError("Please enter a valid email address."); return; }
    setBusy(true);
    const sb = supabase();
    const { data: id, error } = await sb.rpc("event_reservation_submit", {
      p_event_id: nye.eventId, p_venue_id: sel.id, p_guests: guests, p_full_name: name, p_mobile: mobile,
      p_email: email, p_notes: notes, p_website: website,
    });
    setBusy(false);
    if (error) {
      const msg = error.message && !/rejected|permission|function/i.test(error.message) ? error.message : "Something went wrong. Please try again, or call us.";
      setError(msg); return;
    }
    sb.functions.invoke("reservation-notify", { body: { id } }).catch(() => {});
    track("nye_reservation_request", { deck: sel.name, guests, value: sel.price * guests, currency: "PHP" });
    setDone({ v: sel, guests });
  }

  if (done) {
    return (
      <div className="nye-done" role="status">
        <h3>Request received. Thank you!</h3>
        <p><b>{done.guests} {done.guests === 1 ? "guest" : "guests"} at the {done.v.name}</b>: {php(done.v.price * done.guests)} in total ({php(done.v.price)} per pax).</p>
        <p>Our reservations team will contact you at <b>{mobile}</b> with the payment details. <b>Your slots are reserved once payment is received.</b></p>
        <p className="nye-safety">{nye.safety}</p>
      </div>
    );
  }

  return (
    <form className="nye-form" onSubmit={submit} noValidate>
      <fieldset>
        <legend>Choose your deck</legend>
        <div className="nye-pick">
          {nye.venues.map((v) => {
            const out = soldOut(v.id);
            return (
              <label key={v.id} className={`nye-pick__opt${venue === v.id ? " is-on" : ""}${out ? " is-out" : ""}`}>
                <input type="radio" name="venue" value={v.id} checked={venue === v.id} disabled={out} onChange={() => setVenue(v.id)} />
                <b>{v.name}</b><span>{out ? "Sold out" : `${php(v.price)} per pax`}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="nye-row">
        <label htmlFor="nye-guests">Number of guests</label>
        <select id="nye-guests" value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
          {Array.from({ length: nye.maxGuests }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
        <p className="nye-hint">More than {nye.maxGuests}? Call us and we'll sort it out.</p>
      </div>
      {sel && <p className="nye-total">Total: <b>{php(sel.price * guests)}</b> <span>({guests} × {php(sel.price)}, paid to our reservations team)</span></p>}
      <div className="nye-row">
        <label htmlFor="nye-name">Full name</label>
        <input id="nye-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} required />
      </div>
      <div className="nye-row nye-row--2">
        <div>
          <label htmlFor="nye-mobile">Mobile number</label>
          <input id="nye-mobile" type="tel" autoComplete="tel" inputMode="tel" placeholder="0917 123 4567" value={mobile} onChange={(e) => setMobile(e.target.value)} maxLength={30} required />
        </div>
        <div>
          <label htmlFor="nye-email">Email</label>
          <input id="nye-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} required />
        </div>
      </div>
      <div className="nye-row">
        <label htmlFor="nye-notes">Anything we should know? <span className="nye-opt">(optional)</span></label>
        <textarea id="nye-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={1000} />
      </div>
      <div className="nye-hp" aria-hidden="true">
        <label htmlFor="nye-website">Website</label>
        <input id="nye-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      {error && <p className="nye-error" role="alert">{error}</p>}
      <button className="nye-btn nye-btn--full" type="submit" disabled={busy}>{busy ? "Sending…" : "Send reservation request"}</button>
      <p className="nye-hint">Nothing to pay on this website. We only use your details to arrange your reservation.</p>
    </form>
  );
}
