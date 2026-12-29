// Writes dist/sitemap.xml and dist/robots.txt for THIS deployment (VITE_SITE_URL), after `vite build`.
import { readFileSync, writeFileSync, existsSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { loadEnv } from "./env.mjs";
import { storySeo } from "./story-seo.mjs";

const env = loadEnv();
const site = (env.VITE_SITE_URL || "https://zhostel.com").replace(/\/$/, "");
const posts = JSON.parse(readFileSync("src/data/posts.json", "utf8"));
const perPage = 7; // keep in step with POSTS_PER_PAGE in src/data/posts.ts
const topicOf = JSON.parse(readFileSync("src/data/post-topics.json", "utf8"));
const topicNames = { "z-life": "Life at Z", "eat-and-drink": "Eat & drink", manila: "Manila", philippines: "Around the Philippines", "travel-tips": "Travel tips" };
const topicPages = Object.entries(topicNames).flatMap(([id, name]) => {
  const total = Math.ceil(posts.filter((p) => (topicOf[p.slug] ?? "travel-tips") === id).length / perPage);
  return Array.from({ length: total }, (_, i) => i === 0 ? [`/blog/topic/${id}/`, `${name} | Blog | Z Hostel`] : [`/blog/topic/${id}/page/${i + 1}/`, `${name} | Blog | Page ${i + 1} of ${total} | Z Hostel`]);
});

const urls = [
  ["/", null], ["/about-z/", null], ["/rooms-and-services/", null], ["/events-and-activities/", null],
  ["/gallery/", null], ["/contact-us/", null], ["/careers/", null], ["/event-packages/", null], ["/events/new-years-eve/", null], ["/our-story/", null], ["/z-street/", null], ["/whats-on/", null], ["/eat-and-drink/", null], ["/blog/", posts[0]?.modified],
  ...Array.from({ length: Math.ceil(posts.length / perPage) - 1 }, (_, i) => [`/blog/page/${i + 2}/`, null]),
  ...topicPages.map(([u]) => [u, null]),
  ...posts.map((p) => [`/${p.slug}/`, p.modified]),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, mod]) => `  <url><loc>${site}${u}</loc>${mod ? `<lastmod>${mod.slice(0, 10)}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`;
if (!existsSync("dist")) { console.error("dist/ not found — run vite build first."); process.exit(1); }
writeFileSync("dist/sitemap.xml", xml);
// GitHub Pages has no rewrites: it serves 404.html for unknown paths, so make that the app too.
copyFileSync("dist/index.html", "dist/404.html");

// ...but 404.html is served with HTTP status 404, which search engines treat as "page missing".
// Write a real index.html for every known route (served with 200), each with its own <title>, description,
// canonical and Open Graph tags, so pages are indexable and link previews are right even before JS runs.
const shell = readFileSync("dist/index.html", "utf8");
const esc = (t) => String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pageTitles = {
  "/": ["Z Hostel | Good Vibes Only in Poblacion, Makati since 2015", "Good Vibes Only: the social hostel, roof deck and street parties where travelers and Filipinos meet in Poblacion, Makati. Beds, Salakot resto-bar, Roof Deck, Sundeck and Z Street."], "/about-z/": ["About Z | Z Hostel", null],
  "/rooms-and-services/": ["Rooms and Services | Z Hostel", null], "/events-and-activities/": ["Events and Activities | Z Hostel", null],
  "/gallery/": ["Gallery | Z Hostel", null], "/contact-us/": ["Contact Us | Z Hostel", null],
  // Christmas title + link preview until the January publish. Year-round entry to restore then:
  //   "/event-packages/": ["Event Packages | Z Hostel", "Barkada, birthday, corporate and private events at Z Hostel, Poblacion Makati. No venue fee: fully consumable packages."],
  "/event-packages/": ["Christmas Party Venue in Poblacion, Makati | Salakot at Z Hostel", "New streetside resto-bar at Z Hostel. Private parties for 30–60 guests from ₱30,000, fully consumable. No venue fee.", "/events/packages/og-christmas-art-1200x630.jpg", [1200, 630]],
  "/events/new-years-eve/": ["New Year's Eve White Party at Z Hostel | Sundeck & Roofdeck", "Thursday, Dec 31, 7PM til late. Sundeck PHP 1,500 or Roofdeck PHP 1,000 per pax, with drinks, a shooter and an open buffet of bar bites. Dress code: white.", "/events/new-years-eve/og-share-1200x630.jpg", [1200, 630]],
  "/our-story/": ["The Z Story: How Z Hostel Gave Poblacion Its Street | Z Hostel", "Z Hostel opened on Don Pedro Street, Poblacion, Makati in 2015. Since 2017 it has run Z Street, Poblacion's biggest recurring street party, for more than 300,000 people.", "/story/street-aerial-1600.webp"],
  "/z-street/": ["Z Street: Poblacion's Street Party Since 2017 | Z Hostel", "Poblacion's street parties on Don Pedro and Alfonso Streets, Makati, since 2017: Summer Kick Off, Rev Up, Repoblacion and Halloween, with a new world every October.", "/story/street-crowd-1600.webp"],
  "/eat-and-drink/": ["Eat & Drink at Z Hostel: Salakot, Roof Deck and Sundeck | Poblacion, Makati", "Three venues in one building on Don Pedro Street, Poblacion: Salakot streetside resto-bar on the ground floor, the original Z Roof Deck, and the Sundeck above it.", "/art/banner-1600.webp"],
  "/whats-on/": ["What's On at Z Hostel, Poblacion | Events and Updates", "What's happening at Z Hostel and on Z Street right now: upcoming parties, the Roofdeck, and the latest news from Poblacion, Makati.", "/story/roofdeck-night-1600.webp"],
  "/careers/": ["Careers | Z Hostel", "Join the Z Hostel team in Poblacion, Makati. See our open positions and apply online."], "/blog/": ["Blog | Z Hostel", null],
};
const totalPages = Math.ceil(posts.length / perPage);
for (let i = 2; i <= totalPages; i++) pageTitles[`/blog/page/${i}/`] = [`Blog | Page ${i} of ${totalPages} | Z Hostel`, null];
for (const [u, t] of topicPages) pageTitles[u] = [t, null];
for (const p of posts) pageTitles[`/${p.slug}/`] = [`${p.title} | Z Hostel`, (p.excerpt || "").slice(0, 160), p.featuredImage?.src];
let written = 0;
// Share card used by every page without its own picture.
const SHARE = "/share/z-hostel-good-vibes-only-1200x630.jpg";
// On a Netlify preview, link previews must load pictures from the preview itself, not from the public site.
const imageOrigin = process.env.CONTEXT && process.env.CONTEXT !== "production" && process.env.DEPLOY_PRIME_URL ? process.env.DEPLOY_PRIME_URL : env.VITE_ASSET_ORIGIN || site;
for (const [route, [title, desc, image, imageSize]] of Object.entries(pageTitles)) {
  const url = site + route;
  let html = shell.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  const extra = [
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    desc ? `<meta name="description" content="${esc(desc)}" />` : "",
    desc ? `<meta property="og:description" content="${esc(desc)}" />` : "",
  ].filter(Boolean).join("\n    ");
  html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title.replace(/ \| Z Hostel$/, ""))}" />`);
  const pic = image || SHARE;
  html = html.replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${esc(/^https?:/.test(pic) ? pic : imageOrigin + pic)}" />`);
  if (image) {
    // The shell describes the share card (1200x630): give this page's own size, or none, and drop the card's alt text.
    html = html.replace(/\s*<meta property="og:image:alt" content="[^"]*" \/>/, "");
    html = html.replace(/(\s*)<meta property="og:image:width" content="[^"]*" \/>\s*<meta property="og:image:height" content="[^"]*" \/>/, (_, gap) => imageSize ? `${gap}<meta property="og:image:width" content="${imageSize[0]}" />${gap}<meta property="og:image:height" content="${imageSize[1]}" />` : "");
  }
  html = html.replace("</head>", `    ${extra}\n  </head>`);
  // Story pages: structured data in <head> and the full text inside #root, readable without JavaScript.
  const seo = await storySeo(route, site);
  if (seo) {
    html = html.replace("</head>", `    ${seo.head}\n  </head>`);
    html = html.replace('<div id="root"></div>', `<div id="root">${seo.body}</div>`);
  }
  const file = route === "/" ? "dist/index.html" : `dist${route}index.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html); written++;
}
console.log(`route pages: ${written} index.html files (HTTP 200 on GitHub Pages)`);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nDisallow: /events/new-years-eve/admin/\nDisallow: /careers/admin/\nDisallow: /event-packages/admin/\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`sitemap.xml: ${urls.length} URLs for ${site}`);
