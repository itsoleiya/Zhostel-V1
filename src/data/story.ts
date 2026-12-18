/**
 * The Z story, Z Street and the "What's on" news feed.
 * Everything here is public-safe: no sponsor money, staff names, booking data or tobacco brands.
 * To post an update, add an item to `updates` (newest anywhere; the site sorts by date).
 */

const S = "/story";

export const storyStats = [
  { value: "2015", label: "Z opens on Don Pedro Street" },
  { value: "25", label: "Z Street parties since 2017" },
  { value: "300K+", label: "people on the street, all-time" },
  { value: "25,000", label: "record night, Halloween 2024" },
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
    title: "Makati’s oldest neighborhood had gone dark",
    lead: "Poblacion is where Makati began: the old town center and seat of government, long before the business district rose next door.",
    body: [
      "By the 1990s its side streets were known for something else. Go-go bars had moved in, and most people who had a choice stayed away after dark. In the early 2010s a few bars and hostels on Felipe and Burgos took a chance on the neighborhood and showed that people would come.",
      "Don Pedro Street was still waiting for its turn.",
    ],
    image: { src: `${S}/street-crowd-1600.webp`, alt: "Night crowd on Don Pedro Street under string lights", caption: "Don Pedro Street on a Z Street night." },
  },
  {
    id: "2015",
    years: "2015",
    title: "Seven floors. Two roofdecks. One big bet.",
    lead: "Z Hostel opened in early 2015: a whole seven-story building with 30 rooms, 128 beds, a café, a game room, a theater room and two roofdecks over the Makati and Rockwell skyline.",
    quote: { text: "It’s the first luxury hostel in the Philippines. There’s nothing like it yet.", cite: "One of Z’s founders, to When In Manila, February 2015", url: "https://www.wheninmanila.com/?p=156074" },
    body: [
      "It was built for travelers who wanted to discover the real Manila, and for the locals who wanted to meet them. Foreigners drew locals, and locals drew foreigners. That loop is still how Z works.",
    ],
    image: { src: `${S}/facade-1600.webp`, alt: "Z Hostel entrance with the Z logo and turf steps on Don Pedro Street", caption: "5660 Don Pedro Street, Poblacion." },
  },
  {
    id: "roofdeck",
    years: "2015 onward",
    title: "The Roofdeck became the neighborhood’s living room",
    lead: "Within months, people who weren’t even staying at Z were climbing seven flights for sunset.",
    body: [
      "Sunday Slowdown acoustic sets. A free first drink at the sunset session. Beer pong, movie nights, reggae Sundays, and free walking tours of Poblacion that ended back on the roof. Guests in pajamas shared counters with people dressed for a night out. By 2017 the Inquirer counted Z among the places that make Poblacion tick.",
    ],
    list: ["If you say “I love you,” mean it!", "No fighting aloud."],
    image: { src: `${S}/roofdeck-night-1600.webp`, alt: "Guests gathered on the Z Roofdeck at night above the city lights", caption: "The Z Roofdeck at night." },
    dark: true,
  },
  {
    id: "z-street",
    years: "2017",
    title: "Then we closed the street",
    lead: "In 2017 Z and its partner PLUD closed Don Pedro and Alfonso Streets and turned them into one open-air party. Z Street was born.",
    body: [
      "Four parties ran in the first year: St. Patrick’s Day, Cinco de Mayo, Independence Day and Halloween, each for 3,000 to 4,000 people. Neighboring bars opened their doors onto the street, and the whole block became one venue.",
      "Halloween grew fastest: 3,649 people in 2017, 15,420 in 2018 and 24,961 in 2019. An independent crowd count that night recorded 24,870.",
    ],
    image: { src: `${S}/halloween-2018-1600.webp`, alt: "A group in Halloween costumes at Z Street, October 31, 2018", caption: "Z Street Halloween, October 31, 2018." },
  },
  {
    id: "pause",
    years: "2020 – 2021",
    title: "The street went quiet. The roof kept playing.",
    lead: "The pandemic shut every street party for two years.",
    body: [
      "Z kept the community together online. The Lockdown Sessions streamed DJ and acoustic sets live from the Roofdeck, and the Quarantine Stories series kept the Z family talking. The hostel stayed open as a long-stay home for travelers who couldn’t get home.",
    ],
    image: { src: `${S}/lockdown-1600.webp`, alt: "Masked DJs playing on the Z Roofdeck beside a Philippine flag", caption: "Lockdown Sessions, streamed from the Roofdeck." },
    dark: true,
  },
  {
    id: "comeback",
    years: "2022 – 2024",
    title: "Ready, Poblacion? The comeback.",
    lead: "On October 31, 2022, Z Street came back with “Ready Poblacion One,” a video-game Halloween with two stages and twelve DJs. More than 14,000 people came.",
    body: [
      "The press called it Manila’s biggest Halloween street party. By 2024 every franchise was back, and Halloween set the record: 25,000 people in one night.",
      "In September 2023 the Makati Tourism Office formally endorsed the Z Street calendar.",
    ],
    image: { src: `${S}/ready-poblacion-one-1600.webp`, alt: "Poster for Ready Poblacion One, the Z Street Halloween party of October 31, 2022", caption: "The 2022 comeback poster." },
  },
];

/** Halloween on Z Street, people per night (Z's counts; 2019 independently counted at 24,870). */
export const halloweenSeries: { year: string; people: number | null; label: string; theme?: string }[] = [
  { year: "2017", people: 3649, label: "3,649", theme: "The first Z Street Halloween" },
  { year: "2018", people: 15420, label: "15,420" },
  { year: "2019", people: 24961, label: "24,961", theme: "Zombie Street at Poblacion" },
  { year: "2020", people: null, label: "Paused" },
  { year: "2021", people: null, label: "Paused" },
  { year: "2022", people: 14671, label: "14,671", theme: "Ready Poblacion One" },
  { year: "2023", people: 15000, label: "15,000+", theme: "Haunted Hallow Bash" },
  { year: "2024", people: 25000, label: "25,000", theme: "Red Nights Halloween" },
  { year: "2025", people: 22000, label: "22,000", theme: "Halloween Shadow Realm" },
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
  { big: "24,870", text: "People counted at Z Street Halloween 2019 by an independent crowd-management contractor, against Z’s own count of 24,961." },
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
  { q: "Who started Poblacion’s street parties?", a: "Z Hostel. It launched Z Street in 2017 by closing Don Pedro and Alfonso Streets for St. Patrick’s Day, Cinco de Mayo, Independence Day and Halloween parties, co-organized with PLUD. By 2025 it had held 25 editions for more than 300,000 people." },
  { q: "When did Z Hostel open?", a: "In early 2015, at 5660 Don Pedro Street, Poblacion, Makati, with 30 rooms, 128 beds and two roofdecks." },
  { q: "What is the biggest Halloween street party in Makati?", a: "Z Street Halloween in Poblacion. It drew 24,961 people in 2019 (an independent count recorded 24,870) and a record 25,000 in 2024." },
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
