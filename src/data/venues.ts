/** The three venues in the Z building, top to bottom. Public-safe facts only (from Z's own posts and event packages). */
const V = "/venues";

export interface Venue {
  id: string;
  name: string;
  floor: string;
  short: string;
  tagline: string;
  text: string[];
  facts: string[];
  images: { src: string; alt: string }[];
  cta: { label: string; to: string };
  tag?: string;
}

export const venues: Venue[] = [
  {
    id: "sundeck",
    name: "Sundeck",
    floor: "Top of Z, above the Roof Deck",
    short: "The highest seat in Poblacion",
    tagline: "Open air, the whole skyline, and the best fireworks view in Makati.",
    text: [
      "Climb past the Roof Deck and you reach the Sundeck: an open-air deck where the Philippine flag flies over Poblacion, with a great part of Metro Manila laid out around you.",
      "By day it is a quiet place to take in the view. On weekends the DJs move up from sundown until late, and on New Year's Eve it is the most wanted spot in the building.",
    ],
    facts: ["DJ nights on weekends", "Private events for up to 50 guests", "Limited guests on New Year's Eve"],
    images: [
      { src: "/vibes/sundeck-dusk-2026-1600.webp", alt: "The nipa-roofed Sundeck bar at dusk with the Makati towers lit up behind" },
      { src: "/z/drone-decks-flag-1600.webp", alt: "The Z Sundeck from above: green turf, a nipa-roofed bar, the Z logo and the Philippine flag over Poblacion" },
      { src: "/z/sundeck-skyline-day-1600.webp", alt: "The Sundeck rail with the Makati skyline and the Philippine flag behind it" },
      { src: `${V}/sundeck-skyline-800.webp`, alt: "Guests on the Z Sundeck at night with the Makati skyline lit up behind them" },
    ],
    cta: { label: "Book the Sundeck for an event", to: "/event-packages/?space=sundeck#inquire" },
  },
  {
    id: "roof-deck",
    name: "Roof Deck",
    floor: "Rooftop, under the white shades",
    short: "The original hangout, since 2015",
    tagline: "Where Z began: sunset drinks, strangers who become friends, the city all around.",
    text: [
      "The Roof Deck is where Z became Z. Since 2015 travelers and locals have met here under the white shades for sunset, a drink and whatever happens next.",
      "Sunset Sessions run every day from 6PM, Happy Hour runs Monday to Thursday, and the bar stays busy until late.",
    ],
    facts: ["Sunset Sessions daily from 6PM", "Happy Hour Mon–Thu, 5–8PM", "Private events for 40 guests, or 80 with both decks"],
    images: [
      { src: "/vibes/roofdeck-night-1600.webp", alt: "The Roof Deck at night: string lights, the Z booth and the skyline" },
      { src: "/z/drone-shades-1600.webp", alt: "The top of the Z building from the air: the Roof Deck under its white shade sails and the Sundeck above" },
      { src: `${V}/roofdeck-bar-800.webp`, alt: "The Z Roof Deck bar at night under white shades, with the Makati skyline behind" },
      { src: `${V}/roofdeck-crowd-800.webp`, alt: "A crowd on the Z Roof Deck at night" },
    ],
    cta: { label: "Book the Roof Deck for an event", to: "/event-packages/?space=roofdeck#inquire" },
  },
  {
    id: "salakot",
    name: "Salakot",
    floor: "Ground floor, on Don Pedro Street",
    short: "Streetside resto-bar, new at Z",
    tag: "New",
    tagline: "You know our rooftop. Now meet the ground floor.",
    text: [
      "Salakot Bar & Restaurant is the newest venue at Z: a streetside resto-bar on the ground floor of the Z building, with good food, a full bar and Philippine folklore on the walls.",
      "Salakot Sessions bring a different DJ and genre every Wednesday to Saturday night. For parties, Salakot takes groups of 30 to 60, fully consumable, with no venue fee.",
    ],
    facts: ["DJ sessions Wednesday to Saturday", "Parties from ₱30,000, fully consumable", "No venue fee · 30 to 60 guests"],
    images: [
      { src: `${V}/salakot-interior-1600.webp`, alt: "Salakot's wood-panelled dining room and bar on the ground floor of Z, in daylight" },
      { src: `${V}/salakot-lounge-night-1600.webp`, alt: "Guests at Salakot at night under the nipa bar and warm yellow lights" },
      { src: `${V}/salakot-candlelit-1600.webp`, alt: "Salakot's candlelit dining room with Philippine folklore paintings on wooden walls" },
      { src: `${V}/salakot-party-1600.webp`, alt: "A company Christmas party filling Salakot, seen from the stairs" },
    ],
    cta: { label: "Unlock your date at Salakot", to: "/event-packages/?space=salakot#inquire" },
  },
];
