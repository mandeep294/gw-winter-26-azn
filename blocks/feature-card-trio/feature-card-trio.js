/**
 * feature-card-trio — image-top therapy-area cards, three in a row from 768px.
 * Contract: design/components/feature-card-trio.json
 */

const MEDIA = 'picture, img';
const HEADING = 'h1, h2, h3, h4, h5, h6';

/** the authored content elements of a container, in order (wrapTextNodes-safe, #104) */
function collect(container) {
  const out = [];
  container.querySelectorAll(':scope > div').forEach((cell) => {
    [...cell.children].forEach((child) => {
      if (child.tagName === 'P' && child.querySelector(MEDIA)) {
        // a media-led cell folded into one <p>: take the media and any text after it
        [...child.childNodes].forEach((n) => {
          if (n.nodeType === 1 && (n.matches(MEDIA) || n.querySelector(MEDIA))) out.push(n);
          else if (n.nodeType === 1) out.push(n);
          else if (n.textContent.trim()) {
            // harness-only fallback: DA keeps every text in a <p>
            const p = document.createElement('p');
            p.append(n);
            out.push(p);
          }
        });
      } else out.push(child);
    });
  });
  return out;
}

function isMedia(n) {
  return n.matches(MEDIA) || (!n.textContent.trim() && n.querySelector(MEDIA));
}

function mediaOf(n) {
  if (n.matches('picture')) return n;
  if (n.matches('img')) return n.closest('picture') || n;
  return n.querySelector('picture') || n.querySelector('img');
}

function segment(block) {
  const rows = [...block.children];
  const rowsWithHeading = rows.filter((r) => r.querySelector(HEADING));
  if (rowsWithHeading.length >= 2) return rowsWithHeading.map((r) => collect(r));
  const nodes = rows.flatMap((r) => collect(r));
  const tags = nodes.filter((n) => n.matches(HEADING)).map((n) => n.tagName);
  const counts = tags.reduce((m, t) => ({ ...m, [t]: (m[t] || 0) + 1 }), {});
  const cardTag = Object.keys(counts).sort((x, y) => counts[y] - counts[x])[0];
  const groups = [];
  let pendingMedia = [];
  let current = null;
  nodes.forEach((n) => {
    if (isMedia(n)) {
      if (current && current.some((c) => c.matches(HEADING))) {
        pendingMedia.push(n);
        current = null;
      } else if (current) current.push(n);
      else pendingMedia.push(n);
      return;
    }
    if (n.tagName === cardTag || !current) {
      current = [...pendingMedia, n];
      pendingMedia = [];
      groups.push(current);
    } else current.push(n);
  });
  return groups;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .card')) return; // EW9: already decorated
  const groups = segment(block);
  const cards = groups.map((nodes) => {
    const card = document.createElement('div');
    card.className = 'card';
    const image = document.createElement('div');
    image.className = 'card-image';
    const content = document.createElement('div');
    content.className = 'card-content';
    const desc = document.createElement('div');
    desc.className = 'card-description';
    const media = nodes.filter(isMedia).map(mediaOf);
    media.forEach((m, i) => {
      const w = document.createElement('div');
      if (media.length > 1) w.className = i === 0 ? 'media-desktop' : 'media-mobile';
      else w.className = 'media-all';
      w.append(m);
      image.append(w);
    });
    nodes.filter((n) => !isMedia(n)).forEach((n) => {
      if (n.matches(HEADING) && !content.querySelector('.card-title')) {
        const t = document.createElement('div');
        t.className = 'card-title';
        t.append(n);
        content.append(t);
      } else desc.append(n);
    });
    content.append(desc);
    if (image.children.length) card.append(image);
    card.append(content);
    return card;
  });
  block.replaceChildren(...cards);
}
