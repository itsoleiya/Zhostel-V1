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
  /** More photos from the same moment, shown as a strip under the chapter. */
  photos?: { src: string; alt: string; caption: string }[];
  dark?: boolean;
}

const v = (key: string, alt: string, caption: string) => ({ src: `/vibes/${key}-1600.webp`, alt, caption });

export const chapters: Chapter[] = [
  {
    id: "before",
    years: "Before 2015",
    title: "The vibe came first",
    lead: "Before there was a hostel, there was a Sunday.",
    body: [
      "Rommel Marasigan, a backpacker himself, and a group of friends had a habit called Sunday Slowdown at a beach resort named La Luz. Live music, long conversations, and strangers who left as lifelong friends. Z was built from that feeling.",
      "They brought it to Poblacion. It sits right beside Rockwell and Bel-Air, two of Makati’s most exclusive addresses, but back then it was overlooked: a quiet pocket of the city that nobody had a reason to visit.",
      "Within weeks of opening, Sunday Slowdown was running again. This time it had a roof, a grill and a skyline.",
    ],
    image: v("slowdown-2015", "Guests and musicians gathered under the glowing Z at an early Sunday Slowdown on the Roof Deck", "Sunday Slowdown on the Roof Deck, February 2015."),
    photos: [
      v("skyline-2014", "A pink sunset over the Makati skyline", "The view, October 2014"),
      v("slowdown-guitar-2015", "A guitarist playing beside a wooden Z at night", "Sunday Slowdown, 2015"),
      v("slowdown-duo-2015", "A singer and guitarist performing on the Z Roof Deck", "Sunday Slowdown, January 2015"),
    ],
  },
  {
    id: "2015",
    years: "2015",
    title: "We opened with a party",
    lead: "Z’s first big night was a New Year’s Eve White Party, as 2014 turned into 2015. Everyone in white, a DJ in the window, and fireworks over Rockwell.",
    quote: { text: "It’s the first luxury hostel in the Philippines. There’s nothing like it yet.", cite: "Z Hostel, to When In Manila, February 2015", url: "https://www.wheninmanila.com/?p=156074" },
    body: [
      "Rommel wanted to show the world the hospitality of the Filipinos, in a place with a real, local, unpolished feel. Not a manufactured tourist stop, but the kind of place a traveler feels they discovered for themselves.",
      "So Z took a whole building on Don Pedro Street: rooms, a café, a game room, a theater room and a roof over the Makati skyline. In the lobby, five clocks told the time around the world.",
    ],
    image: v("white-party-2015", "Guests cheering on the Roof Deck as fireworks light up Makati at the first White Party", "The first White Party, New Year’s Eve, 2014 into 2015."),
    photos: [
      v("dj-2015", "A DJ in white with both arms up in the Roof Deck booth", "The booth, first White Party"),
      v("lobby-2015", "The original Z lobby with five world clocks above the front desk", "The lobby in 2015"),
      v("roofdeck-2015", "The original Roof Deck by day with stools facing the skyline", "The Roof Deck in 2015"),
    ],
  },
  {
    id: "good-vibes-only",
    years: "New Year 2017",
    title: "Three words go up on the wall",
    lead: "By our second anniversary there was a sign beside the house rules. Good Vibes Only.",
    body: [
      "It hung there next to the rules because it was one. It covered everything the others couldn’t: how you treat the person next to you, whoever they are and wherever they came from.",
      "The other rules had the same sense of humor.",
    ],
    list: ["If you say “I love you,” mean it!", "No fighting aloud."],
    image: v("good-vibes-only-sign", "The Good Vibes Only sign on the wall at Z beside the house rules", "The sign, photographed at the New Year 2017 party."),
    dark: true,
  },
  {
    id: "loop",
    years: "2015 onward",
    title: "Foreigners attract locals. Locals attract foreigners.",
    lead: "Good vibes turned out to be a loop, and Z was the first to set it spinning.",
    body: [
      "Filipinos love meeting travelers, and watching someone discover your own city is a joy of its own. Travelers, with only a few nights in Manila, want the original local place. Each crowd brought the other.",
      "The Roof Deck became the neighborhood’s living room. Reggae and acoustic Sundays, DJs midweek, beer pong, travel meet-ups. Guests in pajamas shared the bar with locals dressed for a night out.",
    ],
    image: v("roofdeck-friends-2017", "A group of travelers and locals laughing and reaching for the camera on the Roof Deck", "A Wednesday on the Roof Deck, February 2017."),
    photos: [
      v("roofdeck-crowd-2017", "A full Roof Deck crowd looking up at the camera", "Roofdeck & Beers, 2017"),
      v("lost-bandidos-2017", "A singer with a red guitar under the wooden Z", "Lost Bandidos at Sunday Slowdown, 2017"),
      v("fete-2018", "A performer in red with arms wide in front of a Roof Deck crowd", "Fête de la Musique, 2018"),
    ],
  },
  {
    id: "road",
    years: "2015 – 2019",
    title: "We took it on the road",
    lead: "Good vibes don’t need a building. So the Z flag traveled.",
    body: [
      "It stood on the sand at the Malasimbo festival, where the crew danced under lit-up palms with “Sleep with us” on their backs. Guests rode bamboo bikes through Intramuros. The crew ate its way across Binondo and got out to the farms beyond the city.",
      "Most travelers only pass through Manila on the way to the islands. We wanted them to stay a day longer and see why we love it.",
    ],
    image: v("bambike-2015", "Five guests on bamboo bicycles in a stone courtyard in Intramuros", "Bamboo bikes in Intramuros, 2015."),
    photos: [
      v("malasimbo-beach-2015", "The Z group on the beach at sunset with the Z flag", "Malasimbo, 2015"),
      v("binondo-2016", "Three Z crew members outside a lumpia house in Binondo", "Binondo food crawl, 2016"),
      v("malasimbo-2017", "Two of the Z crew at a silent disco, one shirt reading Sleep With Us", "Malasimbo, 2017"),
    ],
  },
  {
    id: "z-street",
    years: "2017",
    title: "Then we closed the street",
    lead: "The roof got full. In 2017 Z and its partner PLUD closed Don Pedro and Alfonso Streets and turned them into one open-air party. Z Street was born, and Poblacion became a destination.",
    body: [
      "Four parties ran in the first year: St. Patrick’s Day, Cinco de Mayo, Independence Day and a Game of Thrones Halloween. Neighboring bars opened their doors onto the street, and the whole block became one venue.",
      "Z didn’t join a trend. Z started one. The district filled with new bars and kitchens, and Poblacion became the place people now know.",
    ],
    image: v("cinco-crowd-2017", "A packed street under bunting at the first Cinco de Mayo on Z Street", "The first Cinco de Mayo on Z Street, May 2017."),
    photos: [
      v("z-street-2017", "Don Pedro Street strung with bunting, the big wooden Z glowing on the right", "Don Pedro Street, May 2017"),
      v("thrones-2017", "A singer in a long blonde wig playing guitar at the Game of Thrones Halloween", "Halloween 2017"),
      v("st-patricks-2018", "A street full of people under string lights by the Don Pedro street sign", "St. Patrick’s Day, 2018"),
    ],
  },
  {
    id: "travelers",
    years: "2018 – 2019",
    title: "The whole world on one street",
    lead: "When France won the World Cup in 2018, French flags flew over a crowd in Poblacion and every arm in the place was in the air.",
    body: [
      "Mariachis played Cinco de Mayo on Don Pedro Street. Fête de la Musique filled the roof. The Fourth of July had bunting and a barbecue, and Latin nights had a crowd of their own. Every one brought its own party, and everybody else joined in.",
      "Manila is where most flights into the Philippines land, so this is where the world’s travelers find each other. That’s why we call Z the center of backpacking in Manila. Good vibes was the one language everybody spoke.",
    ],
    image: v("world-cup-2018", "Football fans with French flags celebrating the 2018 World Cup final in Poblacion", "World Cup final at The Ruins, Poblacion, July 2018."),
    photos: [
      v("cinco-2018", "Three friends in sombreros laughing on Z Street", "Cinco de Mayo, 2018"),
      v("jarana-2019", "A group of friends smiling at a Latin night in Poblacion", "Jarana, 2019"),
      v("fourth-july-2019", "A crowd on the Roof Deck under red, white and blue bunting", "4th of July, 2019"),
    ],
  },
  {
    id: "repoblacion",
    years: "Every June",
    title: "And the Philippines at the heart of it",
    lead: "Around Independence Day, the street belongs to the Filipinos. We call it Repoblacion.",
    body: [
      "Dancers in ternos, brass bands, the flag carried through the crowd. Then the bamboo poles come out for tinikling, and guests in sneakers try to keep up.",
      "This is the point of Z. The world comes to Poblacion, and it goes home knowing how Filipinos welcome a guest.",
    ],
    image: v("repoblacion-friends-2025", "Friends with a Philippine flag and a red fan at Repoblacion", "Repoblacion, June 2025."),
    photos: [
      v("repoblacion-dancers-2018", "Two dancers in ternos in front of a painted Philippine flag", "Repoblacion, 2018"),
      v("tinikling-2019", "Guests in sneakers dancing tinikling between bamboo poles", "Tinikling, 2019"),
      v("brass-band-2025", "A marching band in red uniforms lined up on the street", "The brass band, 2025"),
    ],
  },
  {
    id: "pause",
    years: "2020 – 2021",
    title: "The street went quiet. The roof kept playing.",
    lead: "The fireworks of New Year 2020 were the last big night for a long time.",
    body: [
      "The pandemic shut every street party for two years. Z kept the community together online: the Lockdown Sessions streamed DJ and acoustic sets live from the Roof Deck, and the hostel stayed open for travelers who couldn’t get home.",
      "Good vibes had to travel through a screen for a while. It made us sure of one thing. Nothing replaces the person on the next stool.",
    ],
    image: { src: `${S}/lockdown-1600.webp`, alt: "Masked DJs playing on the Z Roofdeck beside a Philippine flag", caption: "Lockdown Sessions, streamed from the Roof Deck." },
    dark: true,
  },
  {
    id: "comeback",
    years: "2022 – 2024",
    title: "The vibe came back first",
    lead: "In March 2022 people were back on the roof, some still in masks, under the same skyline. By October the street was full.",
    body: [
      "Halloween 2022 was “Ready Poblacion One,” a video-game street party with two stages and twelve DJs. The press called it Manila’s biggest Halloween street party.",
      "By 2024 every party was back, and in September 2023 the Makati Tourism Office formally endorsed the Z Street calendar.",
    ],
    image: v("return-2022", "Guests back on the Z rooftop at night under the Makati skyline", "Back on the roof, St. Patrick’s Day, 2022."),
    photos: [
      v("ready-2022", "A stage and crowd on the street seen from above at Ready Poblacion One", "Ready Poblacion One, 2022"),
      v("st-patricks-2024", "A street packed wall to wall under bunting", "St. Patrick’s Day, 2024"),
      v("mariachi-2024", "A violinist in a mariachi sombrero", "Cinco de Mayo, 2024"),
    ],
  },
  {
    id: "back",
    years: "Now",
    title: "Ten years on, still good vibes only",
    lead: "Z turned ten in January 2025. The neighborhood it helped wake up is full now, and Z is still at the center of it.",
    body: [
      "There are three venues in one building today: Salakot on the street, the original Roof Deck, and the Sundeck above it, where the flags of the world hang over the bar and the Philippine flag flies over everything.",
      "Same street, same three words. The OG lives on, and gets even better.",
    ],
    image: v("sundeck-dusk-2026", "The nipa-roofed Sundeck bar at dusk with the Makati towers behind", "The Sundeck, October 2026."),
    photos: [
      v("tenth-2025", "Gold letters reading 10th Year at the Z entrance", "Z turns ten, January 2025"),
      v("sundeck-flags-2026", "Bartenders under a nipa roof hung with flags of the world", "Flags over the Sundeck bar, 2026"),
      v("salakot-2026", "A costumed group posing together inside Salakot", "Salakot, Halloween 2026"),
    ],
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
  { big: "Original", text: "Z’s Hostelworld listing describes it as a “pioneering social hostel.”", url: "https://www.hostelworld.com/hostels/p/92045/manila-z-hostel/" },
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
  { q: "What does Good Vibes Only mean at Z Hostel?", a: "It is Z’s oldest house rule. Treat people well, talk to strangers, and leave the ego and the judgment outside. The sign was on Z’s wall by New Year 2017. It comes from the founders’ Sunday Slowdown sessions at the beach, where strangers became lifelong friends." },
  { q: "How did Poblacion become a destination?", a: "Z Hostel was the pioneer. Before Z opened on Don Pedro Street in 2015, Poblacion was overlooked. Z brought travelers and locals together on its Roof Deck, each crowd drawing the other, and in 2017 it closed the street for Z Street. The bars and kitchens that fill Poblacion today followed." },
  { q: "Who started Poblacion’s street parties?", a: "Z Hostel. It launched Z Street in 2017 by closing Don Pedro and Alfonso Streets for St. Patrick’s Day, Cinco de Mayo, Independence Day and Halloween parties, co-organized with PLUD. More than 300,000 people have partied on Z Street since." },
  { q: "When did Z Hostel open?", a: "In early 2015, at 5660 Don Pedro Street, Poblacion, Makati." },
  { q: "Who founded Z Hostel?", a: "Rommel Marasigan, a backpacker himself, with a group of friends. He wanted to show the world the hospitality of the Filipinos." },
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
  { id: "story-live", date: "2026-12-18", tag: "News", title: "The Z Story, told in our own photos", text: "Eleven years of roof nights, street parties and strangers who became friends, and the three words that hold it together.", image: `${S}/street-aerial-1600.webp`, link: { label: "Read the story", url: "/our-story/" } },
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
