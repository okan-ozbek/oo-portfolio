"use client";

import { useEffect, useState } from "react";
import { siteOrigin } from "../lib/site-metadata.mjs";

type BlogPost = { id: string; slug: string; title: string; publishedAt: string; summary?: string };
export type BlogPage = { posts: BlogPost[] };

const postDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function BlogFeed({ initialPage }: { initialPage?: BlogPage }) {
  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    if (initialPage) return;
    const controller = new AbortController();
    fetch("/api/public/blogs", { signal: controller.signal, cache: "no-store" })
      .then(response => response.ok ? response.json() : null)
      .then((page: BlogPage | null) => {
        if (!controller.signal.aborted && page) setPage(page);
      })
      .catch(() => { /* The static page still links to the live blog archive. */ });
    return () => controller.abort();
  }, [initialPage]);

  const posts = page?.posts.slice(0, 3) ?? [];
  return (
    <section className="site-section" id="blog" aria-labelledby="home-blog-title">
      <h2 id="home-blog-title">Blog</h2>
      {posts.length > 0 && (
        <ul className="dated-posts" role="list">
          {posts.map(post => (
            <li key={post.id}>
              <a href={`/blog/${post.slug}`}>{post.title}</a>
              {post.summary && <p className="post-summary">{post.summary}</p>}
              <time dateTime={post.publishedAt}>{postDate.format(new Date(post.publishedAt))}</time>
            </li>
          ))}
        </ul>
      )}
      <a className="home-blog-archive" href={page ? "/blog" : `${siteOrigin}/blog`}>All posts</a>
    </section>
  );
}
