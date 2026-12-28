import { createElement as h, Fragment } from 'react';

const email = 'mailto:o.ozbek@pixelware.nl';
const github = 'https://github.com/okan-ozbek';
const linkedin = 'https://linkedin.com/in/oo-dev';
const themeIcon = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

export function SiteHeader({ home = false } = {}) {
  const wordmark = [
    h('span', { className: 'site-logo', 'aria-hidden': true, key: 'logo' }),
    h('span', { key: 'name' }, 'Pixelware'),
  ];
  return h('header', { className: 'site-masthead' },
    home
      ? h('h1', { className: 'site-wordmark' }, wordmark)
      : h('a', { className: 'site-wordmark', href: '/', 'aria-label': 'Pixelware, home' }, wordmark),
    h('button', { type: 'button', className: 'theme-toggle', 'data-theme-toggle': '' },
      h('span', { className: 'theme-light-option' },
        h('svg', themeIcon,
          h('circle', { cx: 12, cy: 12, r: 4 }),
          h('path', { d: 'M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42' })),
        h('span', { className: 'theme-action-label' }, 'Light mode')),
      h('span', { className: 'theme-dark-option' },
        h('svg', themeIcon, h('path', { d: 'M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z' })),
        h('span', { className: 'theme-action-label' }, 'Dark mode'))));
}

export function ContactLinks({ resumeAvailable = false } = {}) {
  return h(Fragment, null,
    resumeAvailable && h('a', { href: '/resume.pdf', download: true }, 'Resume'),
    h('a', { href: github, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub'),
    h('a', { href: linkedin, target: '_blank', rel: 'noopener noreferrer' }, 'LinkedIn'),
    h('a', { href: email }, 'Email'));
}

export function SiteFooter({ resumeAvailable = false } = {}) {
  return h('footer', { className: 'site-footer', id: 'contact' },
    h(ContactLinks, { resumeAvailable }));
}
