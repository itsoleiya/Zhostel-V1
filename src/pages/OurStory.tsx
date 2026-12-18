import Hero from "../components/Hero";
import { Faq, SmartLink, StatBand } from "../components/Story";
import { chapters, storySources } from "../data/story";
import { heroes, pageMeta } from "../data/pages";
import { assetUrl } from "../utils/assets";
import { usePageMeta } from "../utils/meta";
import { Link } from "react-router-dom";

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
                  <img src={assetUrl(c.image.src)} srcSet={`${assetUrl(c.image.src.replace("-1600", "-800"))} 800w, ${assetUrl(c.image.src)} 1600w`} sizes="(max-width: 860px) 100vw, 560px" alt={c.image.alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
                  <figcaption>{c.image.caption}</figcaption>
                </figure>
              </div>
            </div>
          </section>
        ))}

        <section className="section on-dark z-teaser" style={{ background: "#000" }}>
          <div className="container">
            <p className="z-kicker">Today</p>
            <h2 className="z-teaser__title">Four street parties a year. One street.</h2>
            <p className="z-teaser__text">Summer Kick Off, Rev Up, Repoblacion and Halloween. More than 30 neighboring venues take part, and Filipino artists headline, from Rivermaya and Ebe Dancel to Jess Connelly and Marina Summers.</p>
            <Link className="btn-outline" to="/z-street/"><span>See the Z Street calendar</span></Link>
            <Link className="btn-outline" to="/whats-on/"><span>What’s on now</span></Link>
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
