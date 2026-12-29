import type { Amenity, Feature, Hero, PageMeta, Review } from "./types";
import { site } from "./site";

const U = "/wp-content/uploads";

export const pageMeta: Record<string, PageMeta> = {
  home: { slug: "/", title: "Z Hostel | Good Vibes Only in Poblacion, Makati since 2015", metaDescription: "Good Vibes Only: the social hostel, roof deck and street parties where travelers and Filipinos meet in Poblacion, Makati. Beds, Salakot resto-bar, Roof Deck, Sundeck and Z Street.", navigationLabel: "Home", sourceUrl: "https://zhostel.com/" },
  about: { slug: "/about-z/", title: "About Z | Z Hostel", metaDescription: null, navigationLabel: "About Z", sourceUrl: "https://zhostel.com/about-z/" },
  rooms: { slug: "/rooms-and-services/", title: "Rooms and Services | Z Hostel", metaDescription: null, navigationLabel: "Rooms & Services", sourceUrl: "https://zhostel.com/rooms-and-services/" },
  events: { slug: "/events-and-activities/", title: "Events and Activities | Z Hostel", metaDescription: null, navigationLabel: "Events & Activities", sourceUrl: "https://zhostel.com/events-and-activities/" },
  gallery: { slug: "/gallery/", title: "Gallery | Z Hostel", metaDescription: null, navigationLabel: "Gallery", sourceUrl: "https://zhostel.com/gallery/" },
  contact: { slug: "/contact-us/", title: "Contact Us | Z Hostel", metaDescription: null, navigationLabel: null, sourceUrl: "https://zhostel.com/contact-us/" },
  story: { slug: "/our-story/", title: "The Z Story: How Z Hostel Gave Poblacion Its Street | Z Hostel", metaDescription: "Good Vibes Only, since day one. Founded in 2015 by backpacker Rommel Marasigan, Z Hostel is the pioneer that turned overlooked Poblacion, Makati into a destination: where travelers and locals meet, and home of Z Street since 2017.", navigationLabel: "Our Story", sourceUrl: "https://zhostel.com/our-story/" },
  zstreet: { slug: "/z-street/", title: "Z Street: Poblacion's Street Party Since 2017 | Z Hostel", metaDescription: "Poblacion's street parties on Don Pedro and Alfonso Streets, Makati, since 2017: Summer Kick Off, Rev Up, Repoblacion and Halloween, with a new world every October.", navigationLabel: "Z Street", sourceUrl: "https://zhostel.com/z-street/" },
  whatsOn: { slug: "/whats-on/", title: "What's On at Z Hostel, Poblacion | Events and Updates", metaDescription: "What's happening at Z Hostel and on Z Street right now: upcoming parties, the Roofdeck, and the latest news from Poblacion, Makati.", navigationLabel: "What's On", sourceUrl: "https://zhostel.com/whats-on/" },
  eatDrink: { slug: "/eat-and-drink/", title: "Eat & Drink at Z Hostel: Salakot, Roof Deck and Sundeck | Poblacion, Makati", metaDescription: "Three venues in one building on Don Pedro Street, Poblacion: Salakot streetside resto-bar on the ground floor, the original Z Roof Deck, and the Sundeck above it.", navigationLabel: "Eat & Drink", sourceUrl: "https://zhostel.com/eat-and-drink/" },
  blog: { slug: "/blog/", title: "Blog | Z Hostel", metaDescription: null, navigationLabel: "Blog", sourceUrl: "https://zhostel.com/blog/" },
};

const slides = (...k: string[]) => k.map((x) => (x.startsWith("/") ? x : `/vibes/${x}-1600.webp`));

export const heroes: Record<string, Hero> = {
  home: { image: `${U}/2018/08/Home-1400x933.jpg`, logo: `${U}/2019/03/Black-w-BG-Logo-300x300.png`, title: "Good Vibes Only", subtitle: null, copyright: null },
  about: { slides: slides("roofdeck-friends-2017", "jarana-2019", "sundeck-friends-2026", "salakot-2026"), image: `${U}/2019/03/Z-Hostel-Rooms-1400x932.jpg`, logo: `${U}/2019/03/White-W-BG-Logo-300x300.png`, title: "Good Company Only", subtitle: "(about Z)", copyright: null },
  rooms: { slides: slides(`${U}/2019/02/Z-Hostel-Rooms-Q1-2019-10-1000x665.jpg`, `${U}/2019/02/Copy-of-Z-Hostel-Rooms-Q1-2019-23-1000x665.jpg`, "/z/room-lounge-1600.webp", "/z/room-private-1600.webp"), image: `${U}/2018/08/ras_cover-1400x933.jpg`, logo: `${U}/2019/03/White-W-BG-Logo-1-300x300.png`, title: "Good Beds Only", subtitle: "(rooms & services)", copyright: null },
  events: { slides: slides("cinco-2017", "tinikling-2019", "mariachi-2024", "fourth-july-2019"), image: `${U}/2018/08/a6-1400x933.jpg`, logo: `${U}/2019/03/Yellow-_-Black-Logo-300x300.png`, title: "Good Days Only", subtitle: "(events & activities)", copyright: null },
  gallery: { slides: slides("repoblacion-friends-2025", "halloween-dj-2025", "sundeck-selfie-2026", "world-cup-2018"), image: `${U}/2018/09/gallery-1400x749.jpg`, logo: `${U}/2019/03/Black-_-Yellow-Logo-300x300.png`, title: "Good Memories Only", subtitle: "(2015 to today)", copyright: null },
  // Careers (new page): black & yellow logo on a plain dark background, no cover video.
  careers: { image: null, logo: `${U}/2019/03/Black-_-Yellow-Logo-300x300.png`, title: "Careers", subtitle: "(join the Z team)", copyright: null, noVideo: true },
  // Event Packages (new page): photo from the 2026 event packages deck behind the logo, no video.
  eventPackages: { image: "/events/packages/hero.webp", logo: `${U}/2019/03/Black-_-Yellow-Logo-300x300.png`, title: "Event Packages", subtitle: "(no venue fee)", copyright: null, noVideo: true },
  // New story pages: Z's own street photos, no cover video.
  story: { slides: slides("world-cup-2018", "repoblacion-friends-2025", "return-2022", "sundeck-friends-2026"), image: "/vibes/world-cup-2018-1600.webp", logo: `${U}/2019/03/Yellow-_-Black-Logo-300x300.png`, title: "The vibe came first", subtitle: "(the Z story, since 2015)", copyright: null, noVideo: true },
  zstreet: { slides: slides("st-patricks-2024", "repoblacion-street-2019", "poblacinco-2025", "cinco-crowd-2017"), image: "/story/street-crowd-1600.webp", logo: `${U}/2019/03/Yellow-_-Black-Logo-300x300.png`, title: "Z Street", subtitle: "(good nights only, since 2017)", copyright: null, noVideo: true },
  whatsOn: { slides: slides("sundeck-party-2026", "lost-bandidos-2017", "halloween-dj-2025", "nye-roofdeck-2025"), image: "/z/skyline-night-1600.webp", logo: `${U}/2019/03/Black-_-Yellow-Logo-300x300.png`, title: "Good Times Only", subtitle: "(what's on at Z)", copyright: null, noVideo: true },
  // The original Contact, Blog and post pages set no hero photo or title, so only the cover video shows.
  plain: { slides: slides("steps", "entrance-night", "repoblacion-street-2019"), image: null, logo: null, title: null, subtitle: null, copyright: null },
};

/* ───────────────────────────── Home ───────────────────────────── */

export const exploreZ: Feature[] = [
  {
    id: "rooms",
    heading: "Sleep it off",
    subheading: "Rooms",
    body: [
      "A good night starts with a good bed. Ours are big and custom-built, each with its own electric socket and reading lamp. Rooms are air-conditioned, from private rooms to 4, 6 and 8-bed dorms. Z is a social hostel, so expect to know your dorm mates by breakfast.",
    ],
    images: [
      { src: "/z/room-private-queen-full.webp", alt: "Private room with a queen bed at Z Hostel", whole: true },
      { src: "/z/room-4-bed-full.webp", alt: "4-bed dorm at Z Hostel", whole: true },
      { src: "/z/room-6-bed-full.webp", alt: "6-bed dorm at Z Hostel", whole: true },
      { src: "/z/room-8-bed-full.webp", alt: "8-bed dorm at Z Hostel", whole: true },
      { src: "/z/room-private-bunk-full.webp", alt: "Private bunk room at Z Hostel", whole: true },
    ],
    link: { label: "MORE", url: "/rooms-and-services/" },
    showBookNow: true,
  },
  {
    id: "cafe",
    heading: "Taste the Flavor",
    subheading: "Cafe",
    body: [
      "Pull up a chair, someone will talk to you. The Z Cafe houses the Original Z blend coffee, a buffet breakfast, and sumptuous bestsellers such as Adobo Flakes, Sisig, Beef Sinigang. New menu additions such as Yakitori and Street Ramen take your hostel dining to a whole new level. Alcoholic beverages and refreshments are always available during cafe hours.",
    ],
    images: [
      { src: "/z/food-food-finds-full.webp", alt: "A table at Z with a burger and fries, Caesar salad, nachos, yakitori, pizza and drinks", whole: true },
      { src: "/z/food-z-burger-full.webp", alt: "The Z Burger with bacon, mushrooms, cheese and fries", whole: true },
      { src: "/z/food-yakitori-full.webp", alt: "Yakitori chicken skewers on lettuce", whole: true },
      { src: "/z/food-veggie-pizza-full.webp", alt: "The Z Veggie Pizza with zucchini and peppers", whole: true },
      { src: "/z/food-caesar-salad-full.webp", alt: "Caesar salad with croutons and bacon", whole: true },
    ],
    link: { label: "Download Menu PDF", url: site.menuPdf, external: true },
    showBookNow: true,
  },
  {
    id: "roofdeck",
    heading: "Where strangers become friends",
    subheading: "Sunset Sessions and Roof Deck",
    body: [
      "This is where it started: Sunday sessions, a guitar, a grill and the skyline. Come up for sunset, stay for whoever you meet. Cold beer, cocktails, and a DJ booth that has hosted local and international artists. Happy Hour runs Monday to Thursday, 5 to 8pm, and on weekends it's a rooftop party.",
    ],
    images: [
      { src: "/vibes/roofdeck-friends-2017-1600.webp", alt: "Travelers and locals laughing on the Roof Deck", caption: "A Wednesday, 2017" },
      { src: "/vibes/nye-2024-1600.webp", alt: "Friends in party crowns with the Rockwell skyline behind", caption: "New Year's Eve" },
      { src: "/vibes/roofdeck-night-1600.webp", alt: "The Roof Deck at night with the Z booth and string lights", caption: "Before the doors open" },
      { src: "/vibes/nye-roofdeck-2025-1600.webp", alt: "A full Roof Deck on New Year's Eve", caption: "And after" },
      { src: "/vibes/sundeck-dusk-2026-1600.webp", alt: "The Sundeck bar at dusk", caption: "Upstairs, the Sundeck" },
    ],
    link: null,
    showBookNow: true,
  },
  {
    id: "hood",
    heading: "Explore the hood",
    subheading: "Right smack in the center of a business and cultural district",
    body: [
      "Poblacion was a quiet side of Makati when we arrived. Now it is full of hole-in-the-wall restaurants, coffee shops and art spaces, and it is all at your door. Join our Sunset Sessions from 6PM at the Roofdeck where one free cocktail awaits all in-house guests. Get walking and sample local and international food from many establishments around.",
    ],
    images: [
      { src: "/z/hood-alamat-scratch-1600.webp", alt: "Scratch and Alamat lit up at night on the Z Street block, Poblacion", caption: "Your neighbors on Z Street" },
      { src: "/z/habhaban-room-1600.webp", alt: "Guests talking to the crew at Hab-Haban sa Poblacion, a poster-covered room with neon lights", caption: "Hab-Haban, up on the 5th floor across the street" },
      { src: "/z/hood-nolita-alamat-1600.webp", alt: "Neon sign of Nolita Joe's pizza under the hanging plants of Alamat at night", caption: "Pizza below, Filipino pub above" },
      { src: "/z/hood-night-aerial-1600.webp", alt: "Poblacion at night from above: traffic, neon and towers around Z Hostel", caption: "Poblacion after dark" },
      { src: "/z/hood-street-bbq-1600.webp", alt: "Street barbecue skewers on the grill with cold iced tea", caption: "Street food around the corner" },
      { src: "/z/hood-old-house-1600.webp", alt: "An old wooden Poblacion house with capiz-style windows", caption: "Old Poblacion, still standing" },
    ],
    link: null,
    showBookNow: true,
  },
];

export const homeAmenities: Amenity[] = [
  { label: "Free Wifi", icon: "wifi" },
  { label: "Sanitation Kit & Toiletries", icon: "toiletries" },
  { label: "Clothing", icon: "laundry" },
  { label: "Locker", icon: "locker" },
  { label: "Front Desk", icon: "reception" },
  { label: "Luggage", icon: "luggage" },
  { label: "Hot & Cold Shower", icon: "shower" },
  { label: "Working Space", icon: "workspace" },
  { label: "Temperature Check", icon: "temperature" },
  { label: "24hr Security & CCTV", icon: "security" },
  { label: "PC at Lobby", icon: "pc" },
  { label: "Concierge", icon: "concierge" },
];

/** The Rooms page lists the same services minus Locker, Front Desk and Luggage. */
export const roomServices: Amenity[] = homeAmenities.filter(
  (a) => !["Locker", "Front Desk", "Luggage"].includes(a.label),
);

export const homeCtas = {
  manila: { title: "Don't Skip Manila", image: `${U}/2019/07/35479224_10212084324679774_5359697771806851072_n-1400x934.jpg`, button: "Click Here", url: "/events-and-activities/" },
  gettingThere: { title: "Getting There", image: "/vibes/archive/2022-509.webp", focus: "62% 9%", button: "Print PDF", url: site.directionsPdf },
  instagram: { title: "@zhostelph", image: `${U}/2018/08/hey_resize-1400x934.jpg` },
};

export const homeReviews: Review[] = [
  { stars: 5, title: "Best Hostel!", text: "One of the best hostels in Asia...", image: `${U}/2019/03/the-ruins-1000x1026.jpg`, platform: { name: "Hostelworld", logo: `${U}/2018/08/hostel-world-logo-136x30.png`, width: 136, height: 30 } },
  { stars: 4, glyphs: "★★★★☆", title: "I Love Z Hostel", text: "I love Z Hostel and the crowd. I always go with my friends.", image: `${U}/2019/03/Z-Hostel-Rooms-Q1-2019-12-1000x1504.jpg`, platform: { name: "Facebook", logo: `${U}/2018/08/Official-Facebook-Logo-92x30.png`, width: 92, height: 30 } },
  { stars: 5, title: "It Was Great!", text: "I spent my 3 days there in bed because I was sick. BUT EVEN LIKE THAT, IT WAS GREAT!", image: `${U}/2019/03/Z-Hostel-Rooms-Q1-2019-39-1000x666.jpg`, platform: { name: "TripAdvisor", logo: `${U}/2018/08/tripvisor-1-175x30.png`, width: 175, height: 30 } },
];

/* ───────────────────────────── About ───────────────────────────── */

export const about = {
  hey: "HEY!",
  video: { image: `${U}/2019/04/video-1000x667.jpg`, url: "https://www.youtube.com/watch?v=omIWP2YsxCo", embed: "https://www.youtube.com/embed/omIWP2YsxCo?autoplay=1", lines: ["Watch", "Z in", "1 Minute"] },
  basicTitle: "THE VIBE",
  heading: "About Z",
  body: [
    "It started with a Sunday. The founders of Z, a group of friends led by backpacker Rommel Marasigan, used to spend their Sunday Slowdown sessions at a beach resort called La Luz: live music, like-minded people, long conversations, and strangers becoming lifelong friends. That was the foundation of Z Hostel.",
    "In 2015 they brought it to Don Pedro Street in Poblacion. A hostel with a higher standard of bed and a social heart. A café serving Filipino food. A roof where local and international artists play, and where you will not stay a stranger for long.",
    "Good Vibes Only has been on the wall since the early days. It got us through the pandemic with the doors open, and it is still the first rule of the house.",
  ],
  rfid: {
    title: "RFID",
    subtitle: "Z Hostel Introduces the FIRST RFID payment system in a hostel in the Philippines",
    background: `${U}/2019/03/IMG_2722-1400x934.jpg`,
    blocks: [
      {
        heading: "What is RFID?",
        image: `${U}/2019/03/IMG_2722-1000x667.jpg`,
        body: "Radio frequency identification, or RFID, is a generic term for technologies that use radio waves to automatically identify people or objects. The most common type used is to store a serial number that identifies a person or object, and perhaps other information on a microchip that is attached to an antenna (the chip and the antenna together are called an RFID transponder or an RFID tag). The antenna enables the chip to transmit the identification information to a reader. The reader converts the radio waves reflected back from the RFID tag into digital information that can then be passed on to computers that can make use of it.",
      },
      {
        heading: "Why use RFID at Z?",
        image: `${U}/2019/03/IMG_0896-1000x997.jpg`,
        body: "This will facilitate cashless transactions. Transactions at the bar will be faster and there will be no need to wait for change because the exact amount will be debited. Efficiency.",
      },
    ],
  },
};

/* ───────────────────────────── Contact ───────────────────────────── */

export const gettingThere = {
  heading: "Getting there",
  pdfLabel: "Print PDF",
  body: [
    "We are located in a prime area in Makati City. We are walking distance to the famous red light district of P. Burgos Street. We are also walking distance to numerous bars, restaurants, clubs and cafes. Getting a cab is also not a problem. Powerplant Mall in Rockwell and Century Mall are just less than a kilometer away as well.",
    "From Ninoy Aquino International Airport, taking a taxi is the most convenient way to get to the hostel. Simply give the driver the following instructions:",
    "Ask the driver to take you to Kalayaan Ave. in Makati via Edsa Northbound and exiting to Rockwell. Drive through Rockwell out towards Kalayaan. Along Kalayaan Ave., you will find a Mini Stop Convenience Store on your right. That street is Don Pedro Street. Make a right there. Our hostel will be on your left, just a few meters from the corner.",
    "We recommend our guests to use the Grab or Uber app as airport taxis tend to overcharge. Rates should vary between Php 250 – 350 depending on the time of day and Manila traffic.",
  ],
};

/** As printed in the "Location" block on Contact and Gallery (note: older landline format than the header). */
export const locationBlock = {
  phones: "(632) 856 0851 or (63) 917 889 8531",
  address: "5660 Don Pedro St. Brgy. Poblacion, Makati City, Philippines, 1210",
};
