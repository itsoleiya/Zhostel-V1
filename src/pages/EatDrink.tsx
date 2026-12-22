import { PhotoRiver, PhotoWall, zoom } from "../components/Alive";
import { Link } from "react-router-dom";
import { venues } from "../data/venues";
import { pageMeta } from "../data/pages";
import { assetUrl } from "../utils/assets";
import { usePageMeta } from "../utils/meta";
import { SmartLink } from "../components/Story";
import "./EatDrink.css";

export default function EatDrink() {
  const m = pageMeta.eatDrink;
  usePageMeta({ title: m.title, description: m.metaDescription, path: m.slug });
  return (
    <main id="content" className="ed">
      <section className="ed-hero">
        <picture>
          <source media="(max-width: 767px)" srcSet={assetUrl("/art/building-night-800.webp")} />
          <img src={assetUrl("/art/banner-1600.webp")} srcSet={`${assetUrl("/art/banner-800.webp")} 1024w, ${assetUrl("/art/banner-1600.webp")} 2048w`} sizes="100vw" alt="Painting of the Z Hostel building at night above a street party, with the Sundeck, Roof Deck and Salakot glowing" />
        </picture>
        <div className="ed-hero__text">
          <p className="z-kicker">Good food, good company, good vibes only</p>
          <h1>Three floors.<br />One building.<br /><span>All Z.</span></h1>
          <p>Salakot on the street. The Roof Deck where it all began. The Sundeck above it all.</p>
        </div>
      </section>

      <nav className="ed-floors" aria-label="Venues">
        {venues.map((v) => (
          <a key={v.id} href={`#${v.id}`}><small>{v.floor.split(",")[0]}</small><b>{v.name}</b></a>
        ))}
      </nav>

      {venues.map((v, i) => (
        <section key={v.id} id={v.id} className={`ed-venue ed-venue--${v.id}${i % 2 ? " is-flip" : ""}`}>
          <div className="container ed-venue__grid">
            <div className="ed-venue__text">
              <p className="ed-venue__floor">{v.floor}{v.tag && <em>{v.tag}</em>}</p>
              <h2>{v.name}</h2>
              <p className="ed-venue__tagline">{v.tagline}</p>
              {v.text.map((t, j) => <p key={j}>{t}</p>)}
              <ul className="ed-venue__facts">{v.facts.map((f) => <li key={f}>{f}</li>)}</ul>
              <SmartLink className="ed-btn" to={v.cta.to}>{v.cta.label}</SmartLink>
            </div>
            <div className={`ed-venue__photos n${v.images.length}`}>
              {v.images.map((img, j) => (
                <span key={img.src} className="zoomable"><img {...zoom} src={assetUrl(img.src)} srcSet={img.src.includes("-1600") ? `${assetUrl(img.src.replace("-1600", "-800"))} 800w, ${assetUrl(img.src)} 1600w` : undefined} sizes="(max-width: 860px) 100vw, 640px" alt={img.alt} loading={i === 0 && j === 0 ? "eager" : "lazy"} decoding="async" /></span>
              ))}
            </div>
          </div>
        </section>
      ))}

      <PhotoRiver set="food" rows={1} title="Food finds at Z" text="The Z Burger, yakitori, the Z Veggie Pizza and a proper Caesar salad." />
      <PhotoWall set="roof" title="Up on the roof" text="Same view, different friends, every night since 2015." />

      <section className="ed-cta">
        <div className="container">
          <h2>Planning a party?</h2>
          <p>Christmas parties, birthdays, company nights: every floor of Z can be yours. Packages are fully consumable.</p>
          <Link className="ed-btn ed-btn--dark" to="/event-packages/">See event packages</Link>
          <Link className="ed-btn ed-btn--ghost" to="/whats-on/">What’s on this week</Link>
        </div>
      </section>
    </main>
  );
}
