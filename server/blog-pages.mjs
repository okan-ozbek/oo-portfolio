import { createHash } from 'node:crypto';
import { escapeHtml as e, renderMarkdown } from './blog-markdown.mjs';
import { artHtml } from './blog-art.mjs';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { SiteFooter, SiteHeader } from '../lib/site-chrome.mjs';
import { socialPreviewTags } from './social-preview.mjs';

export const blogCsp = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; connect-src 'self'; img-src 'self'; font-src 'self' https://fonts.gstatic.com; frame-src https://www.youtube-nocookie.com https://player.vimeo.com https://codepen.io https://codesandbox.io https://stackblitz.com https://systems.pixelware.nl; base-uri 'none'; frame-ancestors 'none'; form-action 'self'";
// Escape HTML delimiters without HTML-encoding the JSON values themselves.
const jsonLd = value => JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, char => `\\u${char.charCodeAt(0).toString(16).padStart(4,'0')}`);
export function blogPageCsp(html) {
  const data=/<script type="application\/ld\+json">([^]*?)<\/script>/.exec(html)?.[1];
  return data ? blogCsp.replace("script-src 'self'",`script-src 'self' 'sha256-${createHash('sha256').update(data).digest('base64')}'`) : blogCsp;
}
export function authorHtml(author) {
  const photo = author.avatarId ? `<img src="/blog/media/${e(author.avatarId)}?size=avatar" alt="" width="32" height="32">` : `<span class="blog-avatar" aria-hidden="true">${e(author.name.slice(0,1))}</span>`;
  return `<span class="blog-author">${photo}${author.linkedinUrl ? `<a href="${e(author.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${e(author.name)}</a>` : `<span>${e(author.name)}</span>`}</span>`;
}
export function feedRow(post) {
  return `<article class="blog-feed-row"><a class="blog-feed-image" href="/blog/${e(post.slug)}" tabindex="-1" aria-hidden="true">${post.thumbnailPreset?artHtml({preset:post.thumbnailPreset,position:post.thumbnailPosition},post.id):`<img src="${e(post.thumbnailUrl)}" style="object-position:${e(post.thumbnailPosition ?? 'center')}" loading="lazy" alt="">`}</a><div class="blog-feed-copy"><h2><a href="/blog/${e(post.slug)}">${e(post.title)}</a></h2><p class="blog-feed-summary">${e(post.summary)}</p><div class="blog-feed-meta">${authorHtml(post.author)}<time datetime="${e(post.publishedAt)}">${date(post.publishedAt)}</time></div></div></article>`;
}
const dateFormat = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const date = value => dateFormat.format(new Date(value));
const publishedTime = value => `<time datetime="${e(value)}">${date(value)}</time>`;

function postList(posts, { includeSummary = false } = {}) {
  const entries = posts.map(post => {
    const summary = includeSummary && post.summary ? `<p class="post-summary">${e(post.summary)}</p>` : '';
    return `<li><a href="/blog/${e(post.slug)}">${e(post.title)}</a>${summary}${publishedTime(post.publishedAt)}</li>`;
  });
  return `<ul class="dated-posts" role="list">${entries.join('')}</ul>`;
}

function shell({ title, description = '', canonical, body, type, preview = false, structuredData, resumeAvailable = false }) {
  const pageMetadata = preview
    ? '<meta name="robots" content="noindex,nofollow">'
    : `<link rel="canonical" href="${e(canonical)}">${socialPreviewTags({title,description,canonical,type})}`;
  const articleScript = type === 'article' ? '<script type="module" src="/blog/assets/reader.js"></script>' : '';
  return `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${e(title)} · Pixelware</title><meta name="description" content="${e(description)}">${pageMetadata}
  ${structuredData ? `<script type="application/ld+json">${jsonLd(structuredData)}</script>` : ''}
  <link rel="icon" href="/favicon.svg"><script src="/site-theme.js"></script><link rel="stylesheet" href="/blog/assets/reading.css">${articleScript}</head>
  <body><div class="site-shell">
    ${renderToStaticMarkup(createElement(SiteHeader))}
    ${body}
    ${renderToStaticMarkup(createElement(SiteFooter, { resumeAvailable }))}
  </div></body></html>`;
}

export function articlePage(post, author, suggestions, origin, {preview=false,publishedAt,updatedAt,changelog=[],resumeAvailable=false}={}) {
  const title=post.title || 'Untitled draft';
  const canonical=new URL('/blog/'+post.slug,origin).href;
  const image=new URL('/blog/share/'+post.slug+'.jpg',origin).href;
  const structuredData=!preview&&publishedAt ? {
    '@context':'https://schema.org',
    '@type':'BlogPosting',
    '@id':canonical+'#article',
    url:canonical,
    mainEntityOfPage:{'@type':'WebPage','@id':canonical},
    headline:post.title,
    description:post.summary,
    author:{'@type':'Person',name:author.name,url:author.linkedinUrl||new URL('/#about',origin).href},
    image:[image],
    datePublished:new Date(publishedAt).toISOString(),
    dateModified:new Date(updatedAt||publishedAt).toISOString(),
    inLanguage:'en',
  } : undefined;
  const authorLink = author.linkedinUrl
    ? `<a href="${e(author.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${e(author.name)}</a>`
    : `<span>${e(author.name)}</span>`;
  const readingTime = Math.max(1, Math.ceil(post.markdown.split(/\s+/).length / 200));
  const revisions = changelog.map(change => `<li>${publishedTime(change.createdAt)}<p>${e(change.note || 'Published revision')}</p></li>`).join('');
  const body = `<main class="blog-article-layout">
    ${preview ? '<p class="blog-preview-notice">PRIVATE PREVIEW · Your unpublished changes</p>' : ''}
    <a class="blog-back" href="/blog">All posts</a>
    <article class="blog-article">
      <header class="blog-article-heading">
        <h1>${e(title)}</h1>
        ${post.summary ? `<p class="blog-standfirst">${e(post.summary)}</p>` : ''}
        <div class="blog-byline">${authorLink}<span>${publishedAt ? publishedTime(publishedAt) : 'Draft'} · ${readingTime} min read</span>
          ${updatedAt && publishedAt && updatedAt !== publishedAt ? `<span>Updated ${date(updatedAt)}</span>` : ''}
        </div>
        ${post.tags.length ? `<ul class="blog-tags" role="list" aria-label="Tags">${post.tags.map(tag => `<li class="site-tag">${e(tag)}</li>`).join('')}</ul>` : ''}
      </header>
      <div class="blog-content">${renderMarkdown(post.markdown)}</div>
      ${revisions ? `<footer class="site-section blog-changelog" aria-label="Article changelog"><h2>Revision notes</h2><ol>${revisions}</ol></footer>` : ''}
    </article>
    ${suggestions.length ? `<aside class="site-section blog-suggestions" aria-labelledby="related-posts-title"><h2 id="related-posts-title">Related posts</h2>${postList(suggestions)}</aside>` : ''}
  </main>`;
  return shell({title,description:post.summary,canonical,body,type:'article',preview,structuredData,resumeAvailable});
}
function pagination(page,totalPages) {
  if(totalPages<=1)return "";
  const href=value=>`/blog${value>1?"?page="+value:""}`;
  const pages=[...new Set([1,totalPages,...Array.from({length:5},(_,index)=>page+index-2).filter(value=>value>=1&&value<=totalPages)])].sort((a,b)=>a-b);
  const numbers=pages.map((value,index)=>`${index&&value-pages[index-1]>1?'<span class="blog-pagination-gap" aria-hidden="true">…</span>':""}<a href="${href(value)}" aria-label="Page ${value}"${value===page?' aria-current="page"':""}>${value}</a>`).join("");
  return `<nav class="blog-pagination" aria-label="Blog pagination">${page>1?`<a href="${href(1)}">« First</a>`:'<span class="blog-pagination-disabled" aria-disabled="true">« First</span>'}${page>1?`<a rel="prev" href="${href(page-1)}">←︎ Previous</a>`:'<span class="blog-pagination-disabled" aria-disabled="true">←︎ Previous</span>'}${numbers}${page<totalPages?`<a rel="next" href="${href(page+1)}">Next →︎</a>`:'<span class="blog-pagination-disabled" aria-disabled="true">Next →︎</span>'}${page<totalPages?`<a href="${href(totalPages)}">Last »</a>`:'<span class="blog-pagination-disabled" aria-disabled="true">Last »</span>'}</nav>`;
}

export function indexPage(posts, _nextCursor, origin, { page = 1, totalPages = 1, resumeAvailable = false } = {}) {
  return shell({
    title: page > 1 ? `All blog posts · Page ${page}` : 'All blog posts',
    description: 'Articles from Pixelware.',
    canonical: `${origin}/blog${page > 1 ? '?page=' + page : ''}`,
    resumeAvailable,
    body: `<main class="blog-collection"><h1>All blog posts</h1>
      ${posts.length ? postList(posts, { includeSummary: true }) : '<p class="blog-empty">No posts yet.</p>'}
      ${pagination(page,totalPages)}
    </main>`,
  });
}
