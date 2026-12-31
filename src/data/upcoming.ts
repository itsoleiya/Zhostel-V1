import type { UpcomingEvent } from "./types";
import { site } from "./site";
import { nye } from "./nye";

/**
 * "Coming up" cards. Copied from https://zhostel.github.io/events/ (Oct 2026).
 * Cards hide themselves after `endsAt`; the whole section hides when none are left.
 */
export const upcomingSection = {
  kicker: "Coming up",
  title: "What's on at Z",
  sourceUrl: "https://zhostel.github.io/events/",
};

export const upcomingEvents: UpcomingEvent[] = [
  {
    id: "salakot-sessions-dec-2026",
    tag: "Salakot · DJ Sessions",
    title: "Salakot Sessions",
    dateText: "Wed Dec 16 to Sat Dec 19 · nightly",
    venue: "Salakot, ground floor of Z Hostel",
    startsAt: "2026-12-16T18:00:00+08:00",
    endsAt: "2026-12-20T03:00:00+08:00",
    description: "A different DJ and genre every night at our new streetside resto-bar: Si Don Jaime, Breaking Silence, Herb Cabral and Don Renato.",
    image: "venues/salakot-lounge-night-800.webp",
    imageAlt: "Guests at Salakot's tables in front of the nipa-roofed bar",
    primary: { label: "Meet Salakot", url: "eat-and-drink/#salakot" },
    secondary: { label: "Book a party", url: "event-packages/?space=salakot#inquire" },
  },
  {
    id: "nye-2026",
    tag: "New Year's Eve · Sundeck & Roofdeck",
    title: "New Year's Eve White Party",
    dateText: "Thu, Dec 31, 2026 · 7PM til late",
    venue: "Sundeck & Roofdeck at Z Hostel, 5660 Don Pedro St.",
    startsAt: "2026-12-31T19:00:00+08:00",
    endsAt: "2027-01-01T04:00:00+08:00",
    description:
      "Dress in white and count down to 2027 with drinks, a shooter and an open buffet of bar bites. Sundeck PHP 1,500 per pax (with a premium view of the fireworks) or Roofdeck PHP 1,000 per pax.",
    image: "events/new-years-eve/card.webp", // local copy in public/
    imageAlt: "New Year's Eve White Party at Z Hostel, fireworks behind silver lettering",
    reservationsId: nye.eventId,
    closesAt: nye.closesAt,
    options: nye.venues.map((v) => ({
      id: v.id, name: v.name, price: `PHP ${v.price.toLocaleString("en-US")}`, line: v.short, photo: v.photo, alt: v.photoAlt,
      url: `events/new-years-eve/?venue=${v.id}#reserve`,
    })),
    included: ["2 cocktails, 4 local beers or 3 Coronas", "1 shooter", "Open buffet of bar bites"],
    primary: { label: "Reserve your slot", url: "events/new-years-eve/" }, // page inside this site
    secondary: { label: "Stay for the party", url: site.bookingUrl },
  },
];

/** Orange bar at the top of every page (copied from zhostel.github.io/events/). Links hide after their event ends. */
export const announcement = {
  label: "",
  links: [
    { eventId: "salakot-sessions-dec-2026", text: "New at Z: Salakot, our ground-floor resto-bar. DJs Wed to Sat", url: "eat-and-drink/#salakot" },
    { eventId: "nye-2026", text: "New Year's Eve White Party, Dec 31: reserve your slot", closedText: "New Year's Eve White Party, tonight from 7PM: call for last-minute slots", liveText: "New Year's Eve White Party: happening now, til late", url: "events/new-years-eve/" },
  ],
};
