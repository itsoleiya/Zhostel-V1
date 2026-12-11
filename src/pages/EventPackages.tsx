import { useCallback, useEffect, useRef, useState } from "react";
import {
  ADDITIONAL_GUEST_RATE, bannerText, banners, eventTypes, xmasBanner, exclusions, inclusions, isChristmasSeason, menuNote, menuSets,
  packagesIntro, peso, priceDisclaimer, spaces,
} from "../data/eventPackages";
import { usePageMeta } from "../utils/meta";
import InquiryWizard, { type Preset } from "./InquiryWizard";
import "./pages.css";
import "./EventPackages.css";
import "./InquiryWizard.css";

const BANNER_IMG = "/events/packages/salakot-banner.webp";
const BANNER_IMG_SMALL = "/events/packages/salakot-banner-960.webp";
// December banner (Salakot Web Assets): building on the right, text on the left as real HTML text.
// Images (xmas-hero-1920/2880/mobile.webp) are set in EventPackages.css (.ep-xmas__art).
const XMAS_FONTS = "https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Inter:wght@400;500;600&display=swap";

export default function EventPackages() {
  // Christmas title + link preview (README). Year-round values return in the January publish:
  //   title "Event Packages | Z Hostel", image omitted, and the matching entry in scripts/generate-sitemap.mjs.
  usePageMeta({
    title: "Christmas Party Venue in Poblacion, Makati | Salakot at Z Hostel",
    path: "/event-packages/",
    description: "New streetside resto-bar at Z Hostel. Private parties for 30–60 guests from ₱30,000, fully consumable. No venue fee.",
    image: "https://zhostel.com/events/packages/og-share-1200x630.jpg",
  });

  const formRef = useRef<HTMLElement>(null);
  const [preset, setPreset] = useState<Preset>({ nonce: 0 });
  const toForm = useCallback(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), []);
  const pickSpace = (id: string) => { setPreset((p) => ({ space: id, nonce: p.nonce + 1 })); toForm(); };

  // Poster QR link: /event-packages/?space=salakot&event=christmas#inquire
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const space = q.get("space") ?? undefined, event = q.get("event") ?? undefined;
    if (space || event) setPreset({ space, event, nonce: 1 });
    if (space || event || window.location.hash === "#inquire") setTimeout(toForm, 300);
  }, [toForm]);

  const xmas = isChristmasSeason();
  const banner = xmas ? banners.christmas : banners.yearRound;
  const salakotRate = spaces.find((s) => s.id === "salakot")?.rate ?? 30000;
  useEffect(() => {
    if (!xmas || document.querySelector(`link[href="${XMAS_FONTS}"]`)) return;
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = XMAS_FONTS; document.head.appendChild(l);
  }, [xmas]);

  return (
    <>
      {xmas ? (
        <section className="ep-xmas" aria-label="New Christmas party venue">
          <div className="ep-xmas__art" role="img" aria-label={xmasBanner.alt} />
          <div className="container ep-xmas__inner">
            <div className="ep-xmas__top">
              <h1>{xmasBanner.h1}</h1>
              <p className="ep-xmas__sub">{xmasBanner.subhead}</p>
            </div>
            <div className="ep-xmas__more">
              <p className="ep-xmas__eyebrow">{xmasBanner.eyebrow}</p>
              <p className="ep-xmas__line">{xmasBanner.line}</p>
              <p className="ep-xmas__offer">{xmasBanner.offer(salakotRate)}</p>
              <p className="ep-xmas__details">{xmasBanner.details}</p>
              <button type="button" className="ep-xmas__btn" onClick={() => { setPreset((p) => ({ space: "salakot", event: "christmas", nonce: p.nonce + 1 })); toForm(); }}>{xmasBanner.button}</button>
            </div>
          </div>
        </section>
      ) : (
        <section className="ep-banner" style={{ backgroundImage: `linear-gradient(90deg, rgba(48,6,10,.92) 0%, rgba(48,6,10,.75) 45%, rgba(48,6,10,.25) 100%), url(${BANNER_IMG})` }}>
          <div className="container ep-banner__inner">
            <h1>{banner.title} <span>{banner.accent}</span></h1>
            <p>{bannerText(salakotRate)}</p>
            <button type="button" className="ep-banner__btn" onClick={toForm}>Unlock your date</button>
          </div>
        </section>
      )}
      <main id="content" className="ep">
        <section className="section section--white ep-intro">
          <div className="container text-center">
            <h2 className="ep-title">{packagesIntro.title}</h2>
            <p className="ep-lede">{packagesIntro.lede}</p>
            <p className="ep-badge"><b>{packagesIntro.badge}</b> <span>{packagesIntro.badgeNote}</span></p>
            <ul className="ep-types">
              {eventTypes.map((t) => (
                <li key={t.id}><h3>{t.title}</h3><p>{t.text}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section--grey" aria-labelledby="ep-spaces">
          <div className="container">
            <h2 id="ep-spaces" className="ep-h2">Our event spaces</h2>
            <p className="ep-sub">Each rate is a <b>minimum spend</b>, with no venue fee. Choose either a <b>fully consumable package</b> (order from the Z Hostel menu) or a <b>curated menu package</b>: both have the same minimum spend. Your bill can go above it, never below. Every package is 4 hours with exclusive use of the space. Additional guests: {peso(ADDITIONAL_GUEST_RATE)} each (fully consumable).</p>
            <ul className="ep-spaces">
              {spaces.map((s) => (
                <li key={s.id} className="ep-space">
                  {s.id === "salakot" && xmas
                    ? <img src={xmasBanner.cardImage} alt={xmasBanner.cardAlt} loading="lazy" width={960} height={720} style={{ objectPosition: "50% 15%" }} />
                    : <img src={s.image} alt={`${s.name} at Z Hostel`} loading="lazy" width={800} height={533} />}
                  <div className="ep-space__body">
                    {s.tag && <span className="ep-tag">{s.tag}</span>}
                    <h3>{s.name}</h3>
                    {s.tagline && <p className="ep-space__tagline">{s.tagline}</p>}
                    {s.option && <p className="ep-space__opt">{s.option}</p>}
                    {s.rate !== null
                      ? <p className="ep-price">Starts at <b>{peso(s.rate)}</b> <span>fully consumable</span></p>
                      : <p className="ep-price">Price <b>Upon quote</b> <span>build your own</span></p>}
                    <ul className="ep-facts">
                      <li><span>Guest capacity</span>{s.capacityLabel}</li>
                      <li><span>Duration</span>{s.rate !== null ? "4 hours" : "Flexible"}</li>
                      <li><span>Accommodation</span>{s.rooms === null ? "Upon request" : s.rooms === 1 ? "1 room" : `${s.rooms} rooms`}</li>
                      <li><span>Parking</span>{s.parking === null ? "Upon request" : s.parking === 1 ? "1 free slot" : `${s.parking} free slots`}</li>
                      {s.idealFor && <li><span>Ideal for</span>{s.idealFor}</li>}
                    </ul>
                    <button type="button" className="ep-btn" onClick={() => pickSpace(s.id)}>Inquire for this space</button>
                  </div>
                </li>
              ))}
            </ul>
            <p className="ep-disclaimer">{priceDisclaimer}</p>
          </div>
        </section>

        <section className="section section--white" aria-labelledby="ep-inc">
          <div className="container ep-incwrap">
            <div>
              <h2 id="ep-inc" className="ep-h2 ep-left">Inclusions</h2>
              <ul className="ep-check">{inclusions.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
            <div className="ep-excl">
              <h3>Not included</h3>
              <ul>{exclusions.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section section--dark ep-menus" aria-labelledby="ep-menu">
          <div className="container">
            <h2 id="ep-menu" className="ep-h2">Curated menu sets</h2>
            <p className="ep-sub">{menuNote} Curated packages are an alternative to the fully consumable package, not an additional charge. The same venue minimum spend applies.</p>
            <ul className="ep-menu-list">
              {menuSets.map((m) => (
                <li key={m.id} className="ep-menu">
                  <h3>{m.name}</h3>
                  <p className="ep-menu__price">{m.price ? `${peso(m.price)} per person` : "Personalized quote"}</p>
                  {m.sections.map((sec) => (
                    <div key={sec.heading}>
                      <h4>{sec.heading}</h4>
                      <ul>{sec.items.map((it) => <li key={it}>{it}</li>)}</ul>
                    </div>
                  ))}
                  {m.note && <p className="ep-menu__note">{m.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section ref={formRef} id="inquire" className="section section--white ep-inquire" aria-label="Unlock your date">
          <div className="container">
            <InquiryWizard preset={preset} image={BANNER_IMG_SMALL} />
          </div>
        </section>
      </main>
    </>
  );
}
