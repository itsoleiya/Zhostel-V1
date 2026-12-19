// Static HTML + JSON-LD for the story pages, so search engines and AI crawlers read them without JavaScript.
// The text comes from src/data/story.ts (the same file the React pages use). React replaces it on load.
import { buildSync } from "esbuild";
import { mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

let data;
async function load() {
  if (data) return data;
  const out = resolve("node_modules/.cache/story-data.mjs");
  mkdirSync(resolve("node_modules/.cache"), { recursive: true });
  buildSync({ entryPoints: ["src/data/story.ts"], bundle: true, format: "esm", platform: "node", outfile: out, logLevel: "warning" });
  data = await import(pathToFileURL(out).href + `?t=${Date.now()}`);
  return data;
}

const esc = (t) => String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

export async function storySeo(route, site) {
  if (!["/our-story/", "/z-street/", "/whats-on/"].includes(route)) return null;
  const d = await load();
  const hostel = {
    "@type": "Hostel", "@id": `${site}/#hostel`, name: "Z Hostel", url: `${site}/`, foundingDate: "2015", slogan: "Good Vibes Only",
    legalName: "Flashpacker Inc.", telephone: "+63-917-889-8531",
    founder: { "@type": "Person", name: "Rommel Marasigan" },
    description: "Social hostel and rooftop bar in Poblacion, Makati, founded in 2015 by backpacker Rommel Marasigan; the center of backpacking in Manila, where the world's travelers meet. Organizer of Z Street, Poblacion's biggest recurring street party, since 2017.",
    address: { "@type": "PostalAddress", streetAddress: "5660 Don Pedro St., Brgy. Poblacion", addressLocality: "Makati City", postalCode: "1210", addressRegion: "Metro Manila", addressCountry: "PH" },
    geo: { "@type": "GeoCoordinates", latitude: 14.564336, longitude: 121.031753 },
    sameAs: ["https://www.instagram.com/zhostelph/", "https://www.facebook.com/ZHostelph/", "https://www.youtube.com/@zhostel7847", "https://www.hostelworld.com/hostels/p/92045/manila-z-hostel/"],
  };
  const place = { "@type": "Place", name: "Don Pedro Street, Poblacion", address: { "@type": "PostalAddress", addressLocality: "Makati City", addressCountry: "PH" } };
  const series = {
    "@type": "EventSeries", "@id": `${site}/z-street/#series`, name: "Z Street", startDate: "2017", location: place, organizer: { "@id": `${site}/#hostel` },
    description: "Poblacion's recurring street parties on Don Pedro and Alfonso Streets, Makati, organized by Z Hostel with PLUD since 2017. more than 300,000 people since 2017.",
    subEvent: d.franchises.flatMap((f) => f.dates.map((x) => ({ "@type": "Event", name: `Z Street ${f.name} ${x.start.slice(0, 4)}`, startDate: x.start, ...(x.end ? { endDate: x.end } : {}), eventStatus: "https://schema.org/EventScheduled", location: place, organizer: { "@id": `${site}/#hostel` } }))),
  };
  const faqLd = { "@type": "FAQPage", mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

  const stats = `<ul>${d.storyStats.map((s) => `<li><b>${esc(s.value)}</b> ${esc(s.label)}</li>`).join("")}</ul>`;
  const faqHtml = `<h2>Quick answers</h2>${d.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`;
  const cal = `<h2>Z Street calendar</h2><ul>${d.franchises.map((f) => `<li><b>${esc(f.name)}</b> (${esc(f.month)}${f.formerly ? `, formerly ${esc(f.formerly)}` : ""}): ${esc(f.blurb)} ${f.dates.map((x) => esc(x.end ? `${x.start} to ${x.end}` : x.start)).join(", ")}</li>`).join("")}</ul>`;
  const hall = `<h2>A new world every Halloween</h2><ul>${d.halloweenThemes.map((h) => `<li>${h.year}: ${esc(h.theme)}</li>`).join("")}</ul>`;
  const nav = `<nav><a href="/">Home</a> · <a href="/whats-on/">What's On</a> · <a href="/our-story/">Our Story</a> · <a href="/z-street/">Z Street</a> · <a href="/rooms-and-services/">Rooms</a> · <a href="${esc("https://hotels.cloudbeds.com/reservation/oL7RdR")}">Book</a></nav>`;

  let body, graph;
  if (route === "/our-story/") {
    body = `<h1>We gave Poblacion its street: the Z Hostel story</h1>${stats}${d.chapters.map((c) => `<section><h2>${esc(c.years)}: ${esc(c.title)}</h2><p>${esc(c.lead)}</p>${c.quote ? `<blockquote>${esc(c.quote.text)} (${esc(c.quote.cite)})</blockquote>` : ""}${c.body.map((p) => `<p>${esc(p)}</p>`).join("")}</section>`).join("")}${faqHtml}`;
    graph = [hostel, series, faqLd, { "@type": "Article", headline: "We gave Poblacion its street: the Z Hostel story", about: { "@id": `${site}/#hostel` }, publisher: { "@id": `${site}/#hostel` }, image: `${site}/story/street-aerial-1600.webp`, datePublished: "2026-12-18", url: `${site}/our-story/` }];
  } else if (route === "/z-street/") {
    body = `<h1>Z Street: Poblacion's street party since 2017</h1>${stats}<p>Since 2017 Z Hostel and PLUD have closed Don Pedro and Alfonso Streets in Poblacion, Makati for its biggest parties. More than 300,000 people have partied on Z Street since.</p>${cal}${hall}<h2>Permitted and endorsed</h2><ul>${d.proof.map((p) => `<li><b>${esc(p.big)}</b>: ${esc(p.text)}</li>`).join("")}</ul><h2>Press</h2><ul>${d.press.map((p) => `<li><a href="${esc(p.url)}">${esc(p.name)}</a></li>`).join("")}</ul>`;
    graph = [hostel, series];
  } else {
    const ups = [...d.updates].sort((a, b) => b.date.localeCompare(a.date));
    body = `<h1>What's on at Z Hostel and Z Street</h1><h2>Updates</h2>${ups.map((u) => `<article><h3>${esc(u.title)}</h3><p><time datetime="${u.date}">${u.date}</time> · ${esc(u.tag)}</p><p>${esc(u.text)}</p></article>`).join("")}${cal}<h2>From the Z archive</h2>${[...(d.archive || [])].sort((a, b) => b.date.localeCompare(a.date)).map((a) => `<article id="${a.id}"><h3>${esc(a.title)}</h3><p><time datetime="${a.date}">${a.date}</time> · ${esc(a.tag)}</p>${a.body.map((t) => `<p>${esc(t)}</p>`).join("")}</article>`).join("")}`;
    graph = [hostel, series];
  }
  return { head: ld({ "@context": "https://schema.org", "@graph": graph }), body: `<div class="seo-prerender">${nav}<main>${body}</main></div>` };
}
