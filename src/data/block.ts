// Z Street: the block that takes part in the street parties.
// Sources checked Dec 2026: Z turnover venue list, ody-z.com ("the Vine Building
// right across the street, bringing its own eight tenants"), Inquirer and Rappler
// on the Vine Building tenants, GMA/Primer (Nolita Joe's), Tatler/ABS-CBN (Scratch),
// Inquirer (Agimat at Ugat). Links only where the handle is confirmed.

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
    text: "Joined the Z Street block in 2026 with its eight tenants, including:",
    venues: [
      { name: "Onlypans Taqueria", kind: "Tacos and birria", url: "https://www.instagram.com/onlypanspoblacion/" },
      { name: "Mahalo Acai", kind: "Acai and frozen yogurt", url: "https://www.instagram.com/mahaloacai/" },
      { name: "NEO Cafe and Bar", kind: "Cafe and bar" },
      { name: "Virtue & Vice", kind: "Bar" },
      { name: "Sulok Bar", kind: "Bar" },
    ],
  },
  {
    id: "street",
    title: "On the street",
    where: "Don Pedro, Alfonso and Fermina Streets",
    text: "Neighbors who open their doors when the street closes.",
    venues: [
      { name: "Nolita Joe's", kind: "New York pizza and craft beer", url: "https://www.instagram.com/nolitajoes/" },
      { name: "Scratch & Dumbo", kind: "Smash burgers and a speakeasy", url: "https://www.instagram.com/scratch.mnl/" },
      { name: "Agimat at Ugat", kind: "Foraging bar and kitchen", url: "https://www.facebook.com/agimatbar" },
      { name: "Alamat", kind: "Filipino pub", url: "https://www.instagram.com/alamatfilipinocuisine/" },
      { name: "Kampai", kind: "Izakaya", url: "https://www.instagram.com/kampaiph/" },
      { name: "Wantusawa", kind: "Oyster bar", url: "https://www.instagram.com/wantusawaoysters/" },
      { name: "Ebi 10", kind: "Tempura", url: "https://www.instagram.com/ebi10ph/" },
      { name: "Japonesa", kind: "Japanese-Peruvian" },
    ],
  },
];
