import type { UpcomingEvent } from "./types";
import { site } from "./site";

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
    id: "holiday-bazaar-2026",
    tag: "Z Street · Holiday Bazaar",
    title: "Holiday Bazaar on Z Street",
    dateText: "Dec 11 to 20, 2026 · street party Sun, Dec 20",
    venue: "Don Pedro Street, Poblacion, Makati",
    startsAt: "2026-12-11T17:00:00+08:00",
    endsAt: "2026-12-21T03:00:00+08:00",
    description: "Ten days of Christmas on Don Pedro Street, ending with a Z Street party on December 20.",
    image: "story/street-crowd-1600.webp",
    imageAlt: "Crowd on Don Pedro Street under string lights during a Z Street party",
    primary: { label: "About Z Street", url: "z-street/" },
    secondary: { label: "Stay on Z Street", url: site.bookingUrl },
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
    primary: { label: "Reserve your slot", url: "events/new-years-eve/" }, // page inside this site
    secondary: { label: "Stay for the party", url: site.bookingUrl },
  },
];

/** Orange bar at the top of every page (copied from zhostel.github.io/events/). Links hide after their event ends. */
export const announcement = {
  label: "",
  links: [
    { eventId: "holiday-bazaar-2026", text: "Holiday Bazaar on Z Street, Dec 11 to 20: see what's on", url: "whats-on/" },
    { eventId: "nye-2026", text: "New Year's Eve White Party, Dec 31: reserve your slot", url: "events/new-years-eve/" },
  ],
};
