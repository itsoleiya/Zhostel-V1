/**
 * Content model. Every value here was copied from the live site (zhostel.com, audited Oct 2026).
 * `null` means the original site does not publish that value.
 */

/** A path like "/wp-content/uploads/…" (resolved through assetUrl) or a full URL. */
export type AssetPath = string;

export interface Img {
  /** Poster-style photo: always shown in full, never cropped. */
  whole?: boolean;
  src: AssetPath;
  alt: string;
  /** Vertical caption shown on carousel slides, as on the original. */
  caption?: string;
}

export interface Hero {
  /** Photos that crossfade behind the title, instead of the cover video. */
  slides?: string[];
  /** Background photo. When null the looping cover video plays instead (as on Contact/Blog). */
  image: AssetPath | null;
  logo: AssetPath | null;
  title: string | null;
  subtitle: string | null;
  /** Small rotated credit at the right edge, e.g. "@ ZHostel 2018". */
  copyright: string | null;
  /** true = no cover video; plain dark background when there is no photo either (Careers). */
  noVideo?: boolean;
}

export interface PageMeta {
  slug: string;
  title: string;
  metaDescription: string | null;
  navigationLabel: string | null;
  sourceUrl: string;
}

export interface Feature {
  id: string;
  heading: string;
  subheading: string | null;
  body: string[];
  images: Img[];
  link: { label: string; url: string; external?: boolean } | null;
  showBookNow: boolean;
}

export interface Room {
  id: string;
  name: string;
  tagline: string | null;
  description: string[];
  notes: string[];
  /** Price text exactly as published, e.g. "PHP 1350 / bed with breakfast". */
  publishedPrice: string[];
  priceNote: string | null;
  images: Img[];
  bookingUrl: string;
}

export interface Amenity { label: string; icon: string; }

export interface Review {
  stars: number;
  /** Star glyphs exactly as printed (the home page shows "★★★★☆", the rooms page "★★★★"). */
  glyphs?: string;
  title: string;
  text: string;
  image: AssetPath;
  platform: { name: string; logo: AssetPath; width: number; height: number };
}

export interface GalleryAlbum { title: string; images: AssetPath[]; }
export interface GalleryYear { year: string; albums: GalleryAlbum[]; }

export interface Venue {
  name: string;
  kind: string | null;
  description: string[];
  image: AssetPath;
  url: string | null;
  linkLabel: string | null;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  date: string;
  modified: string;
  categories: string[];
  excerpt: string;
  featuredImage: { src: AssetPath; alt: string; width: number | null; height: number | null } | null;
  contentHtml: string;
  sourceUrl: string;
}

export interface UpcomingEvent {
  id: string;
  tag: string;                 // orange pill, e.g. "Salakot opening night · Halloween"
  title: string;
  dateText: string;            // as published
  venue: string;
  /** Countdown target, with Manila offset. */
  startsAt: string;
  /** Card disappears after this time. */
  endsAt: string;
  description: string;
  image: string;               // full URL of the source picture
  imageAlt: string;
  /** With ticket options, an event that is the only one coming up gets the wide layout: shared details once, then one photo panel per option. */
  options?: { id: string; name: string; price: string; line: string; photo: string; alt: string; url: string }[];
  /** Event id in the reservations system, so options that are full show "Sold out" by themselves. */
  reservationsId?: string;
  /** Online requests stop at this time; buttons then point to the phone. */
  closesAt?: string;
  /** What every ticket includes. */
  included?: string[];
  primary: { label: string; url: string };
  secondary: { label: string; url: string };
}
