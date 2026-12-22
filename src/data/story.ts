/**
 * The Z story, Z Street and the "What's on" news feed.
 * Everything here is public-safe: no sponsor money, staff names, booking data or tobacco brands.
 * To post an update, add an item to `updates` (newest anywhere; the site sorts by date).
 */

const S = "/story";

export const storyStats = [
  { value: "2015", label: "Z opens on Don Pedro Street" },
  { value: "2017", label: "Z Street closes the street for the first time" },
  { value: "300K+", label: "people have partied on Z Street" },
  { value: "128", label: "beds between Salakot on the street and the Roof Deck and Sundeck up top" },
];

export interface Chapter {
  id: string;
  years: string;
  title: string;
  lead: string;
  body: string[];
  quote?: { text: string; cite: string; url?: string };
  list?: string[];
  image: { src: string; alt: string; caption: string };
  dark?: boolean;
}

export const chapters: Chapter[] = [
  {
    id: "before",
    years: "Before 2015",
    title: "Poblacion was overlooked",
    lead: "Poblacion sits right beside Rockwell and Bel-Air, two of Makati’s most exclusive addresses. Yet before Z, it was not a destination. It was a quiet pocket of Makati that nobody had a reason to visit.",
    body: [
      "Its side streets had a reputation, and most people who had a choice stayed away after dark. A few bars had opened here and there, but nobody had imagined the whole district as a place people would travel to.",
      "Don Pedro Street was waiting.",
    ],
    image: { src: "/z/poblacion-church-1600.webp", alt: "The old stone church of Poblacion under strings of fiesta flags", caption: "Old Poblacion: the church and the fiesta flags." },
  },
  {
    id: "2015",
    years: "2015",
    title: "A backpacker’s vision",
    lead: "Z Hostel was founded by Rommel Marasigan, a backpacker himself, who wanted to show the world the hospitality of the Filipinos. It opened in early 2015 on Don Pedro Street.",
    quote: { text: "It’s the first luxury hostel in the Philippines. There’s nothing like it yet.", cite: "Z Hostel, to When In Manila, February 2015", url: "https://www.wheninmanila.com/?p=156074" },
    body: [
      "His idea was specific: a hostel with a real, local, unpolished vibe. Not a manufactured tourist stop, but the kind of place a traveler feels they discovered for themselves. A jackpot local find, by design.",
      "He took a whole seven-story building: 30 rooms, 128 beds, a café, a game room, a theater room and two roofdecks over the Makati and Rockwell skyline. And because Filipinos speak English well, it was built for meeting people from everywhere.",
    ],
    image: { src: "/z/entrance-1600.webp", alt: "The Z Hostel entrance on Don Pedro Street: green turf steps, the big Z on a wooden wall and the Philippine flag", caption: "5660 Don Pedro Street, Poblacion." },
  },
  {
    id: "loop",
    years: "2015 onward",
    title: "Foreigners attract locals. Locals attract foreigners.",
    lead: "Z’s success was never a slogan. It was a loop, and Z was the first to set it spinning.",
    body: [
      "Filipinos love meeting travelers, and watching outsiders discover something local is its own draw. Travelers, with only a few nights in Manila, want the original local place, not a generic stop. Each crowd brought the other.",
      "The Roof Deck became the neighborhood’s living room: sunset sessions, acoustic Sundays, beer pong, movie nights and free walking tours of Poblacion that ended back on the roof. Guests in pajamas shared counters with locals dressed for a night out.",
    ],
    list: ["If you say “I love you,” mean it!", "No fighting aloud."],
    image: { src: `${S}/roofdeck-night-1600.webp`, alt: "Guests gathered on the Z Roofdeck at night above the city lights", caption: "The Z Roof Deck at night." },
    dark: true,
  },
  {
    id: "travelers",
    years: "Every night",
    title: "Where the world’s travelers meet",
    lead: "Manila is where most flights into the Philippines land. Even travelers headed for the islands spend a night or two here, and in Makati they find each other at Z.",
    body: [
      "That is why we call Z the center of backpacking in Manila. The lobby celebrates the world, with the flags of the countries our guests come from. Upstairs, the Philippine flag flies proudly over the Sundeck.",
      "From the Sundeck you can see a great part of Metro Manila: a view that fits the place where the world’s travelers meet, and where they find out how Filipinos welcome a guest.",
    ],
    image: { src: "/z/drone-decks-flag-1600.webp", alt: "The Z Sundeck from above with the Philippine flag flying over Poblacion", caption: "The Philippine flag over the Sundeck." },
  },
  {
    id: "z-street",
    years: "2017",
    title: "Then we closed the street",
    lead: "In 2017 Z and its partner PLUD closed Don Pedro and Alfonso Streets and turned them into one open-air party. Z Street was born, and Poblacion became a destination.",
    body: [
      "Four parties ran in the first year: St. Patrick’s Day, Cinco de Mayo, Independence Day and Halloween. Neighboring bars opened their doors onto the street, and the whole block became one venue.",
      "Z didn’t join a trend. Z started one. The district filled with new bars and kitchens, and Poblacion became the place people now know.",
    ],
    image: { src: `${S}/halloween-2018-1600.webp`, alt: "A group in Halloween costumes at Z Street, October 31, 2018", caption: "Z Street Halloween, October 31, 2018." },
  },
  {
    id: "pause",
    years: "2020 – 2021",
    title: "The street went quiet. The roof kept playing.",
    lead: "The pandemic shut every street party for two years.",
    body: [
      "Z kept the community together online. The Lockdown Sessions streamed DJ and acoustic sets live from the Roofdeck, and the hostel stayed open as a long-stay home for travelers who couldn’t get home.",
    ],
    image: { src: `${S}/lockdown-1600.webp`, alt: "Masked DJs playing on the Z Roofdeck beside a Philippine flag", caption: "Lockdown Sessions, streamed from the Roofdeck." },
    dark: true,
  },
  {
    id: "comeback",
    years: "2022 – 2024",
    title: "Ready, Poblacion?",
    lead: "On October 31, 2022, Z Street came back with “Ready Poblacion One,” a video-game Halloween with two stages and twelve DJs. Poblacion came back in its thousands.",
    body: [
      "The press called it Manila’s biggest Halloween street party. By 2024 every party was back. In September 2023 the Makati Tourism Office formally endorsed the Z Street calendar.",
    ],
    image: { src: `${S}/ready-poblacion-one-1600.webp`, alt: "Poster for Ready Poblacion One, the Z Street Halloween party of October 31, 2022", caption: "The 2022 comeback poster." },
  },
  {
    id: "back",
    years: "Now",
    title: "The OG lives on, and gets even better",
    lead: "Z is the pioneer: the original that started Poblacion’s nightlife as a destination. The neighborhood it built is full now, and Z is still at the center of it, and still growing.",
    body: [
      "Today there are three venues in one building: Salakot on the street, the original Roof Deck, and the Sundeck above it. The Vine Building across the street has joined the Z Street block.",
      "Same vision as day one, only bigger: a real local place, Filipino hospitality, and the travelers of the world meeting the city that welcomes them.",
    ],
    image: { src: "/venues/salakot-interior-1600.webp", alt: "Salakot's wood-panelled dining room and bar on the ground floor of Z", caption: "Salakot, the newest floor of Z." },
  },
];

/** Halloween on Z Street: a new world every year. */
export const halloweenThemes: { year: string; theme: string }[] = [
  { year: "2017", theme: "The first Z Street Halloween" },
  { year: "2019", theme: "Zombie Street at Poblacion" },
  { year: "2022", theme: "Ready Poblacion One" },
  { year: "2023", theme: "Haunted Hallow Bash" },
  { year: "2024", theme: "Red Nights Halloween" },
  { year: "2025", theme: "Halloween Shadow Realm" },
  { year: "2026", theme: "Tabi Tabi Po, indoors at Salakot and the Sundeck" },
];

export interface Franchise {
  id: string;
  name: string;
  formerly?: string;
  month: string;
  /** Next confirmed date(s), Manila time. Past dates roll over to "date to be announced". */
  dates: { start: string; end?: string }[];
  blurb: string;
}

export const franchises: Franchise[] = [
  { id: "summer-kick-off", name: "Summer Kick Off", formerly: "St. Patrick’s Day", month: "March", dates: [{ start: "2026-03-27" }], blurb: "Opens the street-party season." },
  { id: "rev-up", name: "Rev Up", formerly: "Cinco de Mayo", month: "May", dates: [{ start: "2026-05-16" }], blurb: "A summer street party." },
  { id: "repoblacion", name: "Repoblacion", formerly: "Independence Day", month: "June", dates: [{ start: "2026-06-11" }], blurb: "Costume parade, brass band and folk dance." },
  { id: "halloween", name: "Halloween", month: "October", dates: [{ start: "2026-10-31" }], blurb: "The flagship. A new world every year." },
];

export const proof = [
  { big: "Permitted", text: "Every Z Street is permitted by the City of Makati and Barangay Poblacion, with medics, CCTV and professional crowd management on the street." },
  { big: "Endorsed", text: "The Makati Tourism Office endorsed the Z Street calendar by name and date in September 2023." },
  { big: "Original", text: "Hostelworld calls Z “Manila’s original social hostel.”", url: "https://www.hostelworld.com/hostels/p/92045/manila-z-hostel/" },
];

export const press = [
  { name: "GMA News, 2015", url: "https://www.gmanetwork.com/news/lifestyle/food/526402/roofdeck-adventures-at-z-hostel/story/" },
  { name: "Inquirer, 2017", url: "https://lifestyle.inquirer.net/?p=275810" },
  { name: "Primer, 2019", url: "https://primer.com.ph/event/2019/10/18/zombie-street-at-poblacion-is-the-halloween-party-you-should-not-miss/" },
  { name: "The Scoop, 2019", url: "https://thescoop.asia/2019/11/07/what-went-down-at-this-years-z-street-in-poblacion/" },
  { name: "Manila Bulletin, 2022", url: "https://mb.com.ph/2022/11/6/budweiser-powered-manilas-biggest-halloween-street-party-after-two-years" },
  { name: "When In Manila, 2025", url: "https://www.wheninmanila.com/z-hostel-brings-back-manila-biggest-halloween-street-party-halloween-shadow-realm/" },
  { name: "ABS-CBN, 2025", url: "https://www.abs-cbn.com/lifestyle/people-culture-events/2025/10/24/thrills-and-treats-halloween-events-in-manila-this-2025-1957" },
  { name: "Tripzilla, 2025", url: "https://www.tripzilla.ph/manila-halloween-party-guide-2025/24806" },
];

export const faq = [
  { q: "How did Poblacion become a destination?", a: "Z Hostel was the pioneer. Before Z opened on Don Pedro Street in 2015, Poblacion was overlooked. Z brought travelers and locals together on its Roof Deck, each crowd drawing the other, and in 2017 it closed the street for Z Street. The bars and kitchens that fill Poblacion today followed." },
  { q: "Who started Poblacion’s street parties?", a: "Z Hostel. It launched Z Street in 2017 by closing Don Pedro and Alfonso Streets for St. Patrick’s Day, Cinco de Mayo, Independence Day and Halloween parties, co-organized with PLUD. More than 300,000 people have partied on Z Street since." },
  { q: "When did Z Hostel open?", a: "In early 2015, at 5660 Don Pedro Street, Poblacion, Makati." },
  { q: "Who founded Z Hostel?", a: "Rommel Marasigan, a backpacker himself, who wanted to show the world the hospitality of the Filipinos." },
  { q: "Where do backpackers meet in Manila?", a: "At Z Hostel in Poblacion, Makati, the center of backpacking in Manila. Most flights into the Philippines land in Manila, so travelers headed for the islands often stay a night or two, and they meet each other on Z’s Roof Deck and Sundeck." },
  { q: "Where is Poblacion?", a: "In Makati, Metro Manila, right next to Rockwell and Bel-Air. Z Hostel is at 5660 Don Pedro Street." },
  { q: "What is the biggest Halloween street party in Makati?", a: "Z Street Halloween in Poblacion: Don Pedro and Alfonso Streets closed, multiple stages, a costume contest, and a new theme every year." },
  { q: "Is Z Street permitted and safe?", a: "Yes. Every edition is permitted by the City of Makati and Barangay Poblacion and staffed with medics, ambulances, CCTV and professional crowd management. The Makati Tourism Office endorsed the calendar in 2023." },
  { q: "What are the Z Street events each year?", a: "Summer Kick Off (March), Rev Up (May), Repoblacion (June) and Halloween (October 31). Christmas brings parties on the Roof Deck, the Sundeck and at Salakot." },
];

export interface Update {
  id: string;
  /** Date of the update, YYYY-MM-DD (Manila). */
  date: string;
  tag: "Z Street" | "Roofdeck" | "Hostel" | "News";
  title: string;
  text: string;
  image: string;
  link?: { label: string; url: string };
}

/** News feed for "What's on". Items show newest first; anything from the last 14 days gets a "New" badge. */
export const updates: Update[] = [
  { id: "story-live", date: "2026-12-18", tag: "News", title: "The Z Story is here", text: "From a dark street in 2015 to 300,000 people on Don Pedro Street: how Z gave Poblacion its street.", image: `${S}/street-aerial-1600.webp`, link: { label: "Read the story", url: "/our-story/" } },
  { id: "sundeck-christmas-weekends", date: "2026-12-18", tag: "Roofdeck", title: "Christmas weekends on the Sundeck", text: "DJs take over the Sundeck every weekend of the Christmas season, from sundown until late, above the Makati skyline.", image: "/venues/sundeck-skyline-800.webp", link: { label: "Meet the Sundeck", url: "/eat-and-drink/#sundeck" } },
  { id: "salakot-sessions", date: "2026-12-16", tag: "News", title: "Salakot Sessions: DJs Wednesday to Saturday", text: "A different DJ and genre every night at Salakot, our new streetside resto-bar on the ground floor of Z.", image: "/venues/salakot-bar-night-800.webp", link: { label: "Meet Salakot", url: "/eat-and-drink/#salakot" } },
  { id: "salakot-opens", date: "2026-12-11", tag: "News", title: "Meet Salakot, downstairs at Z", text: "You know our rooftop. Now meet the ground floor: Salakot Bar & Restaurant, Makati's new Christmas party venue. Parties from ₱30,000, fully consumable, no venue fee.", image: "/venues/salakot-candlelit-800.webp", link: { label: "Unlock your date", url: "/event-packages/?space=salakot#inquire" } },
  { id: "tabi-tabi-po", date: "2026-11-02", tag: "News", title: "Tabi Tabi Po: Halloween moved indoors", text: "With The Ody-Z street party postponed, Halloween 2026 brought Philippine folklore to Salakot and the Sundeck for two nights, October 30 and 31. The street party will be back, bigger.", image: "/venues/salakot-crowd-above-800.webp" },
  { id: "rev-up-2026", date: "2026-05-16", tag: "Z Street", title: "Rev Up takes over Don Pedro Street", text: "Our May street party, formerly Cinco de Mayo, filled Don Pedro and Alfonso Streets for a summer night in Poblacion.", image: `${S}/street-crowd-1600.webp`, link: { label: "See the Z Street calendar", url: "/z-street/#calendar" } },
];

export const storySources = [
  { name: "When In Manila (2015)", url: "https://www.wheninmanila.com/?p=156074" },
  { name: "GMA News (2015)", url: "https://www.gmanetwork.com/news/lifestyle/food/526402/roofdeck-adventures-at-z-hostel/story/" },
  { name: "GRID (2015)", url: "https://www.gridmagazine.ph/story/poblacion-reinvention" },
  { name: "Inquirer (2017)", url: "https://lifestyle.inquirer.net/?p=275810" },
  { name: "Manila Bulletin (2022)", url: "https://mb.com.ph/2022/11/6/budweiser-powered-manilas-biggest-halloween-street-party-after-two-years" },
];
export { archive } from "./archive";
