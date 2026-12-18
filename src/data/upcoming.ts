import type { UpcomingEvent } from "./types";
import { site } from "./site";

/**
 * "Coming up" cards. Copied from https://zhostel.github.io/events/ (Oct 2026).
 * Cards hide themselves after `endsAt`; the whole section hides when none are left.
 */
export const upcomingSection = {
  kicker: "Coming up",
  title: "New Year's Eve at Z",
  sourceUrl: "https://zhostel.github.io/events/",
};

export const upcomingEvents: UpcomingEvent[] = [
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
    { eventId: "nye-2026", text: "New Year's Eve White Party, Dec 31: reserve your slot", url: "events/new-years-eve/" },
  ],
};
