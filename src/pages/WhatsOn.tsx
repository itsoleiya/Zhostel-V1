import { PhotoRiver } from "../components/Alive";
import Hero from "../components/Hero";
import Upcoming from "../components/Upcoming";
import { SectionTitle } from "../components/Media";
import { PhotoCta } from "../components/Sections";
import { NewsArchive, UpdatesFeed, ZStreetCalendar } from "../components/Story";
import { heroes, pageMeta } from "../data/pages";
import { site } from "../data/site";
import { usePageMeta } from "../utils/meta";

export default function WhatsOn() {
  const m = pageMeta.whatsOn;
  usePageMeta({ title: m.title, description: m.metaDescription, path: m.slug });
  return (
    <>
      <Hero data={heroes.whatsOn} />
      <main id="content">
        <Upcoming id="whats-on-now" />
        <UpdatesFeed title="Updates" />
        <PhotoRiver set="music" title="Who’s played here" text="Acoustic Sundays, DJ booths, brass bands and street stages." />
        <section className="section section--grey">
          <div className="container text-center">
            <SectionTitle>Z Street this year</SectionTitle>
            <ZStreetCalendar id="whats-on-calendar" />
          </div>
        </section>
        <section className="section section--white">
          <div className="container text-center">
            <SectionTitle>Every week at Z</SectionTitle>
            <ul className="z-proof">
              <li><b>Sunset Sessions</b><p>Every day from 6PM on the Roofdeck, with the best sunset view in Poblacion.</p></li>
              <li><b>Happy Hour</b><p>Monday to Thursday, 5 to 8PM.</p></li>
              <li><b>Weekend nights</b><p>Rooftop parties over the Makati skyline every weekend.</p></li>
            </ul>
          </div>
        </section>
        <NewsArchive />
        <PhotoCta title="Follow the vibe" image="/story/roofdeck-night-1600.webp" button="Follow on Instagram" url={site.social.instagram} external />
      </main>
    </>
  );
}
