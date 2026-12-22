import raw from "./posts.json";
import topicOf from "./post-topics.json";
import type { Post } from "./types";

/** Blog topics, in menu order. Each post's topic is set in post-topics.json (slug → topic). */
export const topics = [
  { id: "z-life", name: "Life at Z" },
  { id: "eat-and-drink", name: "Eat & drink" },
  { id: "manila", name: "Manila" },
  { id: "philippines", name: "Around the Philippines" },
  { id: "travel-tips", name: "Travel tips" },
] as const;

/** Pandemic-era posts: still online, but listed last because their rules have expired. */
const lastSlugs = /covid|vaccinated|pandemic|safe-place-always|arrival-guide/;

/** All 92 published posts, newest first (pandemic-era ones at the end). Regenerate with `npm run import:posts`. */
const all = raw as Post[];
export const posts = [...all.filter((p) => !lastSlugs.test(p.slug)), ...all.filter((p) => lastSlugs.test(p.slug))];
export const POSTS_PER_PAGE = 7; // one large + six cards. Keep in step with perPage in scripts/generate-sitemap.mjs
export const postBySlug = new Map(posts.map((p) => [p.slug, p]));

export const postTopic = (p: Post) => topics.find((t) => t.id === (topicOf as Record<string, string>)[p.slug]) ?? topics[4];
export const postsIn = (topic?: string) => (topic ? posts.filter((p) => postTopic(p).id === topic) : posts);

const text = (html: string) => html.replace(/<[^>]+>/g, " ");
export const readMinutes = (p: Post) => Math.max(1, Math.round(text(p.contentHtml).split(/\s+/).length / 220));
export const postDate = (p: Post) => new Date(p.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

/** Card picture: the featured image, else the first picture in the post, else a Z photo. */
export const postImage = (p: Post) =>
  p.featuredImage?.src ?? p.contentHtml.match(/<img[^>]+src="(\/wp-content\/[^"]+)"/)?.[1] ?? "/z/lobby-cafe-800.webp";
