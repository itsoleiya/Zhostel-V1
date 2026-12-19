/**
 * The Z news archive, 2015 to 2025: one post per real moment, dated to when it happened
 * and written the way Z would have posted it at the time.
 *
 * Every post is built from a dated source: Z's own old blog (src/data/posts.json, whose
 * photo file names and upload stamps carry the real event dates), press coverage, Z's
 * Google Drive or the Z marketing chat. The source of each post is noted beside it.
 * Public-safe: no sponsor or tobacco brands, no staff names, no booking or money data.
 */

export interface ArchivePost {
  id: string;
  /** YYYY-MM-DD, Manila. */
  date: string;
  tag: "Z Street" | "Roofdeck" | "Hostel" | "News";
  title: string;
  /** One or more short paragraphs, written as of the post date. */
  body: string[];
  image?: { src: string; alt: string };
}

const W = "/wp-content/uploads";

export const archive: ArchivePost[] = [
  // Source: When In Manila, Feb 2015; GMA News, 2015.
  {
    id: "z-is-open-2015",
    date: "2015-02-16",
    tag: "Hostel",
    title: "Z Hostel is open on Don Pedro Street",
    body: [
      "Z Hostel is now open at 5660 Don Pedro Street, Poblacion, Makati: a whole seven-story building with 30 rooms, a café, a game room, a theater room and two roofdecks over the Makati and Rockwell skyline.",
      "We built Z for travelers who want to find the real Manila, and for the locals who want to meet them. Come up to the roof. The view is on us.",
    ],
    image: { src: "/story/facade-800.webp", alt: "The front of Z Hostel on Don Pedro Street" },
  },
  // Source: old blog "NYE2016 White Party Countdown" and its poster "Z turns 1".
  {
    id: "nye-2016-white-party",
    date: "2015-12-20",
    tag: "Roofdeck",
    title: "Z turns 1: the NYE White Party",
    body: [
      "Celebrate the New Year at Z, and our first anniversary with it. It has been an awesome first year with guests from all over the world, and this is our way of saying thank you.",
      "The NYE White Party runs on the Roof Deck from 9PM to 2AM on December 31, with free-flowing drinks while supplies last and the whole 360-degree view of the city for the fireworks. Wear white.",
    ],
    image: { src: `${W}/2019/06/IMG_73128721050295.jpeg`, alt: "Poster for the 2016 NYE White Party: Z turns 1, December 31, Z Roof Deck" },
  },
  // Source: old blog "Summersault: Trance 'Til Dawn at Z" (third Dimension night).
  {
    id: "summersault-2016",
    date: "2016-05-26",
    tag: "Roofdeck",
    title: "Summersault: trance until dawn on the Roof Deck",
    body: [
      "What a Saturday. A hot night, the Makati skyline, ice-cold beers and the best trance DJs in town for Summersault, the third Dimension night by Trance ’til Dawn on the Z Roof Deck.",
      "Boys Can Trance opened, German DJ Alex Neumann closed, and nobody sat down in between. Dimension is now a regular night at Z: every third Saturday, every two months.",
    ],
    image: { src: `${W}/2019/06/unnamed.jpg`, alt: "A DJ booth glowing behind the big Z on the Roof Deck at night" },
  },
  // Source: old blog "Z Hostel Sunday Slowdown: Philippine Independence Day".
  {
    id: "sunday-slowdown-independence-2016",
    date: "2016-06-08",
    tag: "Roofdeck",
    title: "An all-OPM Sunday Slowdown for Independence Day",
    body: [
      "Raise your voices and your Philippine flags. For the 118th Independence Day on June 12, Sunday Slowdown goes all OPM, with the band Skylight playing the best of Original Pilipino Music on the Roof Deck.",
      "We start at 4:20PM, the minute the Philippine flag was first unfurled in Kawit in 1898. Chill beats and cold beers until Skylight takes the floor at 9.",
    ],
    image: { src: `${W}/2019/06/Sunday-Slowdown-Philippine-Independence.jpg`, alt: "Sunday Slowdown poster, June 12, 2016, Z Roof Deck, live music by Skylight" },
  },
  // Source: old blog "Z Street's Cinco De Mayo Beach Party" (May 5, 2017).
  {
    id: "cinco-de-mayo-2017",
    date: "2017-05-08",
    tag: "Z Street",
    title: "Cinco de Mayo turns Don Pedro Street into Z Street",
    body: [
      "Last Friday, May 5, we gathered our neighbors and threw a beach party on the street. Banderitas, street lights, live acts on the Roof Deck, food stalls in a garage across the road that became a market for the night, and every bar on the block open to everyone.",
      "Travelers and locals partied side by side until late. If this is what Z Street can do, we can’t wait for the next one.",
    ],
    image: { src: `${W}/2019/07/Z-Street-Cinco-De-Mayo-Makati-Philippines-1000x700.jpg`, alt: "A crowd in costume at the Cinco de Mayo street party on Z Street, 2017" },
  },
  // Source: Inquirer Lifestyle, Oct 22, 2017 ("GOT Halloween Party @ Z Street", Oct 28).
  {
    id: "got-halloween-2017",
    date: "2017-10-23",
    tag: "Z Street",
    title: "Winter is coming to Z Street: our first Halloween street party",
    body: [
      "On Saturday, October 28, Don Pedro Street becomes Westeros. The GOT Halloween Party @ Z Street is our first Halloween on the street, with prizes for the best Game of Thrones costumes.",
      "The whole block is in: Z Hostel, The Ruins, The Apartment, Smokeyard, Wild Poppy, Alamat, Bucky’s, Pura Vida, Polilya and Time, with DJs on the Roof Deck and a string quartet right on the street.",
    ],
  },
  // Source: old blog "Ugnayan sa Poblacion" (photos uploaded Nov 6, 2017).
  {
    id: "ugnayan-sa-poblacion-2017",
    date: "2017-11-06",
    tag: "News",
    title: "Ugnayan sa Poblacion: artists from France at The Ruins",
    body: [
      "For two months, The Ruins, a few steps from Z, is an open art studio. Ugnayan sa Poblacion is a residency by four international artists from Lyon’s Taverne Gutenberg, marking 70 years of friendship between France and the Philippines.",
      "Z is proud to be a major sponsor: we host the artists, who run free art workshops for more than 200 street children from partner NGOs. Drop by The Ruins, watch them work, and make something together.",
    ],
    image: { src: `${W}/2019/07/IMG_7567-e1509975300122-1000x700.jpg`, alt: "Two artists painting a mural at The Ruins in Poblacion" },
  },
  // Source: old blog "Where to Celebrate the New Year 2018".
  {
    id: "nye-2018",
    date: "2017-12-27",
    tag: "Roofdeck",
    title: "NYE on the Roof Deck: our annual White Party",
    body: [
      "One of the best spots in the city at midnight on New Year’s Eve is the Z Roof Deck, with the Manila skyline lit up with fireworks. It’s our annual NYE White Party, with DJs until sunrise.",
      "Around the block, Pura Vida, Alamat, Polilya and Time are open on the 31st too. Poblacion is the place to end 2017.",
    ],
    image: { src: `${W}/2019/07/25299492_10154901424220426_7220463244554253238_n.jpg`, alt: "Z Hostel New Year graphic with fireworks over the city" },
  },
  // Source: old blog "Green Light District: St. Patrick's Day" (photo series JPA_93xx–95xx, 2018).
  {
    id: "st-patricks-2018",
    date: "2018-03-19",
    tag: "Z Street",
    title: "Green Light District: St. Patrick’s Day takes over Poblacion",
    body: [
      "Poblacion went green on Saturday. The St. Patrick’s Day street party filled Don Pedro and Alfonso Streets, and almost every venue on the block: Z Hostel, Meeting Point, The Apartment, The Ruins, Alamat, Wild Poppy, Green Door, Smokeyard, Polilya, Pura Vida and more.",
      "Bands, DJs and singers played on every stage, from She’s Only Sixteen to DJ Shortkut, all the way from the USA. Thank you to everyone who came in green.",
    ],
    image: { src: `${W}/2019/07/JPA_9516-1000x700.jpg`, alt: "Don Pedro Street from above, packed and lit green for St. Patrick's Day" },
  },
  // Source: old blog "Manila For Boracay" (Boracay closed Apr 26, 2018).
  {
    id: "manila-for-boracay-2018",
    date: "2018-04-24",
    tag: "News",
    title: "Manila for Boracay",
    body: [
      "Boracay closes this week for six months of rehabilitation. It’s good news for the island, but hard news for the people whose jobs depend on it.",
      "So Z and friends started Manila for Boracay, a free platform: Manila businesses can post jobs, Boracay workers can send their CVs, island businesses can sell their stock before it goes to waste, and island artists can join events here in Manila. Message us and we’ll help where we can.",
    ],
    image: { src: `${W}/2019/07/Manila-for-Boracay-Z-Hostel-2.jpg`, alt: "Manila for Boracay logo" },
  },
  // Source: old blog "Repoblacion ng Pilipinas" (June 12, 2018; photos uploaded June 17).
  {
    id: "repoblacion-2018",
    date: "2018-06-17",
    tag: "Z Street",
    title: "Repoblacion ng Pilipinas: an Independence Day party in the rain",
    body: [
      "The Filipino spirit is weather-proof. It poured on Tuesday night, and locals and travelers still filled Don Pedro and Alfonso Streets for Repoblacion ng Pilipinas, our first Independence Day street party.",
      "A marching band opened the night, the declaration of independence was re-enacted on a balcony, and the Marikina Dance Guild had everyone trying the tinikling. Kjwan, Razorback and Raymund Marasigan played across the block, and The Ruins gathered top chefs to reinvent Filipino classics. Mabuhay!",
    ],
    image: { src: `${W}/2019/07/Z-Hostel-Repoblacion-ng-Pilipinas-Philippines-Independence-Day-Party-1-e1529251723129-1000x667.jpg`, alt: "Banderitas and a crowd on Z Street during Repoblacion, June 12, 2018" },
  },
  // Source: old blog "IN PHOTOS | Pobrasyon" (photos dated 20181031).
  {
    id: "pobrasyon-halloween-2018",
    date: "2018-11-02",
    tag: "Z Street",
    title: "IN PHOTOS: Pobrasyon, Halloween on Z Street",
    body: [
      "On October 31, Don Pedro Street, now known to everyone as Z Street, became a world of Filipino mysticism and folklore. Ghouls, unicorns and superheroes, locals and travelers, all in costume until dawn.",
      "The Roof Deck, the attic of The Apartment and the old walls of The Ruins each had their own stage. After Cinco de Mayo and Repoblacion, this was our biggest street party yet. See you next Halloween.",
    ],
    image: { src: `${W}/2019/07/20181031-JPA_0409-1000x700.jpg`, alt: "Revelers in costume at the Pobrasyon Halloween street party, October 31, 2018" },
  },
  // Source: Primer, Oct 18, 2019.
  {
    id: "zombie-street-2019",
    date: "2019-10-18",
    tag: "Z Street",
    title: "Zombie Street at Poblacion: run for the safe zones",
    body: [
      "This Halloween the dead walk Don Pedro Street. Zombie Street at Poblacion runs on October 31 from 6PM to 3AM, and the Z Roof Deck, The Apartment, The Ruins and Green Door are your safe zones.",
      "Come zombified: the best costume wins a prize, announced around 11PM at The Ruins.",
    ],
  },
  // Source: story chapter "pause"; old blog "Z Hostel: Your Safe Place, Always" (Jul 3, 2020).
  {
    id: "lockdown-sessions-2020",
    date: "2020-04-20",
    tag: "Roofdeck",
    title: "Lockdown Sessions, live from the Roof Deck",
    body: [
      "We can’t party together right now, so the Roof Deck comes to you. Lockdown Sessions stream DJ and acoustic sets live from the roof: tune in on our page, stay home and dance anyway.",
    ],
    image: { src: "/story/lockdown-800.webp", alt: "Masked DJs playing on the Z Roof Deck beside a Philippine flag" },
  },
  {
    id: "safe-place-2020",
    date: "2020-07-03",
    tag: "Hostel",
    title: "Z Hostel: your safe place, always",
    body: [
      "Hello, wonderful humans of Z. A handful of guests got stranded with us this year, and we’ve welcomed locals who needed a place to stay near work. Z has stayed open for all of them.",
      "Common areas are cleaned several times a day, every guest is temperature-checked and sanitizes at the door, linens are washed hot, and our whole team has tested negative. We miss you on the roof. We’ll be here when you’re back.",
    ],
    image: { src: `${W}/2020/07/733c2fbf-c6f3-4daf-b2cd-807683610d12.jpg`, alt: "The Z front desk with a sanitizer station and a staff member in a face shield" },
  },
  // Source: old blog "Always Open for Good Vibes" (Oct 30, 2021).
  {
    id: "always-open-2021",
    date: "2021-10-30",
    tag: "Hostel",
    title: "Always open for good vibes",
    body: [
      "When the borders closed, the easy choice was to shut our doors and wait. We didn’t. Z stayed open through every wave: long-stay rates for travelers who couldn’t get home, a safe base for locals, and new spaces to work, rest and breathe.",
      "Poblacion went quiet, but the place that helped wake it up kept its lights on.",
    ],
    image: { src: `${W}/2021/10/Z-Hostel-PR-11-768x1024.jpeg`, alt: "Yellow chairs on the Z roof deck with the Makati skyline behind" },
  },
  // Source: old blog "NOW OPEN: Z Hostel Welcomes Travelers Again" (Sept 9, 2022).
  {
    id: "now-open-2022",
    date: "2022-09-09",
    tag: "Hostel",
    title: "We’re fully open again, and the Sundeck is new",
    body: [
      "Two years after the world stopped, Z is fully open again: rooms, dorms (with an all-female option) and every social space. Manila is still where you land, so make Z your home before the islands.",
      "And there’s something new upstairs. We’ve opened the Sundeck, with a 360-degree view of the city. Sunset sessions start now.",
    ],
    image: { src: `${W}/2022/09/Z-hostel-Philippines-travel-6.jpeg`, alt: "The new Sundeck at Z with string lights and the city skyline" },
  },
  // Source: old blog "Z Street Halloween Party is back!" (Oct 26, 2022).
  {
    id: "ready-poblacion-one-2022",
    date: "2022-10-26",
    tag: "Z Street",
    title: "Ready Poblacion One: Z Street Halloween is back",
    body: [
      "Poblacion regulars, save the date. On October 31 the street party is back after two years: Ready Poblacion One, a video-game Halloween with live bands, DJs, food booths and a parade of costumes. Come as your favorite character.",
      "Z Hostel, Green Door, The Apartment, Kampai, Ebi 10, Buccaneers, Alamat, Japonesa, Keepers, Only Pans and Mahalo are all in, with Don Pedro and Alfonso Streets closed for the night. Thank you to the City of Makati for the support.",
    ],
    image: { src: "/story/ready-poblacion-one-800.webp", alt: "Poster for Ready Poblacion One, Z Street Halloween, October 31, 2022" },
  },
  // Source: Makati Tourism Office endorsement letter, Sept 2023 (turnover documents).
  {
    id: "makati-endorsement-2023",
    date: "2023-09-20",
    tag: "News",
    title: "Z Street is endorsed by the Makati Tourism Office",
    body: [
      "Big news for the street: the Makati Tourism Office has formally endorsed the Z Street calendar, party by party and date by date.",
      "Every Z Street is permitted by the City of Makati and Barangay Poblacion, with medics, CCTV and crowd management on the street. Thank you, Makati.",
    ],
  },
  // Source: Z's Google Drive, "Halloween 2023" (photo JPA_0036, Nov 2023).
  {
    id: "haunted-hallow-bash-2023",
    date: "2023-11-05",
    tag: "Z Street",
    title: "IN PHOTOS: Haunted Hallow Bash",
    body: [
      "Halloween on Z Street, 2023: stilt walkers in light-up masks, costumes on every corner and the block lit blue from end to end. Thank you for haunting Poblacion with us.",
    ],
    image: { src: "/news/halloween-2023-800.webp", alt: "Stilt walkers in glowing costumes and a costumed crowd on Z Street, Halloween 2023" },
  },
  // Source: turnover documents (record Halloween night, 2024).
  {
    id: "red-nights-2024",
    date: "2024-11-03",
    tag: "Z Street",
    title: "Red Nights Halloween: our biggest night yet",
    body: [
      "Thank you, Poblacion. Red Nights Halloween was the biggest night in Z Street history. The street was full from Don Pedro to Alfonso, and the costumes were the best we’ve seen.",
      "Since 2017 you’ve made this the Halloween party of Manila. Same street next year.",
    ],
  },
  // Source: When In Manila, ABS-CBN and Art+ coverage, Oct 2025.
  {
    id: "shadow-realm-2025",
    date: "2025-10-24",
    tag: "Z Street",
    title: "Halloween Shadow Realm",
    body: [
      "Manila’s biggest Halloween street party is back on Z Street. This year we cross into the Shadow Realm: Don Pedro Street turns dark, strange and very loud on Halloween night.",
      "Come in costume, bring your crew, and meet us on the street.",
    ],
  },
];
