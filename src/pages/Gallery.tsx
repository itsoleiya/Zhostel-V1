import { PhotoWall, zoom } from "../components/Alive";
import Hero from "../components/Hero";
import Carousel from "../components/Carousel";
import { SectionTitle } from "../components/Media";
import { ContactLines, MapEmbed } from "../components/Sections";
import { gallery as original } from "../data/gallery";
import { galleryArchive } from "../data/galleryArchive";
import { heroes, locationBlock, pageMeta } from "../data/pages";
import { assetUrl } from "../utils/assets";
import { usePageMeta } from "../utils/meta";
import "./pages.css";
import "../components/Story.css";

/** Z's albums from 2015 to today, newest first; the original gallery albums stay in their years. */
const gallery = [...new Set([...galleryArchive, ...original].map((y) => y.year))]
  .sort((a, b) => b.localeCompare(a))
  .map((year) => ({ year, albums: [...original, ...galleryArchive].filter((y) => y.year === year).flatMap((y) => y.albums) }));

export function LocationSection() {
  return (
    <section className="section section--white">
      <div className="container text-center">
        <SectionTitle>Location</SectionTitle>
        <div className="contact-grid">
          <ContactLines phones={locationBlock.phones} address={locationBlock.address} email={false} />
          <MapEmbed />
        </div>
      </div>
    </section>
  );
}

export default function Gallery() {
  usePageMeta({ title: pageMeta.gallery.title, path: pageMeta.gallery.slug });
  return (
    <>
      <Hero data={heroes.gallery} />
      <main id="content">
        <PhotoWall set="best" start={6} title="Watch it change" text="Every photo here is from Z. Tap any picture on this page to open it, or jump to a year below." />
        <nav className="z-archive__years" aria-label="Jump to year" style={{ justifyContent: "center", marginBottom: 0 }}>
          {gallery.map((y) => <a key={y.year} href={`#${y.year}`}>{y.year}</a>)}
        </nav>
        {gallery.map((y) => (
          <section className="section section--white" id={y.year} key={y.year}>
            <div className="container text-center">
              <SectionTitle>{y.year}</SectionTitle>
              <div className="gallery-grid">
                {y.albums.map((a) => (
                  <div className="gallery-album" key={a.title}>
                    <Carousel
                      items={a.images}
                      label={`${a.title} photos`}
                      render={(src, i) => (
                        <img {...zoom} src={assetUrl(src)} alt={`${a.title}, photo ${i + 1} of ${a.images.length}`} loading="lazy" decoding="async" />
                      )}
                    />
                    <div className="gallery-album__title on-dark" aria-hidden="true"><h3>{a.title}</h3></div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
        <LocationSection />
      </main>
    </>
  );
}
