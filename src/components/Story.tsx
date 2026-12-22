import { zoom } from "./Alive";
import { Link } from "react-router-dom";
import { faq, franchises, halloweenThemes, storyStats, updates, type Franchise } from "../data/story";
import { assetUrl } from "../utils/assets";
import { venues } from "../data/venues";
import { block } from "../data/block";
import { archive } from "../data/archive";
import "./Story.css";

const DAY = 86400000;
const manila = (d: string) => Date.parse(`${d}T00:00:00+08:00`);
const fmt = (d: string, opts: Intl.DateTimeFormatOptions) => new Date(manila(d)).toLocaleDateString("en-US", { timeZone: "Asia/Manila", ...opts });

/** Internal links stay in the app; everything else opens normally. */
export function SmartLink({ to, className, children }: { to: string; className?: string; children: React.ReactNode }) {
  if (/^https?:\/\//.test(to)) return <a className={className} href={to} target="_blank" rel="noopener noreferrer">{children}</a>;
  return <Link className={className} to={to}>{children}</Link>;
}

/** Yellow band of headline numbers. */
export function StatBand() {
  return (
    <section className="z-stats" aria-label="Z in numbers">
      <ul className="container">
        {storyStats.map((s) => <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>)}
      </ul>
    </section>
  );
}

/** Status of one Z Street franchise against today: on now, next date, or back next year. */
export function franchiseStatus(f: Franchise, now = Date.now()) {
  for (const d of f.dates) {
    const start = manila(d.start);
    const end = manila(d.end ?? d.start) + DAY + 6 * 3600000; // parties run past midnight
    if (now >= start && now < end) return { state: "live" as const, text: d.end ? `On now · until ${fmt(d.end, { month: "short", day: "numeric" })}` : "Tonight" };
    if (now < start) return { state: "next" as const, text: fmt(d.start, { weekday: "short", month: "short", day: "numeric", year: "numeric" }) };
  }
  const last = f.dates[f.dates.length - 1]?.start ?? "2026-01-01";
  const year = Number(last.slice(0, 4)) + 1;
  return { state: "tba" as const, text: `${f.month} ${year} · date to be announced` };
}

/** The Z Street parties with live status. */
export function ZStreetCalendar({ id = "calendar" }: { id?: string }) {
  const now = Date.now();
  return (
    <ol className="z-cal" id={id}>
      {franchises.map((f) => {
        const s = franchiseStatus(f, now);
        return (
          <li key={f.id} className={`z-cal__item is-${s.state}`}>
            <small>{f.month}</small>
            <h3>{f.name}</h3>
            {f.formerly && <p className="z-cal__was">Formerly {f.formerly}</p>}
            <p>{f.blurb}</p>
            <p className="z-cal__when">{s.state === "live" && <span className="z-dot" aria-hidden="true" />}{s.text}</p>
          </li>
        );
      })}
    </ol>
  );
}

/** Halloween themes by year: a new world every October. */
export function HalloweenThemes() {
  return (
    <div className="z-themes" id="halloween">
      <h3>A new world every Halloween</h3>
      <ol>
        {halloweenThemes.map((h) => <li key={h.year}><span>{h.year}</span>{h.theme}</li>)}
      </ol>
    </div>
  );
}

/** Newest updates first; items from the last 14 days are marked New. */
export function UpdatesFeed({ limit, title = "Latest from Z" }: { limit?: number; title?: string }) {
  const now = Date.now();
  const items = [...updates].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
  return (
    <section className="section section--white z-updates" id="updates" aria-labelledby="updates-title">
      <div className="container">
        <div className="z-updates__head">
          <h2 className="title-bar title-bar--tight" id="updates-title">{title}</h2>
          {limit && <Link className="text-link" to="/whats-on/">All updates →</Link>}
        </div>
        <ul className="z-updates__grid">
          {items.map((u) => {
            const isNew = now - manila(u.date) < 14 * DAY;
            const card = (
              <>
                <img src={assetUrl(u.image)} alt="" loading="lazy" decoding="async" />
                <div>
                  <p className="z-updates__meta">
                    {isNew && <span className="z-new">New</span>}
                    <span>{u.tag}</span> · <time dateTime={u.date}>{fmt(u.date, { month: "short", day: "numeric", year: "numeric" })}</time>
                  </p>
                  <h3>{u.title}</h3>
                  <p>{u.text}</p>
                  {u.link && <span className="z-updates__more">{u.link.label} →</span>}
                </div>
              </>
            );
            return (
              <li key={u.id} className="z-updates__card">
                {u.link ? <SmartLink to={u.link.url} className="z-updates__link">{card}</SmartLink> : <div className="z-updates__link">{card}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section section--grey z-faq" id="faq">
      <div className="container">
        <h2 className="title-bar">Quick answers</h2>
        {faq.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Short story teaser used on Home and About. */
export function StoryTeaser() {
  return (
    <section className="section section--photo on-dark z-teaser" style={{ backgroundImage: `url(${assetUrl("/vibes/repoblacion-street-2019-1600.webp")})` }}>
      <div className="overlay" style={{ opacity: 0.6 }} />
      <div className="container">
        <p className="z-kicker">Since 2015 on Don Pedro Street</p>
        <h2 className="z-teaser__title">The vibe came first.</h2>
        <p className="z-teaser__text">Before the hostel there was a Sunday: friends, music, and strangers who became friends. We brought it to Don Pedro Street in 2015, it filled the roof, and in 2017 we had to close the street.</p>
        <Link className="btn-outline" to="/our-story/"><span>Read the Z story</span></Link>
        <Link className="btn-outline" to="/z-street/"><span>Discover Z Street</span></Link>
      </div>
    </section>
  );
}

/** The three venues, top floor first, as tall photo cards. Used on Home. */
export function VenueStrip() {
  return (
    <section className="z-venues" aria-labelledby="venues-title">
      <div className="container">
        <p className="z-kicker">Eat & drink at Z</p>
        <h2 id="venues-title" className="z-venues__title">Three floors. One building. All Z.</h2>
        <ul>
          {venues.map((v) => (
            <li key={v.id}>
              <Link to={`/eat-and-drink/#${v.id}`}>
                <img src={assetUrl(v.images[0].src.replace("-1600", "-800"))} alt="" loading="lazy" decoding="async" />
                <span className="z-venues__label">
                  <small>{v.floor.split(",")[0]}</small>
                  <b>{v.name}{v.tag && <em>{v.tag}</em>}</b>
                  <span>{v.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Z Street directory: Z, the Vine Building, and the neighbors on the street. */
export function TheBlock() {
  return (
    <div className="z-block">
      {block.map((g) => (
        <section key={g.id} className={`z-block__group z-block__group--${g.id}`} aria-labelledby={`block-${g.id}`}>
          <header>
            <h3 id={`block-${g.id}`}>{g.title}</h3>
            <p className="z-block__where">{g.where}</p>
            <p>{g.text}</p>
          </header>
          <ul>
            {g.venues.map((v) => (
              <li key={v.name}>
                {v.url ? <SmartLink to={v.url} className="z-block__name">{v.name}</SmartLink> : <span className="z-block__name">{v.name}</span>}
                <span className="z-block__kind">{v.kind}{v.note ? ` · ${v.note}` : ""}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** The Z news archive, 2015 to 2025, grouped by year, newest year first. */
export function NewsArchive() {
  const years = [...new Set(archive.map((a) => a.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
  return (
    <section className="section section--grey z-archive" id="archive" aria-labelledby="archive-title">
      <div className="container">
        <h2 className="title-bar title-bar--tight" id="archive-title">From the Z archive</h2>
        <p className="z-archive__intro">Ten years of news from Don Pedro Street, as we posted it at the time.</p>
        <nav className="z-archive__years" aria-label="Jump to year">
          {years.map((y) => <a key={y} href={`#archive-${y}`}>{y}</a>)}
        </nav>
        {years.map((y) => (
          <div key={y} className="z-archive__year" id={`archive-${y}`}>
            <h3 className="z-archive__yearno">{y}</h3>
            {archive.filter((a) => a.date.startsWith(y)).sort((a, b) => b.date.localeCompare(a.date)).map((a) => (
              <article key={a.id} id={a.id} className={`z-archive__post${a.image ? "" : " z-archive__post--text"}`}>
                {a.image && <img {...zoom} src={assetUrl(a.image.src)} alt={a.image.alt} loading="lazy" decoding="async" />}
                <div>
                  <p className="z-updates__meta"><span>{a.tag}</span> · <time dateTime={a.date}>{fmt(a.date, { month: "long", day: "numeric", year: "numeric" })}</time></p>
                  <h4>{a.title}</h4>
                  {a.body.map((t, i) => <p key={i}>{t}</p>)}
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
