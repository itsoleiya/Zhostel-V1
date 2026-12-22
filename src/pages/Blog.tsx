import { Link, useParams } from "react-router-dom";
import PostCard from "../components/PostCard";
import { pageMeta } from "../data/pages";
import { POSTS_PER_PAGE, postsIn, topics } from "../data/posts";
import { usePageMeta } from "../utils/meta";
import NotFound from "./NotFound";
import "./Blog.css";

/** Blog index: one large post and six cards per page, with topics and numbered pages. */
export default function Blog() {
  const { page, topic } = useParams();
  const current = topics.find((t) => t.id === topic);
  const list = postsIn(topic);
  const n = page ? Number(page) : 1;
  const pages = Math.ceil(list.length / POSTS_PER_PAGE);
  const base = topic ? `/blog/topic/${topic}/` : "/blog/";
  const url = (i: number) => (i === 1 ? base : `${base}page/${i}/`);
  const valid = (!topic || !!current) && Number.isInteger(n) && n >= 1 && n <= pages;
  const name = current ? `${current.name} | Blog` : "Blog";
  usePageMeta({
    title: !valid ? "Page not found | Z Hostel" : n > 1 ? `${name} | Page ${n} of ${pages} | Z Hostel` : current ? `${name} | Z Hostel` : pageMeta.blog.title,
    path: url(n),
  });

  if (!valid) return <NotFound />;
  const [lead, ...rest] = list.slice((n - 1) * POSTS_PER_PAGE, n * POSTS_PER_PAGE);
  // First, last, and the pages around this one; gaps become "…".
  const shown = Array.from({ length: pages }, (_, i) => i + 1).filter((i) => i === 1 || i === pages || Math.abs(i - n) <= 1);

  return (
    <div className="bl">
      <header className="bl-top">
        <div className="container">
          <h1>{current ? current.name : "The Z blog"}</h1>
          <p>Where to eat, where to go and what happened last night, from the people at Z.</p>
        </div>
      </header>
      <nav className="bl-topics" aria-label="Blog topics">
        <div className="container">
          <Link to="/blog/" aria-current={!topic ? "page" : undefined}>All posts</Link>
          {topics.map((t) => <Link key={t.id} to={`/blog/topic/${t.id}/`} aria-current={t.id === topic ? "page" : undefined}>{t.name}</Link>)}
        </div>
      </nav>
      <main id="content" className="container bl-list">
        <PostCard post={lead} lead />
        {rest.length > 0 && <div className="bl-grid">{rest.map((p) => <PostCard key={p.id} post={p} />)}</div>}
        {pages > 1 && (
          <nav className="bl-pages" aria-label="Blog pages">
            {n > 1 && <Link to={url(n - 1)} rel="prev">Previous</Link>}
            {shown.map((i, k) => (
              <span key={i}>
                {k > 0 && i - shown[k - 1] > 1 && <i aria-hidden="true">…</i>}
                <Link to={url(i)} aria-label={`Page ${i}`} aria-current={i === n ? "page" : undefined}>{i}</Link>
              </span>
            ))}
            {n < pages && <Link to={url(n + 1)} rel="next">Next</Link>}
          </nav>
        )}
      </main>
    </div>
  );
}
