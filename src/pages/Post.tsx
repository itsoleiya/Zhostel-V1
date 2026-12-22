import { Link, useParams } from "react-router-dom";
import PostBody from "../components/PostBody";
import PostCard from "../components/PostCard";
import { postBySlug, postDate, posts, postsIn, postTopic, readMinutes } from "../data/posts";
import { assetUrl } from "../utils/assets";
import { usePageMeta } from "../utils/meta";
import NotFound from "./NotFound";
import "./Blog.css";

const TWO_YEARS = 2 * 365 * 864e5;

export default function Post() {
  const { slug = "" } = useParams();
  const post = postBySlug.get(slug);
  usePageMeta({
    title: post ? `${post.title} | Z Hostel` : "Page not found | Z Hostel",
    description: post?.excerpt.slice(0, 160) || null,
    path: `/${slug}/`,
    image: post?.featuredImage ? assetUrl(post.featuredImage.src) : undefined,
  });
  if (!post) return <NotFound />;
  const index = posts.indexOf(post);
  const prev = posts[index + 1]; // older
  const next = posts[index - 1]; // newer
  const topic = postTopic(post);
  const same = postsIn(topic.id);
  const at = same.indexOf(post);
  const more = [1, 2, 3].map((i) => same[(at + i) % same.length]);
  const old = Date.now() - Date.parse(post.date) > TWO_YEARS;

  return (
    <div className="bl">
      <div className="bl-crumbs">
        <nav className="container" aria-label="Breadcrumb"><Link to="/blog/">Blog</Link> <span aria-hidden="true">/</span> <Link to={`/blog/topic/${topic.id}/`}>{topic.name}</Link></nav>
      </div>
      <main id="content" className="container bl-post">
        <article>
          <header>
            <h1>{post.title}</h1>
            <p className="bl-meta"><time dateTime={post.date}>{postDate(post)}</time> · {readMinutes(post)} min read</p>
          </header>
          {old && <p className="bl-old">This post is from {post.date.slice(0, 4)}. Prices, hours, places and travel rules may have changed since.</p>}
          <PostBody post={post} />
          <nav className="bl-prevnext" aria-label="Post navigation">
            {next ? <Link to={`/${next.slug}/`} rel="prev"><span>Previous post</span>{next.title}</Link> : <i />}
            {prev ? <Link to={`/${prev.slug}/`} rel="next"><span>Next post</span>{prev.title}</Link> : <i />}
          </nav>
        </article>
        <aside aria-label={`More in ${topic.name}`}>
          <h2>More in {topic.name}</h2>
          {more.map((p) => <PostCard key={p.id} post={p} as="h3" />)}
        </aside>
      </main>
    </div>
  );
}
