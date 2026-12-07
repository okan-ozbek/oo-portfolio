import { createElement as h } from 'react';

export const siteContact = { label: 'Contact', email: 'o.ozbek@pixelware.nl', github: 'https://github.com/okan-ozbek' };

// The same component renders in the hydrated homepage and server-rendered blog.
export function SiteFooter({ resumeAvailable = false, frame = false } = {}) {
  return h('footer', { className: `site-footer${frame ? ' site-frame' : ''}` },
    h('p', { className: 'mono' }, `© ${new Date().getFullYear()} PIXELWARE`),
    h('div', { className: 'footer-links' },
      resumeAvailable && h('a', { href: '/resume.pdf', download: true }, 'Resume PDF'),
      h('a', { href: siteContact.github, target: '_blank', rel: 'noreferrer' }, 'GitHub'),
      h('a', { href: `mailto:${siteContact.email}` }, 'Email')));
}
