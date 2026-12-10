/**
 * product-info-cta-band — text + CTA beside an image (image on top on mobile, right on desktop).
 * Contract: design/components/product-info-cta-band.json
 */

const MEDIA = 'picture, img';

function mediaOf(n) {
  if (n.matches('picture')) return n;
  if (n.matches('img')) return n.closest('picture') || n;
  return n.querySelector('picture') || n.querySelector('img');
}

export default function decorate(block) {
  if (block.querySelector(':scope > .cta-band-image, :scope > .cta-band-content')) return; // EW9
  const media = [...block.querySelectorAll(MEDIA)]
    .filter((m) => !(m.tagName === 'IMG' && m.closest('picture')))
    .map(mediaOf);
  const paras = [...block.querySelectorAll('p, ul, ol, h2, h3, h4')]
    .filter((n) => !n.querySelector(MEDIA) && n.textContent.trim());
  const ctas = paras.filter((p) => p.tagName === 'P' && p.querySelector('a')
    && p.textContent.trim() === p.querySelector('a').textContent.trim());
  const texts = paras.filter((p) => !ctas.includes(p));

  const image = document.createElement('div');
  image.className = 'cta-band-image';
  const [desktop, mobile] = media;
  if (desktop) {
    const w = document.createElement('div');
    w.className = mobile ? 'media-desktop' : 'media-all';
    w.append(desktop);
    image.append(w);
  }
  if (mobile) {
    const href = ctas[0]?.querySelector('a')?.href;
    const w = document.createElement(href ? 'a' : 'div');
    w.className = 'media-mobile';
    if (href) {
      w.href = href;
      w.tabIndex = -1;
      w.setAttribute('aria-hidden', 'true');
    }
    w.append(mobile);
    image.append(w);
  }

  const content = document.createElement('div');
  content.className = 'cta-band-content';
  if (texts.length) {
    const desc = document.createElement('div');
    desc.className = 'cta-band-description';
    desc.append(...texts);
    content.append(desc);
  }
  if (ctas.length) {
    const action = document.createElement('div');
    action.className = 'cta-band-action';
    action.append(...ctas);
    content.append(action);
  }

  const parts = [];
  if (image.children.length) parts.push(image);
  parts.push(content);
  block.replaceChildren(...parts);
}
