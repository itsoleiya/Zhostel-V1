import { Link } from "react-router-dom";
import { PhotoRiver, PhotoWall, zoom } from "../components/Alive";
import Hero from "../components/Hero";
import { SectionTitle } from "../components/Media";
import { PhotoCta } from "../components/Sections";
import { HalloweenThemes, StatBand, TheBlock, ZStreetCalendar } from "../components/Story";
import { press, proof } from "../data/story";
import { heroes, pageMeta } from "../data/pages";
import { usePageMeta } from "../utils/meta";
import { assetUrl } from "../utils/assets";
import "./pages.css";

// Photos of Hab-Haban sa Poblacion, a neighbor in the Vine Building (not part of Z).
const habhab = [
  { src: "/z/habhaban-room-1600.webp", alt: "Guests talking to the crew inside Hab-Haban sa Poblacion" },
  { src: "/z/habhaban-dish-1600.webp", alt: "Pancit habhab topped with a fried egg, with a strip of banana leaf" },
  { src: "/z/habhaban-kitchen-1600.webp", alt: "Cooking at the wok in the open kitchen of Hab-Haban" },
  { src: "/z/habhaban-wall-1600.webp", alt: "Hab-Haban sa Poblacion street food banner on the wall" },
];

export default function ZStreet() {
  const m = pageMeta.zstreet;
  usePageMeta({ title: m.title, description: m.metaDescription, path: m.slug });
  return (
    <>
      <Hero data={heroes.zstreet} />
      <main id="content">
        <StatBand />
        <section className="section section--white" id="about-z-street">
          <div className="container text-center">
            <SectionTitle>Good vibes, no walls</SectionTitle>
            <p className="z-chapter__lead" style={{ maxWidth: 760, margin: "0 auto 20px" }}>When the Roof Deck got too small for the vibe, we took it to the street. Since 2017 Z Hostel and PLUD have closed Don Pedro and Alfonso Streets for Poblacion’s biggest parties and turned them into one open-air party. More than 300,000 people have partied on Z Street since.</p>
            <p style={{ maxWidth: 760, margin: "0 auto" }}>Neighboring bars and restaurants open onto the street, DJs and bands play several stages, and the costume contest at Halloween has become a Poblacion tradition.</p>
          </div>
        </section>

        <PhotoRiver set="street" title="Every party, every year" text="St. Patrick’s, Cinco de Mayo, Repoblacion and Halloween since 2017. Tap a photo to see which night it was." />

        <section className="section section--grey">
          <div className="container text-center">
            <SectionTitle>The calendar</SectionTitle>
            <ZStreetCalendar />
            <HalloweenThemes />
          </div>
        </section>

        <PhotoWall set="patricks" title="St. Patrick’s turned the street green" text="Don Pedro Street lit green from end to end, live sets indoors and out, and a crowd too big to photograph from the ground.">
          <Link className="btn-outline" to="/green-light-district-st-patricks-day-celebration-at-poblacion-makati/"><span>Read the St. Patrick’s story</span></Link>
        </PhotoWall>

        <section className="section section--white" id="proof">
          <div className="container text-center">
            <SectionTitle>Permitted and endorsed</SectionTitle>
            <ul className="z-proof">
              {proof.map((p) => <li key={p.big}><b>{p.big}</b><p>{p.text}</p>{p.url && <a className="text-link" href={p.url} target="_blank" rel="noopener noreferrer">See source →</a>}</li>)}
            </ul>
            <div className="z-press" aria-label="Press coverage">
              {press.map((p) => <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>)}
            </div>
          </div>
        </section>

        <section className="section section--grey" id="venues">
          <div className="container text-center">
            <SectionTitle>The block</SectionTitle>
            <p style={{ maxWidth: 760, margin: "0 auto 30px" }}>Z Street is a block, not one venue: Z Hostel, the Vine Building across the street, and the bars and kitchens of Don Pedro, Alfonso and Fermina.</p>
            <TheBlock />
          </div>
        </section>

        <section className="section z-habhab" aria-labelledby="habhaban">
          <div className="container z-habhab__grid">
            <div>
              <h2 id="habhaban">Lucban noodles, five floors up</h2>
              <p>Climb the Vine Building, right across from Z, and you end up in a brick room full of posters, flags and guitars. This is Hab-Haban sa Poblacion, where Chef Punk left the band and picked up a wok.</p>
              <p>Order the pancit habhab, the noodles of Lucban, Quezon. Back home it is eaten straight off a banana leaf, no fork. Up here it comes with an egg on top and good company at the next table.</p>
              <a className="btn-outline" href="https://www.instagram.com/_chefpunk_/" target="_blank" rel="noopener noreferrer"><span>Check if they're open tonight</span><span className="sr-only"> (opens Instagram)</span></a>
            </div>
            <ul>
              {habhab.map((p) => <li key={p.src} className="zoomable"><img {...zoom} src={assetUrl(p.src)} width={1280} height={720} alt={p.alt} loading="lazy" decoding="async" /></li>)}
            </ul>
          </div>
        </section>

        <PhotoWall set="streetPeople" title="You, on this street" />

        <PhotoCta title="Bring your brand to Z Street" image="/story/street-crowd-1600.webp" button="Partner with us" url="/#contact-us">
          <p style={{ maxWidth: 640, margin: "10px auto 0" }}>Partnership packages for every Z Street party. Ask us for the 2027 calendar.</p>
        </PhotoCta>
      </main>
    </>
  );
}
