"use client";

import { useEffect, useState } from "react";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  publishedAt: string;
};
export type BlogPage = { posts: BlogPost[]; nextCursor: string | null; total?: number };

const date = new Intl.DateTimeFormat("en", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export function BlogFeed({ initialPage }: { initialPage?: BlogPage }) {
  const [page, setPage] = useState(initialPage);
  useEffect(() => {
    if (initialPage) return;
    const controller = new AbortController();
    fetch("/api/public/blogs", { signal: controller.signal, cache: "no-store" })
      .then(response => response.ok ? response.json() : null)
      .then(data => { if (!controller.signal.aborted) setPage(data); })
      .catch(() => { /* Keep unavailable articles off the homepage. */ });
    return () => controller.abort();
  }, [initialPage]);

  if (!page?.posts.length) return null;
  return (
    <section id="blog" aria-labelledby="home-blog-title">
      <h2 className="section-title" id="home-blog-title">Blog</h2>
      <a className="print mosaic" href="/blog" aria-label="All blog posts">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/valley.webp" width="1774" height="887" loading="lazy" alt="" />
        <span aria-hidden="true" />
      </a>
      {page.posts.slice(0, 3).map(post => (
        <article className="home-blog-row" key={post.id}>
          <time dateTime={post.publishedAt}>{date.format(new Date(post.publishedAt))}</time>
          <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
        </article>
      ))}
      {(page.nextCursor || page.posts.length > 3) && (
        <div className="home-blog-more"><a href="/blog">Read more</a></div>
      )}
    </section>
  );
}
