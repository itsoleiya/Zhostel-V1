import { PhotoRiver, zoom } from "../components/Alive";
import Hero from "../components/Hero";
import { Faq, SmartLink, StatBand } from "../components/Story";
import { chapters, storySources } from "../data/story";
import { heroes, pageMeta } from "../data/pages";
import { assetUrl } from "../utils/assets";
import { usePageMeta } from "../utils/meta";
import { Link } from "react-router-dom";
import { NewYears, Pic, VibeNow } from "../components/Vibes";

const today = [
  { src: "/z/drone-decks-flag-1600.webp", alt: "The Z rooftop decks from the air, with the Philippine flag", caption: "The Sundeck and Roof Deck, July 2026", wide: true },
  { src: "/z/entrance-wide-1600.webp", alt: "The Z Hostel entrance with turf steps and the big Z", caption: "The front steps" },
  { src: "/z/lobby-cafe-1600.webp", alt: "The Z lobby café with clocks for Amsterdam, Sydney, Manila and London and a wall of Philippine destinations", caption: "The lobby: world clocks, and the islands to visit next" },
  { src: "/z/room-private-1600.webp", alt: "A Z private room with a queen bed and wooden headboard", caption: "Private room" },
  { src: "/z/room-dorm-1600.webp", alt: "A Z dorm room with steel bunk pods and lockers", caption: "Dorm" },
  { src: "/z/skyline-night-1600.webp", alt: "The Makati skyline lit up at night, seen from Poblacion", caption: "The view at night", wide: true },
];

export default function OurStory() {
  const m = pageMeta.story;
  usePageMeta({ title: m.title, description: m.metaDescription, path: m.slug });
  return (
    <>
      <Hero data={heroes.story} />
      <main id="content">
        <StatBand />
        {chapters.map((c, i) => (
          <section key={c.id} id={c.id} className={`section ${c.dark ? "on-dark" : i % 2 ? "section--grey" : "section--white"} z-chapter${i % 2 ? " z-chapter--flip" : ""}`}>
            <div className="container">
              <div className="z-chapter__head">
                <div className="z-chapter__no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</div>
                <div><span className="z-chapter__years">{c.years}</span><h2>{c.title}</h2></div>
              </div>
              <div className="z-chapter__grid">
                <div>
                  <p className="z-chapter__lead">{c.lead}</p>
                  {c.quote && (
                    <blockquote className="z-quote">“{c.quote.text.replace(/^“|”$/g, "")}”
                      <cite>{c.quote.url ? <a href={c.quote.url} target="_blank" rel="noopener noreferrer">{c.quote.cite}</a> : c.quote.cite}</cite>
                    </blockquote>
                  )}
                  {c.body.map((p, j) => <p key={j}>{p}</p>)}
                  {c.list && <ul className="z-rules">{c.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                  {c.id === "z-street" && <p><Link className="btn-outline" to="/z-street/" style={{ marginLeft: 0, color: "#000", borderColor: "#000" }}><span>Discover Z Street</span></Link></p>}
                </div>
                <figure className="z-chapter__media">
                  <img {...zoom} src={assetUrl(c.image.src)} srcSet={`${assetUrl(c.image.src.replace("-1600", "-800"))} 800w, ${assetUrl(c.image.src)} 1600w`} sizes="(max-width: 860px) 100vw, 560px" alt={c.image.alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
                  <figcaption>{c.image.caption}</figcaption>
                </figure>
              </div>
              {c.photos && (
                <ul className="z-chapter__photos">
                  {c.photos.map((p) => <li key={p.src}><Pic shot={p} sizes="(max-width: 860px) 100vw, 380px" /><span>{p.caption}</span></li>)}
                </ul>
              )}
            </div>
          </section>
        ))}

        <PhotoRiver set="best" start={9} title="Everybody in these photos arrived a stranger" />

        <VibeNow link={false} />

        <NewYears />

        <section className="section on-dark z-teaser" style={{ background: "#000", color: "#fff" }}>
          <div className="container">
            <p className="z-kicker">Today</p>
            <h2 className="z-teaser__title">Four street parties a year. One street.</h2>
            <p className="z-teaser__text">Summer Kick Off, Rev Up, Repoblacion and Halloween. More than 30 neighboring venues take part, and Filipino artists headline, from Rivermaya and Ebe Dancel to Jess Connelly and Marina Summers.</p>
            <Link className="btn-outline" to="/z-street/"><span>See the Z Street calendar</span></Link>
            <Link className="btn-outline" to="/whats-on/"><span>What’s on now</span></Link>
          </div>
        </section>

        <section className="section section--white z-today">
          <div className="container">
            <p className="z-kicker" style={{ color: "#000" }}>Z today</p>
            <h2 className="z-teaser__title" style={{ color: "#000" }}>Still on Don Pedro Street.</h2>
            <ul className="z-today__grid">
              {today.map((t) => (
                <li key={t.src} className={t.wide ? "is-wide" : undefined}>
                  <img {...zoom} src={assetUrl(t.src)} srcSet={`${assetUrl(t.src.replace("-1600", "-800"))} 800w, ${assetUrl(t.src)} 1600w`} sizes="(max-width: 860px) 100vw, 50vw" alt={t.alt} loading="lazy" decoding="async" />
                  <span>{t.caption}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Faq />

        <section className="section section--white">
          <div className="container">
            <p className="z-sources">Sources: Z Hostel event records; {storySources.map((s, i) => <span key={s.url}><SmartLink to={s.url}>{s.name}</SmartLink>{i < storySources.length - 1 ? "; " : "."}</span>)}</p>
          </div>
        </section>
      </main>
    </>
  );
}
