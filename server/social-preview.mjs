import { portfolioShareImage, shareAccent, shareCard, siteName } from '../lib/site-metadata.mjs';
import { escapeHtml } from './blog-markdown.mjs';

export function socialPreviewTags({ title, description, canonical, type = 'website', themeColor = shareAccent }) {
  const properties = {
    'og:site_name': siteName,
    'og:title': title,
    'og:description': description,
    'og:type': type,
    'og:url': canonical,
    'og:image': new URL(portfolioShareImage.url, canonical).href,
    'og:image:type': portfolioShareImage.type,
    'og:image:width': portfolioShareImage.width,
    'og:image:height': portfolioShareImage.height,
    'og:image:alt': portfolioShareImage.alt,
  };
  const openGraph = Object.entries(properties).map(([property, value]) =>
    `<meta property="${property}" content="${escapeHtml(value)}">`,
  ).join('');
  return `${openGraph}<meta name="twitter:card" content="${shareCard}"><meta name="theme-color" content="${escapeHtml(themeColor)}">`;
}
