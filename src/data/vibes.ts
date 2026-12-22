/** "Good Vibes Only": what the line means, and the photos that prove it. Photos are from Z's own albums (public/vibes). */
const V = "/vibes";
export interface Shot { src: string; alt: string; caption: string }
const s = (key: string, alt: string, caption: string): Shot => ({ src: `${V}/${key}-1600.webp`, alt, caption });

export const vibeIntro = {
  title: "Three words on our wall",
  lead: "By our second anniversary the sign was already up, right beside the house rules. It belonged there, because it was one.",
  body: [
    "Z grew out of a Sunday: friends, live music, a beach, and strangers who went home as friends. We built a hostel around that feeling and put it on a street in Poblacion.",
    "More than ten years later, the words haven’t changed. They just matter more.",
  ],
  image: s("good-vibes-only-sign", "A sign reading Good Vibes Only on the wall at Z, next to the house rules", "The sign on Z’s wall, New Year 2017."),
};

export const vibeWords = [
  { word: "Good", text: "Good is how you treat people. A cold drink, a straight answer, someone who remembers your name. Looking after a guest isn’t a service in the Philippines. It’s how we were raised.", photos: [107, 610, 146, 502, 87, 249, 426] },
  { word: "Vibes", text: "Vibes are what happens between strangers. A guitar on the roof. A World Cup final. A street full of costumes. You can’t book it or fake it. You just have to show up.", photos: [169, 601, 37, 158, 312, 271, 243] },
  { word: "Only", text: "Only is the rule. Leave the ego, the fights and the judgment outside. Local or traveler, first night or fiftieth, everybody gets the same welcome.", photos: [504, 609, 422, 286, 366, 207, 291] },
];

export const vibeNow = {
  title: "Good vibes lang.",
  lead: "That’s how we say it in Manila. In Lisbon, Seoul or São Paulo, they already know what you mean.",
  body: [
    "No other three words travel so well. You can land in a city where you don’t speak the language, say “good vibes,” and someone will pull up a chair.",
    "We need that more now than when the sign went up. The world got louder. There’s always something to argue about and always a reason to stay in with a screen. Good vibes only doesn’t mean pretending everything is fine. It means that for one night you put the phone face down and say hello to the person on the next stool.",
    "They came from somewhere else too. That’s the whole idea of Z.",
  ],
  photos: [414, 601, 508, 614, 249, 505, 395, 167, 282, 421],
};

/** One photo a year, for the Home timeline. */
export const vibeYears: (Shot & { year: string })[] = [
  { year: "2015", ...s("dj-2015", "A DJ in white with both arms up in the Roof Deck booth", "The first White Party") },
  { year: "2016", ...s("binondo-2016", "Three Z crew members in Z shirts outside a lumpia house in Binondo", "Binondo food crawl") },
  { year: "2017", ...s("cinco-2017", "Three friends dancing under bunting at the first Cinco de Mayo on Z Street", "The first Cinco de Mayo") },
  { year: "2018", ...s("world-cup-fan-2018", "A football fan holding a French flag in Poblacion", "World Cup final") },
  { year: "2019", ...s("tinikling-2019", "Guests in sneakers dancing tinikling between bamboo poles", "Tinikling at Repoblacion") },
  { year: "2020", ...{ src: "/story/lockdown-1600.webp", alt: "Masked DJs playing on the Z Roof Deck beside a Philippine flag", caption: "Lockdown Sessions" } },
  { year: "2022", ...s("return-2022", "Guests back on the Z rooftop under a full moon and the Makati skyline", "Back on the roof") },
  { year: "2024", ...s("mariachi-2024", "A violinist in a mariachi sombrero on Z Street", "Cinco de Mayo") },
  { year: "2025", ...s("repoblacion-friends-2025", "Friends with Philippine flags and a fan at Repoblacion", "Repoblacion") },
  { year: "2026", ...s("sundeck-selfie-2026", "Guests taking a selfie at the Sundeck bar at night", "Tabi Tabi Po on the Sundeck") },
];
