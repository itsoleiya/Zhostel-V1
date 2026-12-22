import { zoom } from "./Alive";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import type { Post } from "../data/types";
import { assetUrl, resolveHtmlAssets } from "../utils/assets";

/** Renders a post's WordPress HTML. Images resolve via the asset origin and lazy-load; internal links use the router. */
export default function PostBody({ post }: { post: Post }) {
  const navigate = useNavigate();
  const html = useMemo(() => {
    let h = resolveHtmlAssets(post.contentHtml);
    // Old posts mark subheads with a lone bold or italic line: make them real headings.
    h = h.replace(/<p[^>]*>\s*<(strong|b)>([^<]{3,90})<\/\1>\s*<\/p>/g, "<h2>$2</h2>").replace(/<p[^>]*>\s*<(em|i)>([^<]{3,80}[^<.!”"])<\/\1>\s*<\/p>/g, "<h3>$2</h3>");
    h = h.replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"');
    // Pictures open full size, except the ones that link to another page.
    h = h.replace(/(<a\b[^>]*href="([^"]*)"[^>]*>\s*)?<img\b/g, (all, _a, href) => (href && !/\.(jpe?g|png|webp|gif)(\?|$)/i.test(href) ? all : `${all} data-zoom="${href ?? ""}" tabindex="${href ? -1 : 0}"${href ? "" : ' role="button" aria-label="Open photo"'}`));
    h = h.replace(/<iframe(?![^>]*\bloading=)/g, '<iframe loading="lazy"');
    // Internal links in posts are root-relative ("/slug/"); prefix the deploy base (e.g. /Zhostel-V1/).
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    if (base) h = h.replace(/href="\/(?!\/|wp-content\/)/g, `href="${base}/`);
    return h;
  }, [post.contentHtml]);

  // Skip the lead picture when the post opens with the same one.
  const name = (src?: string) => src?.split("/").pop()?.replace(/(-\d+x\d+)?\.\w+$/, "");
  const repeated = !!post.featuredImage && name(post.featuredImage.src) === name(post.contentHtml.match(/<img[^>]+src="([^"]+)"/)?.[1]);

  return (
    <div className="entry-content">
      {post.featuredImage && !repeated && (
        <div className="post-thumb">
          <img
            src={assetUrl(post.featuredImage.src)}
            alt={post.featuredImage.alt}
            width={post.featuredImage.width ?? undefined}
            height={post.featuredImage.height ?? undefined}
            loading="lazy"
            {...zoom}
          />
        </div>
      )}
      <div
        dangerouslySetInnerHTML={{ __html: html }}
        onClick={(e) => {
          const a = (e.target as HTMLElement).closest("a");
          const href = a?.getAttribute("href");
          if (!a || !href || a.target === "_blank" || e.metaKey || e.ctrlKey) return;
          const base = import.meta.env.BASE_URL.replace(/\/$/, "");
          if (href.startsWith("/") && !href.startsWith("//") && !href.includes("/wp-content/")) {
            e.preventDefault();
            navigate(base && href.startsWith(base + "/") ? href.slice(base.length) : href);
          }
        }}
      />
    </div>
  );
}
