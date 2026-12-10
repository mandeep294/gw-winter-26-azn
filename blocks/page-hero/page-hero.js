/**
 * page-hero — full-bleed home hero: dimmed banner image with the page title and lede on top.
 * Contract: design/components/page-hero.json
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .page-hero-inner')) return; // EW9: already decorated
  const media = [...block.querySelectorAll('picture, img')]
    .filter((m) => !(m.tagName === 'IMG' && m.closest('picture')));
  const heading = block.querySelector('h1, h2, h3');
  const texts = [...block.querySelectorAll('p, ul, ol')]
    .filter((n) => !n.querySelector('picture, img') && n.textContent.trim());

  const inner = document.createElement('div');
  inner.className = 'page-hero-inner';

  const image = document.createElement('div');
  image.className = 'page-hero-image';
  const [desktop, mobile] = media;
  if (desktop) image.append(wrapNode(desktop, mobile ? 'media-desktop' : 'media-all'));
  if (mobile) image.append(wrapNode(mobile, 'media-mobile'));
  const wide = window.matchMedia('(width >= 768px)').matches;
  const visible = (mobile && !wide) ? mobile : desktop;
  const lcp = visible && (visible.tagName === 'IMG' ? visible : visible.querySelector('img'));
  if (lcp) {
    lcp.loading = 'eager';
    lcp.setAttribute('fetchpriority', 'high');
  }

  const content = document.createElement('div');
  content.className = 'page-hero-content';
  if (heading) content.append(wrapNode(heading, 'page-hero-title'));
  if (texts.length) {
    const desc = document.createElement('div');
    desc.className = 'page-hero-description';
    desc.append(...texts);
    content.append(desc);
  }

  inner.append(image, content);
  block.replaceChildren(inner);
}
