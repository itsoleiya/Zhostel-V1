/**
 * Event Packages page content, from "Z - Event packages 2026.pdf" (Nov 2026).
 * Year-round packages (no longer Christmas-only). Edit prices and menus here.
 */
const IMG = "/events/packages";

export const packagesIntro = {
  title: "Your next event starts at Z!",
  lede: "Good vibes, great company, and unforgettable moments. Enjoy our event spaces in Poblacion, Makati with fully consumable rates.",
  badge: "No venue fee!",
  badgeNote: "Enjoy our event spaces with fully consumable rates",
  phone: "+63 917 316 9362",
  /** Both numbers guests can call (guide + poster). */
  phones: ["0917 316 9362", "0945 597 7596"],
  email: "reservations@zhostel.com",
};

export const eventTypes = [
  { id: "barkada", title: "Barkada Gatherings", text: "Gather your crew for great food, refreshing drinks, and memorable moments in a space perfect for bonding and celebrations." },
  { id: "birthday", title: "Birthday Celebrations", text: "Celebrate your special day with your favorite people, great food, refreshing drinks, and unforgettable moments." },
  { id: "corporate", title: "Corporate Gatherings", text: "Take your corporate gatherings beyond the office with a relaxed setting, great food, and refreshing drinks, ideal for team socials, company celebrations, and networking events." },
  { id: "private", title: "Private Events", text: "Enjoy an exclusive space for your special gatherings, from intimate get-togethers to lively celebrations, with great food, drinks, and memorable moments." },
  { id: "special", title: "Special Celebrations", text: "Celebrate life's special moments, from anniversaries and graduations to milestones worth remembering, in a space made for good company and lasting memories." },
];

export const inclusions = [
  "Fully consumable food and beverage package",
  "Exclusive use of the venue for 4 hours",
  "Complimentary use of the venue's basic sound system",
  "Access to existing tables, chairs, and lounge seating",
  "Standard venue lighting and ambiance",
  "Dedicated space for private gatherings and celebrations",
  "Basic venue setup and arrangement",
  "On-site staff assistance throughout the event",
  "Complimentary parking slots, depending on package",
  "Room accommodations, depending on package",
];

export const exclusions = [
  "Private DJ or Live Band",
  "Event Host / Emcee",
  "Event Styling and Themed Decorations",
  "Additional Sound and Lighting Equipment",
  "Photo and Video Coverage",
  "Customized Signages and Tarpaulins",
  "Additional Tables, Chairs, and Furniture",
  "Extended Venue Hours",
  "Other Additional Services upon Request",
];

export const priceDisclaimer = "Please note that package prices are starting rates and may vary depending on the final quotation, event requirements, and agreed arrangements.";

export const ADDITIONAL_GUEST_RATE = 1500;

/** Downpayment to reserve a slot: share of the estimated total. Non-refundable. */
export const DOWNPAYMENT_RATE = 0.1;
export const downpaymentNote = "A non-refundable 10% downpayment is required to reserve your slot. Our reservations team will send the payment details once your date and package are confirmed.";

export type Space = {
  id: string;
  name: string;
  option?: string;
  capacityLabel: string;
  /** Guests covered by the base rate (upper capacity). null = custom. */
  capacity: number | null;
  /** Minimum spend. null = personalized quote (custom). */
  rate: number | null;
  rooms: number | null;
  parking: number | null;
  /** Shown instead of the rate/facts for the custom option. */
  quoteNote?: string;
  /** Small badge on the card, e.g. "New". */
  tag?: string;
  /** One line under the name, e.g. "Streetside resto-bar, ground floor of Z." */
  tagline?: string;
  idealFor?: string;
  image: string;
};

export const spaces: Space[] = [
  { id: "salakot", name: "Salakot Bar & Restaurant", tag: "New", tagline: "Streetside resto-bar, ground floor of Z.", capacityLabel: "30–60 pax", capacity: 60, rate: 30000, rooms: 1, parking: 1, image: `${IMG}/salakot-card.webp` },
  { id: "sundeck", name: "Sundeck", capacityLabel: "50 pax", capacity: 50, rate: 40000, rooms: 2, parking: 2, image: `${IMG}/sundeck.webp` },
  { id: "roofdeck", name: "Roofdeck", option: "Option 1: Roofdeck A or B", capacityLabel: "40 pax", capacity: 40, rate: 30000, rooms: 2, parking: 2, image: `${IMG}/roofdeck.webp` },
  { id: "roofdeck-both", name: "Roofdeck", option: "Option 2: Both Roofdecks", capacityLabel: "80 pax", capacity: 80, rate: 70000, rooms: 2, parking: 2, image: `${IMG}/roofdeck-both-v2.webp` },
  { id: "theater", name: "Theater", capacityLabel: "15 pax", capacity: 15, rate: 10000, rooms: 1, parking: 1, idealFor: "Movie / Screening Nights and KTV", image: `${IMG}/theater.webp` },
  { id: "custom", name: "Custom", capacityLabel: "Flexible", capacity: null, rate: null, rooms: null, parking: null, idealFor: "Special setups",
    quoteNote: "Tell us your plan and our team will put together a package with a personalized quote.", image: `${IMG}/custom-v2.webp` },
];

export type MenuSet = { id: string; name: string; price: number | null; sections: { heading: string; items: string[] }[]; note?: string };

export const MENU_MIN_PAX = 15;
export const menuNote = "All menu sets include beverages, with a choice of Iced Tea or Sago't Gulaman. Minimum of 15 pax required to avail.";

export const menuSets: MenuSet[] = [
  { id: "marilag", name: "Marilag", price: 1800, sections: [
    { heading: "Appetizers", items: ["Creamy Corn Soup", "Choice of Gising-Gising or Steamed Seasonal Vegetables"] },
    { heading: "Main Courses", items: ["Choice of Pork or Chicken Sisig", "Sweet and Sour Breaded Fish Fillet", "Korean-Style Beef", "Steamed Rice"] },
    { heading: "Pasta Selection", items: ["Choice of Crispy Noodles or Classic Carbonara"] },
    { heading: "Dessert Selection", items: ["Maja Blanca Shots", "Tiramisu Shots"] },
    { heading: "Additional Food Stations", items: ["Fresh Salad Station", "Curated Grazing Table"] },
  ] },
  { id: "hiraya", name: "Hiraya", price: 2500, sections: [
    { heading: "Appetizers", items: ["Traditional Molo Soup", "Chopsuey with Fresh Vegetables"] },
    { heading: "Main Courses", items: ["Choice of Pork or Chicken Sisig", "Grilled Pork Barbecue", "Filipino-Style Beef Caldereta", "Ceviche Shots", "Steamed Rice"] },
    { heading: "Pizza", items: ["Classic Margherita Pizza"] },
    { heading: "Dessert Selection", items: ["Panna Cotta Shots", "Buko Pandan Shots"] },
    { heading: "Additional Food Stations", items: ["Fresh Salad Station", "Curated Grazing Table", "Roast Beef Carving Station"] },
  ] },
  { id: "sinag", name: "Sinag", price: 3000, sections: [
    { heading: "Appetizers", items: ["Creamy Mushroom Soup", "Pinakbet"] },
    { heading: "Main Courses", items: ["Crispy Bagnet Kare-Kare", "Japanese-Style Yakitori", "Beef and Mushroom", "Sweet and Sour Cod"] },
    { heading: "Seafood Selection", items: ["Garlic Butter Shrimp"] },
    { heading: "Pasta Selection", items: ["Choice of Classic Carbonara or Aglio Olio"] },
    { heading: "Dessert Selection", items: ["Assorted Mini Cakes", "Maja Blanca Shots", "Panna Cotta Shots"] },
    { heading: "Additional Food Stations", items: ["Fresh Salad Station", "Curated Grazing Table", "Roast Beef Carving Station"] },
  ] },
  { id: "custom", name: "Custom", price: null, sections: [
    { heading: "Build your own", items: ["Appetizers", "Main Courses", "Seafood Selection", "Pasta Selection", "Dessert Selection", "Additional Food Stations", "Beverages"] },
  ], note: "Feel free to select your preferred dishes, from appetizers and main courses to desserts and drinks. Our chef will curate a customized menu set and provide a personalized quotation based on your selections." },
];

export const startTimes = ["11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "Not sure yet"];

export const peso = (n: number) => "₱" + n.toLocaleString("en-PH");


/* ---------- Banner (switches by itself: Christmas in December, year-round otherwise) ---------- */
export const isChristmasSeason = (now = new Date()) => new Date(now.getTime() + 8 * 3600e3).getUTCMonth() === 11; // Manila time
export const banners = {
  christmas: { title: "Christmas party venue:", accent: "unlocked." },
  yearRound: { title: "Party venue:", accent: "unlocked." },
};
/** December banner copy, from the creative team's "README for IT" (Salakot Web Assets). */
export const xmasBanner = {
  h1: "New Christmas party venue.",
  subhead: "Now taking bookings.",
  eyebrow: "Meet Salakot.",
  line: "The new streetside resto-bar, downstairs at Z Hostel.",
  offer: (from: number) => `Parties from ${peso(from)}, fully consumable`,
  details: "30–60 guests. 4 hours. No venue fee.",
  button: "Book your date",
  alt: "Painting of Z Hostel in Poblacion on Christmas night: a giant lit parol behind the roof deck, carollers and friends on the street, and Salakot glowing on the ground floor",
  cardImage: "/events/packages/salakot-card-xmas-art.webp",
  cardAlt: "Painting of friends toasting at Salakot, the streetside resto-bar on the ground floor of Z Hostel, decorated for Christmas",
};

export const bannerText = (from: number) =>
  `Welcome to Salakot, the new streetside resto-bar downstairs at Z Hostel. Parties from ${peso(from)}, fully consumable. No venue fee.`;

/* ---------- 4-step inquiry form (from the Salakot Quick Guide) ---------- */
export const formEventTypes = [
  { id: "christmas", label: "Christmas party", icon: "🎄", seasonal: true },
  { id: "barkada", label: "Barkada night", icon: "🍻" },
  { id: "birthday", label: "Birthday", icon: "🎂" },
  { id: "office", label: "Office party", icon: "💼" },
  { id: "private", label: "Private event", icon: "🔑" },
  { id: "special", label: "Special occasion", icon: "🥂" },
];

/** Spaces in the form, in the guide's order. "custom" = Help me choose. */
export const formSpaces = [
  { id: "salakot", label: "Salakot", line: "Streetside resto-bar, 30-60 guests", tag: "New" },
  { id: "roofdeck", label: "Roofdeck A or B", line: "Up to 40 guests" },
  { id: "roofdeck-both", label: "Both Roofdecks", line: "Up to 80 guests" },
  { id: "sundeck", label: "Sundeck", line: "Up to 50 guests" },
  { id: "theater", label: "Theater", line: "Movies and KTV, up to 15 guests" },
  { id: "custom", label: "Help me choose", line: "We'll suggest the best fit" },
];

export const formFood = [
  { id: "", label: "Order from the menu", line: "Fully consumable" },
  { id: "marilag", label: "Marilag set", line: "₱1,800 per person" },
  { id: "hiraya", label: "Hiraya set", line: "₱2,500 per person" },
  { id: "sinag", label: "Sinag set", line: "₱3,000 per person" },
  { id: "custom", label: "Custom menu", line: "We'll quote it for you" },
];
