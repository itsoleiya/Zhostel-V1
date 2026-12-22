import { PhotoRiver, PhotoWall, zoom } from "../components/Alive";
import Hero from "../components/Hero";
import { SectionTitle } from "../components/Media";
import { FlipGrid } from "../components/Sections";
import { activities, tours } from "../data/events";
import { heroes, pageMeta } from "../data/pages";
import { assetUrl } from "../utils/assets";
import { usePageMeta } from "../utils/meta";
import "./pages.css";
import Upcoming from "../components/Upcoming";
import { Link } from "react-router-dom";
import { TheBlock, ZStreetCalendar } from "../components/Story";

export default function Events() {
  usePageMeta({ title: pageMeta.events.title, path: pageMeta.events.slug });
  return (
    <>
      <Hero data={heroes.events} />
      <main id="content">
        <Upcoming id="coming-up-events" />
        <section className="section section--grey" id="activities">
          <div className="container text-center">
            <SectionTitle>Activities</SectionTitle>
            <ul className="activity-cards">
              {activities.cards.map((c) => (
                <li key={c.title} className="activity-card">
                  <div className="activity-card__photo"><img {...zoom} data-zoom={c.full ? assetUrl(c.full) : ""} src={assetUrl(c.image)} alt={c.title} width={390} height={400} loading="lazy" /></div>
                  <h3><b>{c.title}</b> {c.detail}</h3>
                </li>
              ))}
            </ul>
            <ul className="activity-details">
              {activities.details.map((d) => (
                <li key={d.label}><strong>{d.label}</strong>: {d.text}</li>
              ))}
            </ul>
          </div>
        </section>

        <PhotoWall set="days" title="Out of the city, into the sea" text="Beach festivals, bamboo bikes, food crawls and farm days. We never could keep the good vibes in the building." />

        <section className="section section--grey" id="z-street">
          <div className="container text-center">
            <SectionTitle>Z Street</SectionTitle>
            <p style={{ maxWidth: 760, margin: "0 auto 30px" }}>Since 2017 we have closed Don Pedro Street for Poblacion’s biggest street parties. Here is the calendar, and the neighbors who make the street.</p>
            <ZStreetCalendar id="events-calendar" />
            <p style={{ margin: "30px 0 50px" }}><Link className="text-link" to="/z-street/">MORE ABOUT Z STREET</Link></p>
            <TheBlock />
          </div>
        </section>

        <section className="section section--white" id="tours">
          <div className="container text-center">
            <SectionTitle>Tours (Coming Soon)</SectionTitle>
            <FlipGrid items={tours} variant="photo" />
          </div>
        </section>
        <PhotoRiver set="street" start={29} title="Nights on Z Street" />
      </main>
    </>
  );
}
