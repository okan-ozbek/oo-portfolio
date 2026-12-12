import assert from "node:assert/strict";
import { readFile, access, readdir } from "node:fs/promises";
import { resolve, relative, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";
import { portfolioShareImage, siteOrigin } from "../lib/site-metadata.mjs";

// Fail the Docker build instead of shipping a blank or partially exported site.
export async function validateStaticExport(directory) {
  const root = resolve(directory instanceof URL ? fileURLToPath(directory) : directory);
  const html = await readFile(resolve(root, "index.html"), "utf8");
  assert.match(html, /Pixelware.*Okan Can Özbek/);
  assert.match(html, /Selected projects/);
  assert.match(html, /src="\/valley\.webp"/);
  assert.match(html, /id="about-title"/);
  assert.match(html, /Visual Hardware IDE/);
  assert.match(html, /class="project-frame"/);
  assert.match(html, /class="frame-grid"/);
  assert.match(html, /class="frame-grid compact"/);
  assert.match(html, /ITCH Replay Engine[^]*href="\/writing\/itch-replay-engine\.html">Read the blog post/);
  assert.equal((html.match(/class="project"/g) ?? []).length, 3);
  assert.doesNotMatch(html, /market-strip/);
  for (const painting of ["sphere", "library", "bridge"]) {
    assert.ok(html.includes(`src="/${painting}.webp"`), `Missing project painting: ${painting}`);
  }
  assert.match(html, /src="\/gears\.webp"/);
  assert.doesNotMatch(html, /Project 0[2-6]|A space for the next/);
  assert.doesNotMatch(html, /<canvas\b/, "The initial page works without a canvas");
  assert.match(html, /<script[^>]*>import\("\/assets\/[^"\s]+\.js"\)<\/script>/, "Client hydration bundle is required");
  const shareUrl = new URL(portfolioShareImage.url, siteOrigin).href;
  assert.ok(html.includes(`<meta property="og:image" content="${shareUrl}"`), "Social previews require an absolute image URL");
  assert.match(html, /<meta name="twitter:card" content="summary"/);
  const assets = new Set(["/favicon.svg", "/pixelware-logo.svg", "/index.rsc", "/404.html", "/sitemap.xml", "/robots.txt", portfolioShareImage.url]);
  assets.add("/print-grain.svg");
  for (const match of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g)) {
    const url = match[1].split('?')[0];
    // Blog pages are served from live SQLite content by the admin sidecar.
    if (url !== '/blog' && !url.startsWith('/blog/art/') && !url.startsWith('/blog/media/')) assets.add(url);
  }
  for (const match of html.matchAll(/import\("(\/assets\/[^"\s]+\.js)"\)/g)) assets.add(match[1]);
  for (const url of assets) {
    const file = resolve(root, `.${decodeURIComponent(url)}`);
    const path = relative(root, file);
    assert.ok(!path.startsWith("..") && !isAbsolute(path), "Asset must stay inside the static output");
    await access(file);
  }
  const files = await readdir(root, { recursive: true });
  assert.ok(!files.some(file => /(^|[\\/])(?:\.env|\.openai|server)(?:[.\\/]|$)/.test(file)), "Server configuration must not be in the web root");
  return { html, assets };
}
