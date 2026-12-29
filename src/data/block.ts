// Z Street: the block that takes part in the street parties.
// Checked again Dec 29, 2026 against Google Maps listings, venue pages and 2026 Poblacion guides.
// Taken out: Ebi 10 and Wantusawa (closed), Agimat at Ugat (listed as closed), and Virtue & Vice, Sulok Bar and
// NEO Cafe (no current hours since the 2024 Vine Building fire). Put a name back only once someone confirms it is open.
// Links only where the handle is confirmed.

export interface BlockVenue {
  name: string;
  kind: string;
  note?: string;
  url?: string;
}

export interface BlockGroup {
  id: string;
  title: string;
  where: string;
  text: string;
  venues: BlockVenue[];
}

export const block: BlockGroup[] = [
  {
    id: "z",
    title: "Z Hostel",
    where: "5660 Don Pedro Street · home base",
    text: "Where Z Street starts. Three venues stacked in one building.",
    venues: [
      { name: "Sundeck", kind: "Top-floor bar", note: "Philippine flag, Metro Manila view", url: "/eat-and-drink/#sundeck" },
      { name: "Roof Deck", kind: "The original hangout", note: "Where travelers meet", url: "/eat-and-drink/#roof-deck" },
      { name: "Salakot", kind: "Resto-bar, ground floor", note: "DJs Wednesday to Saturday", url: "/eat-and-drink/#salakot" },
    ],
  },
  {
    id: "vine",
    title: "The Vine Building",
    where: "Don Pedro Street · right across from Z",
    text: "Joined the Z Street block in 2026. Take the stairs, there is something on the way up.",
    venues: [
      { name: "Hab-Haban sa Poblacion", kind: "Pancit habhab by Chef Punk", note: "5th floor", url: "https://www.instagram.com/_chefpunk_/" },
      { name: "Reminder", kind: "Cocktail bar", note: "3rd floor" },
      { name: "Onlypans Taqueria", kind: "Tacos and birria", note: "Ground floor", url: "https://www.instagram.com/onlypanspoblacion/" },
      { name: "Mahalo Acai", kind: "Acai and frozen yogurt", url: "https://www.instagram.com/mahaloacai/" },
    ],
  },
  {
    id: "street",
    title: "On the street",
    where: "Don Pedro, Alfonso and Fermina Streets",
    text: "The neighbors, a few steps from our door.",
    venues: [
      { name: "Nolita Joe's", kind: "New York pizza and craft beer", url: "https://www.instagram.com/nolitajoes/" },
      { name: "Scratch & Dumbo", kind: "Smash burgers and a speakeasy", url: "https://www.instagram.com/scratch.mnl/" },
      { name: "Alamat", kind: "Filipino pub", url: "https://www.instagram.com/alamatfilipinocuisine/" },
      { name: "Kampai", kind: "Izakaya", url: "https://www.instagram.com/kampaiph/" },
      { name: "Japonesa", kind: "Japanese-Peruvian" },
      { name: "Bibio", kind: "Natural wine bar" },
      { name: "La Pita", kind: "Middle Eastern" },
      { name: "Banter & Jive", kind: "Cocktail bar", note: "3rd floor" },
      { name: "Treehouse", kind: "Bar and art cafe" },
    ],
  },
];
