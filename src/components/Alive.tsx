import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { bulbs, caption, large, photos, sets, thumb, type SetName } from "../data/photos";
import { assetUrl } from "../utils/assets";
import "./Alive.css";

/* ── Motion: one switch for the whole site. Starts paused for visitors who ask for reduced motion. ── */
let playing = typeof window === "undefined" || !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const subs = new Set<() => void>();
const setPlaying = (v: boolean) => { playing = v; subs.forEach((f) => f()); };
export const useMotion = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => playing, () => true);

function MotionButton() {
  const on = useMotion();
  return <button type="button" className="al-motion" onClick={() => setPlaying(!on)}>{on ? "Pause photos" : "Play photos"}</button>;
}

/** True only while the element is on screen, so nothing moves or loads out of sight. */
function useOnScreen<T extends Element>(margin = "200px") {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return [ref, on] as const;
}

/* ── Lightbox: one viewer for the whole site ── */
type Slide = { src: string; text: string };
let openSlides: (items: Slide[], i: number) => void = () => {};
const openPhoto = (ids: number[], id: number) =>
  openSlides(ids.map((n) => ({ src: assetUrl(large(n)), text: caption(n) })), Math.max(0, ids.indexOf(id)));

/** Spread on any <img> to make it open full size. Pictures in the same section can then be browsed with Previous and Next. */
export const zoom = { "data-zoom": "", tabIndex: 0, role: "button", "aria-haspopup": "dialog" } as const;

/** The biggest copy the page knows about: an explicit one, the widest in srcset, or the picture itself. */
function biggest(p: HTMLImageElement) {
  const set = (p.getAttribute("srcset") ?? "").split(/,\s+/).map((x) => x.trim().split(/\s+/)).filter((x) => x[1]?.endsWith("w"));
  const top = set.sort((a, b) => parseInt(b[1]) - parseInt(a[1]))[0];
  return p.dataset.zoom || top?.[0] || (p.getAttribute("src") ?? "").replace(/-800\.webp$/, "-1600.webp");
}

/** Clicks, taps and Enter on a zoomable picture. Blog posts mark theirs the same way (see PostBody). */
function openFrom(img: HTMLImageElement) {
  const group = img.closest(".carousel, .entry-content, ul, ol, section") ?? img.parentElement!;
  const items: Slide[] = [];
  group.querySelectorAll<HTMLImageElement>("img[data-zoom]").forEach((p) => {
    const src = biggest(p);
    if (!items.some((x) => x.src === src)) items.push({ src, text: p.alt || document.querySelector("h1")?.textContent || "" });
  });
  const mine = biggest(img);
  openSlides(items, Math.max(0, items.findIndex((x) => x.src === mine)));
}

export function Lightbox() {
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<{ items: Slide[]; i: number } | null>(null);
  const [big, setBig] = useState(false);
  useEffect(() => {
    openSlides = (items, i) => { setBig(false); setState({ items, i }); if (!ref.current?.open) ref.current?.showModal(); };
    const hit = (e: Event) => (e.target instanceof HTMLImageElement && e.target.matches("[data-zoom]") ? e.target : null);
    const click = (e: MouseEvent) => { const img = hit(e); if (img && !e.metaKey && !e.ctrlKey) { e.preventDefault(); openFrom(img); } };
    const key = (e: KeyboardEvent) => { const img = hit(e); if (img && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openFrom(img); } };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("click", click); document.removeEventListener("keydown", key); };
  }, []);
  const step = (d: number) => { setBig(false); setState((s) => s && { ...s, i: (s.i + d + s.items.length) % s.items.length }); };
  const cur = state?.items[state.i];
  const many = (state?.items.length ?? 0) > 1;
  return (
    <dialog ref={ref} className="al-box" aria-label="Photo" onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }} onClose={() => setState(null)}
      onKeyDown={(e) => { if (many && e.key === "ArrowRight") step(1); if (many && e.key === "ArrowLeft") step(-1); }}>
      {cur && state && (
        <figure>
          <div className={big ? "al-box__pic is-big" : "al-box__pic"}>
            <img key={cur.src} src={cur.src} alt={cur.text} onClick={() => setBig(!big)} />
          </div>
          <figcaption>
            <span aria-live="polite">{cur.text}</span>
            <button type="button" className="al-box__zoom" aria-pressed={big} onClick={() => setBig(!big)}>{big ? "Fit" : "Zoom in"}</button>
            {many && <button type="button" onClick={() => step(-1)}>Previous</button>}
            {many && <button type="button" onClick={() => step(1)}>Next</button>}
            <button type="button" onClick={() => ref.current?.close()}>Close</button>
          </figcaption>
        </figure>
      )}
    </dialog>
  );
}

/* ── River: album photos drifting past in opposite directions ── */
export function PhotoRiver({ set, rows = 2, title, text, start = 0 }: { set: SetName; rows?: 1 | 2; title?: string; text?: string; start?: number }) {
  const on = useMotion();
  const [ref, seen] = useOnScreen<HTMLElement>();
  const ids = useMemo<number[]>(() => [...sets[set].slice(start), ...sets[set].slice(0, start)], [set, start]);
  const lanes = useMemo(() => {
    const per = Math.min(14, Math.ceil(ids.length / rows));
    return Array.from({ length: rows }, (_, r) => ids.filter((_, i) => i % rows === r).slice(0, per));
  }, [ids, rows]);
  return (
    <section ref={ref} className={`al-river${on && seen ? " is-moving" : ""}`} aria-label={title ?? "Photos from Z"}>
      {title && <div className="container al-river__head"><h2>{title}</h2>{text && <p>{text}</p>}</div>}
      {lanes.map((lane, r) => (
        <div key={r} className={`al-lane${set === "beds" || set === "food" ? " al-lane--tall" : ""}${r % 2 ? " al-lane--back" : ""}`}>
          <div className="al-lane__track" style={{ animationDuration: `${lane.length * 6}s` }}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || undefined}>
                {lane.map((id) => (
                  <li key={id}>
                    <button type="button" tabIndex={copy ? -1 : 0} onClick={() => openPhoto(ids, id)}>
                      <img src={assetUrl(thumb(id))} alt={caption(id)} width={Math.round(240 * photos[id][2])} height={240} loading="lazy" decoding="async" />
                      <span aria-hidden="true">{caption(id)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
      <div className="container"><MotionButton /></div>
    </section>
  );
}

/* ── Frame: one picture frame that keeps changing photo ── */
function Frame({ id, sharp, onPick }: { id: number; sharp?: boolean; onPick?: boolean }) {
  const [pair, setPair] = useState<[number, number | null]>([id, null]);
  useEffect(() => {
    if (id === pair[0]) return;
    const img = new Image();
    let t = 0;
    img.onload = () => { setPair(([cur]) => [cur, id]); t = window.setTimeout(() => setPair([id, null]), 900); };
    img.src = assetUrl((sharp ? large : thumb)(id));
    return () => { img.onload = null; window.clearTimeout(t); };
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  const src = (n: number) => assetUrl((sharp ? large : thumb)(n));
  return (
    <span className="al-frame">
      <img src={src(pair[0])} alt={caption(pair[0])} loading="lazy" decoding="async" />
      {pair[1] !== null && <img className="al-frame__next" src={src(pair[1])} alt="" />}
      <span className={onPick ? "al-cap al-cap--hover" : "al-cap"} aria-hidden="true">{caption(pair[1] ?? pair[0])}</span>
    </span>
  );
}

/** `whole`: 4:5 frame for the poster-style photos, so nothing is cropped. */
export function Flick({ ids, every = 3200, delay = 0, whole }: { ids: number[]; every?: number; delay?: number; whole?: boolean }) {
  const on = useMotion();
  const [ref, seen] = useOnScreen<HTMLButtonElement>("0px");
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!on || !seen) return;
    let iv = 0;
    const t = window.setTimeout(() => { setI((n) => n + 1); iv = window.setInterval(() => setI((n) => n + 1), every); }, delay + every);
    return () => { window.clearTimeout(t); window.clearInterval(iv); };
  }, [on, seen, every, delay]);
  const id = ids[i % ids.length];
  return <button ref={ref} type="button" className={whole ? "al-flick al-flick--whole" : "al-flick"} aria-haspopup="dialog" onClick={() => openPhoto(ids, id)}><Frame id={id} sharp /></button>;
}

/* ── Wall: a mosaic where one photo at a time turns into another ── */
const TILES = 9;
export function PhotoWall({ set, title, text, children, light, start = 0 }: { set: SetName; title?: string; text?: string; children?: React.ReactNode; light?: boolean; start?: number }) {
  const on = useMotion();
  const [ref, seen] = useOnScreen<HTMLElement>("0px");
  const ids = useMemo<number[]>(() => [...sets[set].slice(start), ...sets[set].slice(0, start)], [set, start]);
  const [tiles, setTiles] = useState(() => ids.slice(0, TILES));
  const next = useRef(TILES);
  const last = useRef(-1);
  useEffect(() => {
    if (!on || !seen || ids.length <= TILES) return;
    const t = window.setInterval(() => setTiles((cur) => {
      let k = Math.floor(Math.random() * cur.length);
      if (k === last.current) k = (k + 4) % cur.length;
      last.current = k;
      let id = ids[next.current++ % ids.length];
      for (let n = 0; cur.includes(id) && n < ids.length; n++) id = ids[next.current++ % ids.length];
      return cur.map((c, j) => (j === k ? id : c));
    }), 1500);
    return () => window.clearInterval(t);
  }, [on, seen, ids]);
  return (
    <section ref={ref} className={`al-wall${light ? " al-wall--light" : ""}`} aria-label={title ?? "Photos from Z"}>
      <div className="container">
        {title && <div className="al-wall__head"><h2>{title}</h2>{text && <p>{text}</p>}</div>}
        <ul>
          {tiles.map((id, k) => (
            <li key={k}><button type="button" onClick={() => openPhoto(ids, id)}><Frame id={id} sharp={k === 0 || k === 5} onPick /></button></li>
          ))}
        </ul>
        <div className="al-wall__foot">{children}<MotionButton /></div>
      </div>
    </section>
  );
}

/* ── The living building: Miguel's artwork, from morning to midnight, floor by floor ── */
const floors = [
  { id: "sundeck", name: "Sundeck", line: "The highest seat in Poblacion.", text: "Coffee and quiet in the morning. DJs, the flags of the world and the whole skyline at night.", to: "/eat-and-drink/#sundeck", link: "Go up to the Sundeck", ids: [501, 505, 504, 502], shape: ["225,190 420,20 760,15 1010,75 1095,75 1095,385 835,445 560,325 225,300"] },
  { id: "roof-deck", name: "Roof Deck", line: "Where strangers become friends.", text: "The original hangout, under the white shades since 2015. Sunset Sessions start at 6PM every day.", to: "/eat-and-drink/#roof-deck", link: "See the Roof Deck", ids: [507, 107, 86, 132], shape: ["355,460 560,325 830,450 830,665 655,715 385,605", "1075,330 1325,440 1240,590 1075,625"] },
  { id: "rooms", name: "Rooms", line: "Good beds only.", text: "Five floors of dorms and private rooms. Musicians, dancers, sleepers, yogis, and one well-read carabao.", to: "/rooms-and-services/", link: "Find your bed", ids: [540, 543, 542], pair: [544, 541], shape: ["485,630 655,715 1262,590 1262,1395 655,1535 485,1480"] },
  { id: "salakot", name: "Salakot", line: "New on the ground floor.", text: "A streetside resto-bar with good food, a full bar and Philippine folklore on the walls.", to: "/eat-and-drink/#salakot", link: "Pull up a chair", ids: [520, 521, 503, 510], shape: ["975,1455 1250,1392 1310,1500 1310,1650 1060,1750 975,1660"] },
  { id: "street", name: "The street", line: "When the roof got full, we closed it.", text: "Drummers, barbecue, costumes, and the whole world held up by the crowd. That’s Z Street.", to: "/z-street/", link: "Walk down Z Street", ids: [158, 422, 385, 160], shape: ["0,1560 240,1590 520,1690 640,1800 850,1700 1060,1755 1310,1640 1664,1530 1664,2080 0,2080"] },
];

export function LivingBuilding() {
  const on = useMotion();
  const [ref, seen] = useOnScreen<HTMLElement>("-25% 0px");
  const [time, setTime] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);
  const auto = useRef(true);

  // Morning turns to night the first time you see it.
  useEffect(() => {
    if (!seen || !auto.current) return;
    if (!on) { setTime(100); auto.current = false; setActive(0); return; }
    let raf = 0; const t0 = performance.now() + 900;
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - t0) / 3800));
      if (!auto.current) return;
      setTime(Math.round(100 * (p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p))));
      if (p < 1) raf = requestAnimationFrame(tick); else { auto.current = false; setActive(0); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, on]);

  // Then the lights walk down the building until someone takes over.
  useEffect(() => {
    if (!on || !seen || touched || active === null) return;
    const t = window.setTimeout(() => setActive((active + 1) % floors.length), 5200);
    return () => window.clearTimeout(t);
  }, [on, seen, touched, active]);

  const pick = (i: number) => { auto.current = false; setTouched(true); setActive(i); };
  const f = floors[active ?? 0];
  const night = time / 100;
  const label = time < 25 ? "Morning" : time < 60 ? "Late afternoon" : time < 90 ? "Evening" : "Midnight";
  const pic = (n: string) => assetUrl(`/art/building-${n}-1600.webp`);

  return (
    <section ref={ref} className="al-build" aria-labelledby="building-title">
      <div className="container al-build__grid">
        <div className="al-build__art">
          <svg viewBox="0 0 1664 2080" role="img" aria-label="Painting of the Z Hostel building: the Sundeck on top, two Roof Deck terraces under white shades, five floors of rooms, and Salakot and a street party below">
            <defs>
              {floors.map((x) => (
                <mask key={x.id} id={`m-${x.id}`}><rect width="1664" height="2080" fill="#fff" />{x.shape.map((s) => <polygon key={s} points={s} fill="#000" stroke="#000" strokeWidth="14" strokeLinejoin="round" />)}</mask>
              ))}
              <radialGradient id="al-glow"><stop offset="0" stopColor="#ffe08a" stopOpacity=".95" /><stop offset="1" stopColor="#ffb000" stopOpacity="0" /></radialGradient>
            </defs>
            <image href={pic("day")} width="1664" height="2080" />
            <image href={pic("night")} width="1664" height="2080" opacity={night} />
            <g className={on && seen ? "al-bulbs is-on" : "al-bulbs"} opacity={Math.max(0, night * 2 - 1)}>
              {bulbs.map(([x, y], i) => <circle key={i} cx={x * 2} cy={y * 2} r="30" fill="url(#al-glow)" style={{ animationDelay: `${(i * 37) % 23 / 6}s` }} />)}
            </g>
            {floors.map((x, i) => <rect key={x.id} className="al-dim" width="1664" height="2080" fill="#000" mask={`url(#m-${x.id})`} style={{ opacity: active === i ? .5 : 0 }} />)}
            {floors.map((x, i) => x.shape.map((s) => <polygon key={s} className="al-hit" points={s} onClick={() => pick(i)} />))}
          </svg>
          <label className="al-time">
            <span>{label}</span>
            <input type="range" min="0" max="100" value={time} aria-label="Time of day at Z" aria-valuetext={label} onChange={(e) => { auto.current = false; setTime(+e.target.value); if (active === null) setActive(0); }} />
          </label>
        </div>
        <div className="al-build__side">
          <h2 id="building-title">There’s a floor for every kind of night</h2>
          <p className="al-build__intro">Slide from morning to midnight. Tap a floor to look inside.</p>
          <div className="al-floors" role="group" aria-label="Floors of Z">
            {floors.map((x, i) => <button key={x.id} type="button" aria-pressed={active === i} onClick={() => pick(i)}>{x.name}</button>)}
          </div>
          <div className="al-floor" key={f.id}>
            <h3>{f.line}</h3>
            <p>{f.text}</p>
            {"pair" in f && f.pair ? <div className="al-pair"><Flick ids={f.ids} every={3600} whole /><Flick ids={f.pair} every={3600} delay={1800} whole /></div> : <Flick ids={f.ids} every={2400} />}
            <Link className="vb-btn al-floor__link" to={f.to}>{f.link}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The painted street party that closes every page, above the footer. */
export function StreetParty() {
  const on = useMotion();
  const [ref, seen] = useOnScreen<HTMLDivElement>();
  return (
    <div ref={ref} className={`al-street${on && seen ? " is-moving" : ""}`} role="img" aria-label="Painting of the Z rooftop at night: the DJ booth under a white shade, friends at the tables, the nipa-roofed Sundeck bar and the Philippine flag, with the lit Rockwell towers behind">
      {seen && <div style={{ backgroundImage: `url(${assetUrl("/art/z-rooftop.webp")})` }} />}
    </div>
  );
}
