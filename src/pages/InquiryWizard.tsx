import { track } from "../utils/track";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ADDITIONAL_GUEST_RATE, MENU_MIN_PAX, formEventTypes, formFood, formSpaces, isChristmasSeason,
  menuSets, packagesIntro, peso, spaces, startTimes,
} from "../data/eventPackages";
import { supabase } from "../lib/supabase";

/** What a card button, the banner or the poster QR link pre-picks. nonce changes on every pick. */
export type Preset = { space?: string; event?: string; nonce: number };

type F = { event: string; guests: number; space: string; date: string; time: string; food: string; name: string; company: string; mobile: string; email: string; notes: string };
const EMPTY: F = { event: "", guests: 40, space: "", date: "", time: "", food: "", name: "", company: "", mobile: "", email: "", notes: "" };
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const todayManila = () => new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
const STEPS = 4;

export default function InquiryWizard({ preset, image }: { preset: Preset; image: string }) {
  const [step, setStep] = useState(1);
  const [f, setF] = useState<F>(EMPTY);
  const [err, setErr] = useState("");
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "sent" | "error"; msg?: string }>({ kind: "idle" });
  const honeypot = useRef<HTMLInputElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const set = <K extends keyof F>(k: K, v: F[K]) => { setF((s) => ({ ...s, [k]: v })); setErr(""); };

  const showChristmas = isChristmasSeason() || preset.event === "christmas" || f.event === "christmas";
  const types = formEventTypes.filter((t) => !t.seasonal || showChristmas);

  // Apply a pick from a card, the banner or the QR link.
  useEffect(() => {
    if (!preset.nonce) return;
    setF((s) => ({
      ...s,
      space: preset.space && formSpaces.some((x) => x.id === preset.space) ? preset.space : s.space,
      event: preset.event && formEventTypes.some((x) => x.id === preset.event) ? preset.event : s.event,
    }));
    setStatus((st) => (st.kind === "sent" ? { kind: "idle" } : st));
    setStep(1); setErr("");
  }, [preset]);

  const go = (n: number) => { setStep(n); setErr(""); top.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  function check(n: number): string {
    if (n === 1) {
      if (!f.event) return "Choose what you're celebrating.";
      if (!f.guests || f.guests < 1) return "Tell us roughly how many are coming.";
    }
    if (n === 2 && !f.space) return "Choose where you want to party.";
    if (n === 3) {
      if (!f.date) return "Choose your preferred date.";
      if (f.date < todayManila()) return "Choose a future date.";
      const m = menuSets.find((x) => x.id === f.food);
      if (m?.price && f.guests < MENU_MIN_PAX) return `Set menus need at least ${MENU_MIN_PAX} guests. Choose "Order from the menu" or add guests.`;
    }
    if (n === 4) {
      if (f.name.trim().length < 2) return "Enter your name.";
      if (f.mobile.replace(/\D/g, "").length < 7) return "Enter a valid mobile number.";
      if (!EMAIL_RE.test(f.email.trim())) return "Enter a valid email address.";
    }
    return "";
  }
  const next = () => { const e = check(step); if (e) { setErr(e); return; } go(step + 1); };

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    for (let n = 1; n <= 4; n++) { const e = check(n); if (e) { setErr(e); if (n !== step) go(n); setErr(e); return; } }
    setStatus({ kind: "sending" });
    const space = spaces.find((s) => s.id === f.space);
    const menu = menuSets.find((m) => m.id === f.food);
    let estimate: number | null = null;
    if (space && space.rate !== null && space.capacity !== null) {
      const minimum = space.rate + Math.max(0, f.guests - space.capacity) * ADDITIONAL_GUEST_RATE;
      estimate = menu?.price ? Math.max(minimum, menu.price * f.guests) : minimum;
    }
    const spaceLabel = f.space === "custom" ? "Help me choose" : space ? `${space.name}${space.option ? ` (${space.option.replace(/^Option \d: /, "")})` : ""}` : f.space;
    const sb = supabase();
    const { data: id, error } = await sb.rpc("event_inquiry_submit", {
      p_event_type: formEventTypes.find((t) => t.id === f.event)?.label ?? f.event,
      p_space: spaceLabel, p_event_date: f.date, p_start_time: f.time, p_guests: f.guests,
      p_menu_set: menu ? menu.name : "", p_full_name: f.name, p_mobile: f.mobile, p_email: f.email,
      p_company: f.company, p_notes: f.notes, p_estimate: estimate, p_website: honeypot.current?.value ?? "",
    });
    if (error) { setStatus({ kind: "error", msg: error.message && error.message.length < 160 ? error.message : "Something went wrong. Please try again." }); return; }
    sb.functions.invoke("inquiry-notify", { body: { id } }).catch(() => {});
    track("event_inquiry", { event_type: f.event, space: spaceLabel, guests: f.guests });
    setStatus({ kind: "sent", msg: f.name.trim().split(/\s+/)[0] });
    setF(EMPTY); setStep(1);
  }

  const rateOf = (id: string) => spaces.find((s) => s.id === id)?.rate ?? null;
  const tel = (p: string) => `tel:+63${p.replace(/\D/g, "").replace(/^0/, "")}`;

  return (
    <div className="wz" ref={top}>
      <div className="wz__head" style={{ backgroundImage: `linear-gradient(180deg, rgba(60,8,12,.15), rgba(60,8,12,.9) 70%), url(${image})` }}>
        <h2>Unlock your date</h2>
        <p>Four quick steps. We'll reply with availability and a quote.</p>
      </div>

      {status.kind === "sent" ? (
        <div className="wz__body wz__done" role="status">
          <h3>Thank you, {status.msg}!</h3>
          <p>We received your request. Our reservations team will reply with availability and a quote.</p>
          <button type="button" className="wz__btn" onClick={() => setStatus({ kind: "idle" })}>Send another request</button>
        </div>
      ) : (
        <form className="wz__body" noValidate onSubmit={submit}>
          <div className="wz__progress" aria-label={`Step ${step} of ${STEPS}`}>
            {Array.from({ length: STEPS }, (_, i) => <span key={i} className={i < step ? "is-on" : ""} />)}
          </div>

          {step === 1 && (
            <fieldset>
              <legend>What are we celebrating?</legend>
              <div className="wz__grid">
                {types.map((t) => (
                  <button type="button" key={t.id} className={`wz__tile${f.event === t.id ? " is-picked" : ""}`} aria-pressed={f.event === t.id} onClick={() => set("event", t.id)}>
                    <span className="wz__icon" aria-hidden="true">{t.icon}</span>{t.label}
                  </button>
                ))}
              </div>
              <p className="wz__label">How many are coming? <span>A guess is fine.</span></p>
              <div className="wz__stepper">
                <button type="button" aria-label="Fewer guests" onClick={() => set("guests", Math.max(1, f.guests - 1))}>−</button>
                <input type="number" inputMode="numeric" min={1} max={500} aria-label="Number of guests" value={f.guests || ""}
                  onChange={(e) => set("guests", Math.min(500, Math.max(0, parseInt(e.target.value, 10) || 0)))} />
                <button type="button" aria-label="More guests" onClick={() => set("guests", Math.min(500, f.guests + 1))}>+</button>
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset>
              <legend>Where do you want to party?</legend>
              <div className="wz__list">
                {formSpaces.map((s) => {
                  const r = rateOf(s.id);
                  return (
                    <button type="button" key={s.id} className={`wz__tile wz__tile--row${f.space === s.id ? " is-picked" : ""}`} aria-pressed={f.space === s.id} onClick={() => set("space", s.id)}>
                      {s.tag && <span className="wz__tag">{s.tag}</span>}
                      <b>{s.label}</b>
                      <span className="wz__line">{s.line}</span>
                      {r !== null && s.id !== "custom" && <span className="wz__line">From {peso(r)} consumable</span>}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <fieldset>
              <legend>When, and what's on the table?</legend>
              <label className="wz__label" htmlFor="wz-date">Preferred date</label>
              <input id="wz-date" className="wz__input" type="date" min={todayManila()} value={f.date} onChange={(e) => set("date", e.target.value)} />
              <p className="wz__label">Start time <span>Optional</span></p>
              <div className="wz__chips">
                {startTimes.map((t) => (
                  <button type="button" key={t} className={`wz__chip${f.time === t ? " is-picked" : ""}`} aria-pressed={f.time === t} onClick={() => set("time", f.time === t ? "" : t)}>{t}</button>
                ))}
              </div>
              <p className="wz__label">Food and drinks</p>
              <div className="wz__grid">
                {formFood.map((o) => (
                  <button type="button" key={o.id || "menu"} className={`wz__tile wz__tile--row${f.food === o.id ? " is-picked" : ""}`} aria-pressed={f.food === o.id} onClick={() => set("food", o.id)}>
                    <b>{o.label}</b><span className="wz__line">{o.line}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 4 && (
            <fieldset>
              <legend>Last one. Who do we message?</legend>
              <label className="wz__label" htmlFor="wz-name">Your name</label>
              <input id="wz-name" className="wz__input" autoComplete="name" maxLength={120} value={f.name} onChange={(e) => set("name", e.target.value)} />
              <label className="wz__label" htmlFor="wz-company">Company or group <span>Optional</span></label>
              <input id="wz-company" className="wz__input" autoComplete="organization" maxLength={120} value={f.company} onChange={(e) => set("company", e.target.value)} />
              <label className="wz__label" htmlFor="wz-mobile">Mobile</label>
              <input id="wz-mobile" className="wz__input" type="tel" autoComplete="tel" maxLength={30} placeholder="0917 000 0000" value={f.mobile} onChange={(e) => set("mobile", e.target.value)} />
              <label className="wz__label" htmlFor="wz-email">Email</label>
              <input id="wz-email" className="wz__input" type="email" autoComplete="email" maxLength={200} placeholder="ana@example.com" value={f.email} onChange={(e) => set("email", e.target.value)} />
              <label className="wz__label" htmlFor="wz-notes">Anything else? <span>Optional</span></label>
              <textarea id="wz-notes" className="wz__input" rows={3} maxLength={3000} value={f.notes} onChange={(e) => set("notes", e.target.value)} />
              <p className="wz__note"><b>Nothing to pay today.</b> Once we confirm your date, a non-refundable 10% downpayment reserves it.</p>
              <div className="wz__hp" aria-hidden="true"><label htmlFor="wz-website">Website</label><input id="wz-website" ref={honeypot} tabIndex={-1} autoComplete="off" /></div>
            </fieldset>
          )}

          <div role="alert" className="wz__err">{err || (status.kind === "error" ? `Not sent: ${status.msg}` : "")}</div>

          <div className={`wz__nav${step === 1 ? " wz__nav--single" : ""}`}>
            {step > 1 && <button type="button" className="wz__back" onClick={() => go(step - 1)}>Back</button>}
            {step < STEPS
              ? <button type="button" className="wz__btn" onClick={next}>Next</button>
              : <button type="submit" className="wz__btn" disabled={status.kind === "sending"}>{status.kind === "sending" ? "Sending…" : "Send my request"}</button>}
          </div>
        </form>
      )}

      <p className="wz__foot">
        Prefer to talk? Call {packagesIntro.phones.map((p, i) => (
          <span key={p}>{i > 0 ? " or " : ""}<a href={tel(p)}>{p}</a></span>
        ))}, or email <a href={`mailto:${packagesIntro.email}`}>{packagesIntro.email}</a>
      </p>
    </div>
  );
}
