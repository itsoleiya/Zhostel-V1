import { Link } from "react-router-dom";
import { postDate, postImage, postTopic, readMinutes } from "../data/posts";
import type { Post } from "../data/types";
import { assetUrl } from "../utils/assets";

/** One post in the blog list. `lead` is the large one at the top of a page. */
export default function PostCard({ post, lead, as: H = "h2" }: { post: Post; lead?: boolean; as?: "h2" | "h3" }) {
  return (
    <article className={lead ? "bl-card bl-card--lead" : "bl-card"}>
      <div className="bl-card__pic"><img src={assetUrl(postImage(post))} alt="" loading={lead ? "eager" : "lazy"} /></div>
      <div className="bl-card__text">
        <p className="bl-topic">{postTopic(post).name}</p>
        <H><Link to={`/${post.slug}/`}>{post.title}</Link></H>
        {lead && <p className="bl-card__excerpt">{post.excerpt}</p>}
        <p className="bl-meta"><time dateTime={post.date}>{postDate(post)}</time> · {readMinutes(post)} min read</p>
      </div>
    </article>
  );
}
