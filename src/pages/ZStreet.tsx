import Hero from "../components/Hero";
import { SectionTitle } from "../components/Media";
import { FlipGrid, PhotoCta } from "../components/Sections";
import { HalloweenChart, StatBand, ZStreetCalendar } from "../components/Story";
import { press, proof } from "../data/story";
import { zStreet } from "../data/events";
import { heroes, pageMeta } from "../data/pages";
import { usePageMeta } from "../utils/meta";
import "./pages.css";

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
            <SectionTitle>Poblacion’s street party</SectionTitle>
            <p className="z-chapter__lead" style={{ maxWidth: 760, margin: "0 auto 20px" }}>Since 2017 Z Hostel and PLUD have closed Don Pedro and Alfonso Streets for Poblacion’s biggest parties and turned them into one open-air party: 25 editions, more than 300,000 people and a record 25,000 in one night.</p>
            <p style={{ maxWidth: 760, margin: "0 auto" }}>Neighboring bars and restaurants open onto the street, DJs and bands play several stages, and the costume contest at Halloween has become a Poblacion tradition.</p>
          </div>
        </section>

        <section className="section section--grey">
          <div className="container text-center">
            <SectionTitle>The calendar</SectionTitle>
            <ZStreetCalendar />
            <HalloweenChart />
          </div>
        </section>

        <section className="section section--white" id="proof">
          <div className="container text-center">
            <SectionTitle>Permitted, endorsed, counted</SectionTitle>
            <ul className="z-proof">
              {proof.map((p) => <li key={p.big}><b>{p.big}</b><p>{p.text}</p>{p.url && <a className="text-link" href={p.url} target="_blank" rel="noopener noreferrer">See source →</a>}</li>)}
            </ul>
            <p style={{ maxWidth: 760, margin: "36px auto 0" }}>Every Z Street is permitted by the City of Makati and Barangay Poblacion and coordinated with fire, police, health and disaster-response offices, with medics, ambulances, CCTV and professional crowd management on the street.</p>
            <div className="z-press" aria-label="Press coverage">
              {press.map((p) => <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>)}
            </div>
          </div>
        </section>

        <section className="section section--grey" id="venues">
          <div className="container text-center">
            <SectionTitle>On the street</SectionTitle>
            <FlipGrid items={zStreet} variant="logo" />
          </div>
        </section>

        <PhotoCta title="Bring your brand to Z Street" image="/story/street-crowd-1600.webp" button="Partner with us" url="/#contact-us">
          <p style={{ maxWidth: 640, margin: "10px auto 0" }}>Partnership packages for every Z Street party. Ask us for the 2027 calendar.</p>
        </PhotoCta>
      </main>
    </>
  );
}
