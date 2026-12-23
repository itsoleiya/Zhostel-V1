/**
 * New Year's Eve White Party 2026 (zhostel.com/events/new-years-eve/).
 * Prices and capacities also live in Supabase (reservation_venues, event "nye-2026"): change both together.
 * Reservations: guests send a request here, the resa team collects payment privately and confirms.
 */
const IMG = "/events/new-years-eve";

export const nye = {
  eventId: "nye-2026",
  path: "/events/new-years-eve/",
  title: "New Year's Eve White Party",
  presents: "Z Hostel presents",
  dateLong: "Thursday, December 31, 2026",
  dateShort: "Thu, Dec 31",
  time: "7PM til late",
  dressCode: "White",
  intro: "Ring in 2027 dressed in white, drink in hand, up on the decks of Z Hostel in Poblacion.",
  startsAt: "2026-12-31T19:00:00+08:00",
  /** Online requests stop here (same as reservation_events.closes_at). */
  closesAt: "2026-12-31T18:00:00+08:00",
  /** After this the page says the party is over. */
  endsAt: "2027-01-01T04:00:00+08:00",
  address: "Z Hostel, 5660 Don Pedro St., Poblacion, Makati",
  og: `${IMG}/og-share-1200x630.jpg`,
  inclusions: [
    { title: "Your drinks", text: "Choice of 2 cocktails, 4 local beers, or 3 Corona beers" },
    { title: "1 shooter", text: "Included for every guest" },
    { title: "Open buffet", text: "Open buffet of bar bites" },
  ],
  venues: [
    {
      id: "sundeck", name: "Sundeck", price: 1500, capacity: 60,
      line: "Up to 60 guests.",
      extra: "Plus exclusive Sundeck access for a premium view of the fireworks display.",
      photo: "/vibes/archive/2025-411.webp", photoAlt: "New Year's Eve crowd on the Sundeck filming the fireworks over the lit-up Rockwell towers",
      short: "Front row for the fireworks. Up to 60 guests.",
      poster: `${IMG}/poster-sundeck-720.webp`, posterFull: `${IMG}/nye-white-party-sundeck.jpg`,
      alt: "New Year's Eve White Party at the Sundeck poster, PHP 1,500 per pax",
    },
    {
      id: "roofdeck", name: "Roofdeck", price: 1000, capacity: 150,
      line: "Roofdeck A and B together, up to 150 guests.",
      extra: "",
      photo: "/vibes/archive/2020-302.webp", photoAlt: "New Year's Eve dance floor on the Roofdeck, seen from above",
      short: "The big dance floor. Up to 150 guests.",
      poster: `${IMG}/poster-roofdeck-720.webp`, posterFull: `${IMG}/nye-white-party-roofdeck.jpg`,
      alt: "New Year's Eve White Party at the Roofdeck poster, PHP 1,000 per pax",
    },
  ],
  contact: {
    phoneDisplay: "+63 917 889 8531",
    phoneTel: "+639178898531",
    email: "reservations@zhostel.com",
    messenger: "https://m.me/zhostelph",
  },
  steps: [
    { title: "Send your request", text: "Fill in the form below, or call, text or message our reservations team." },
    { title: "We contact you", text: "Our team reaches out with the payment details for your slots." },
    { title: "Pay to confirm", text: "Your slots are reserved once your payment is received. See you on the deck!" },
  ],
  safety: "Pay only through Z Hostel's official reservations team at +63 917 889 8531. We'll never ask you to pay through any other number or page.",
  maxGuests: 20,
};

export type NyeVenue = (typeof nye.venues)[number];
