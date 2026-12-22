import { Link } from "react-router-dom";
import { newYears, vibeIntro, vibeNow, vibeWords, vibeYears, type Shot } from "../data/vibes";
import { assetUrl } from "../utils/assets";
import "./Vibes.css";

export function Pic({ shot, sizes = "(max-width: 860px) 100vw, 560px", className }: { shot: Pick<Shot, "src" | "alt">; sizes?: string; className?: string }) {
  return <img className={className} src={assetUrl(shot.src)} srcSet={`${assetUrl(shot.src.replace("-1600", "-800"))} 800w, ${assetUrl(shot.src)} 1600w`} sizes={sizes} alt={shot.alt} loading="lazy" decoding="async" />;
}

/** The sign on the wall, then the line taken word by word. */
export function VibeIntro() {
  return (
    <section className="vb-intro" aria-labelledby="vibe-title">
      <div className="container">
        <div className="vb-intro__grid">
          <figure>
            <Pic shot={vibeIntro.image} />
            <figcaption>{vibeIntro.image.caption}</figcaption>
          </figure>
          <div>
            <h2 id="vibe-title">{vibeIntro.title}</h2>
            <p className="vb-lead">{vibeIntro.lead}</p>
            {vibeIntro.body.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
        <ul className="vb-words">
          {vibeWords.map((w) => (
            <li key={w.word}>
              <Pic shot={w.image} sizes="(max-width: 860px) 100vw, 380px" />
              <h3>{w.word}</h3>
              <p>{w.text}</p>
              <small>{w.image.caption}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Why the line matters today. Used on Home and at the end of the story. */
export function VibeNow({ link = true }: { link?: boolean }) {
  return (
    <section className="vb-now" aria-labelledby="vibe-now-title">
      <div className="container vb-now__grid">
        <div>
          <h2 id="vibe-now-title">{vibeNow.title}</h2>
          <p className="vb-lead">{vibeNow.lead}</p>
          {vibeNow.body.map((p) => <p key={p}>{p}</p>)}
          {link && <p><Link className="vb-btn" to="/our-story/">Read the Z story</Link></p>}
        </div>
        <figure>
          <Pic shot={vibeNow.image} />
          <figcaption>{vibeNow.image.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Strip({ items, label }: { items: (Shot & { year: string })[]; label: string }) {
  return (
    <ol className="vb-strip" tabIndex={0} aria-label={label}>
      {items.map((y) => (
        <li key={y.year}>
          <Pic shot={y} sizes="340px" />
          <b>{y.year}</b>
          <span>{y.caption}</span>
        </li>
      ))}
    </ol>
  );
}

/** One photo a year, scrolled sideways. */
export function VibeYears() {
  return (
    <section className="vb-years" aria-labelledby="vibe-years-title">
      <div className="container">
        <p className="z-kicker">2015 to today</p>
        <h2 id="vibe-years-title">Same vibe, every year</h2>
      </div>
      <Strip items={vibeYears} label="Z year by year" />
      <div className="container"><Link className="btn-outline" to="/gallery/"><span>Open the photo archive</span></Link></div>
    </section>
  );
}

/** New Year's Eve at Z, from the first White Party to the next one. */
export function NewYears() {
  return (
    <section className="vb-years" id="new-years" aria-labelledby="new-years-title">
      <div className="container">
        <h2 id="new-years-title">It always comes back to New Year’s Eve</h2>
        <p className="vb-years__text">Z began with a White Party on New Year’s Eve, and for years the countdown doubled as our anniversary. The tower lights, the fireworks and the roof haven’t changed.</p>
      </div>
      <Strip items={newYears} label="New Year’s Eve at Z by year" />
      <div className="container"><Link className="btn-outline" to="/events/new-years-eve/"><span>New Year’s Eve at Z</span></Link></div>
    </section>
  );
}
