/**
 * product-cards — protected product teasers: a blurred card (image, name, indications, CTA) under a
 * sign-in overlay that carries the product's name, generic name and its Learn more / Login link.
 * One row per card: [desktop image, mobile image] · [heading, indications, CTA] · [overlay text].
 * Contract: design/components/product-cards.json
 */

const MEDIA = 'picture, img';

function mediaOf(n) {
  if (n.matches('picture')) return n;
  if (n.matches('img')) return n.closest('picture') || n;
  return n.querySelector('picture') || n.querySelector('img');
}

function div(className) {
  const d = document.createElement('div');
  d.className = className;
  return d;
}

function isCta(p) {
  const a = p.querySelector('a');
  return p.tagName === 'P' && a && p.textContent.trim() === a.textContent.trim();
}

function decorateCard(row) {
  const cells = [...row.children];
  const media = [...row.querySelectorAll(MEDIA)]
    .filter((m) => !(m.tagName === 'IMG' && m.closest('picture')))
    .map(mediaOf);
  const headCell = cells.find((c) => c.querySelector('h1, h2, h3, h4, h5, h6'));
  const textCells = cells.filter((c) => !c.querySelector(MEDIA) && c.textContent.trim());
  const headAt = cells.indexOf(headCell);
  const overlayCell = textCells.find((c) => c !== headCell && cells.indexOf(c) > headAt);

  const card = div('product-card');
  const teaser = div('product-card-teaser');
  const image = div('product-card-image');
  const [desktop, mobile] = media;
  const href = headCell?.querySelector('a')?.getAttribute('href');
  if (desktop) {
    const w = div(mobile ? 'media-desktop' : 'media-all');
    w.append(desktop);
    image.append(w);
  }
  if (mobile) {
    const w = document.createElement(href ? 'a' : 'div');
    w.className = 'media-mobile';
    if (href) {
      w.href = href;
      w.tabIndex = -1;
      w.setAttribute('aria-disabled', 'true');
    }
    w.append(mobile);
    image.append(w);
  }
  if (image.children.length) teaser.append(image);

  const content = div('product-card-content');
  if (headCell) {
    const nodes = [...headCell.children];
    const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
    const ctas = nodes.filter((n) => n !== heading && isCta(n));
    const rest = nodes.filter((n) => n !== heading && !ctas.includes(n));
    if (heading) {
      const t = div('product-card-title');
      t.append(heading);
      content.append(t);
    }
    if (rest.length) {
      const d = div('product-card-description');
      d.append(...rest);
      content.append(d);
    }
    if (ctas.length) {
      const a = div('product-card-action');
      a.append(...ctas);
      content.append(a);
    }
  }
  teaser.append(content);
  // the teaser sits under the sign-in overlay: not reachable by keyboard, as on the source
  teaser.querySelectorAll('a').forEach((a) => {
    a.tabIndex = -1;
    a.setAttribute('aria-disabled', 'true');
  });
  card.append(teaser);

  if (overlayCell) {
    const overlay = div('product-card-overlay');
    const inner = div('product-card-overlay-content');
    const text = div('product-card-overlay-text');
    if (overlayCell.querySelector(':scope > :is(p, ul, ol, h2, h3, h4, h5, h6)')) {
      text.append(...overlayCell.childNodes);
    } else {
      // a single paragraph reaches the block unwrapped (bare text, <br>, <a>): keep it a paragraph
      const para = document.createElement('p');
      para.append(...overlayCell.childNodes);
      text.append(para);
    }
    inner.append(text);
    overlay.append(inner);
    card.append(overlay);
  }

  // leftovers (anything not consumed above) stay in the card, after the overlay
  // (empty wrappers left behind by moved pictures are not content and are skipped)
  cells.forEach((c) => {
    const rest = [...c.children].filter((n) => n.textContent.trim() || n.querySelector(MEDIA));
    if (rest.length) card.append(...rest);
  });
  return card;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .product-card')) return; // EW9: already decorated
  const rows = [...block.children];
  block.replaceChildren(...rows.map(decorateCard));
}
