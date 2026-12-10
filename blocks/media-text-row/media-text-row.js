/**
 * media-text-row — image beside a heading and rich text (the source's teaser--text-left /
 * teaser--text-image rows). Image left by default; variant `image-right` swaps the sides.
 * Spacing variants (the source's container classes): `space-md` (20/40 above and below),
 * `desktop-space` (20 above and below from 768), `desktop-space-md` (40 from 768).
 *
 * Authoring, classified by content (never by row index):
 * - a row holding an image starts a media-text item: its first image is the desktop crop, a
 *   second image the mobile crop; the text of that row (heading, paragraphs, lists) is the item's
 *   content;
 * - a row with text only and no image continues below as full-width text (the source runs a
 *   paragraph on under the last row inside the same container).
 * Authored nodes are moved into the layout wrappers (EW1).
 * Contract: design/components/media-text-row.json
 */

const MEDIA = 'picture, img';
const HEADING = 'h1, h2, h3, h4, h5, h6';

function mediaOf(n) {
  if (n.matches('picture')) return n;
  if (n.matches('img')) return n.closest('picture') || n;
  return n.querySelector('picture') || n.querySelector('img');
}

function isMedia(n) {
  return n.matches(MEDIA) || (!n.textContent.trim() && !!n.querySelector(MEDIA));
}

/** the authored elements of a row, in order; a <p> holding media and text is split (harness) */
function collect(row) {
  const out = [];
  row.querySelectorAll(':scope > div').forEach((cell) => {
    [...cell.children].forEach((child) => {
      if (child.tagName === 'P' && child.querySelector(MEDIA)) {
        // DA folds the images of one cell (desktop + mobile crop) into one <p>: take each
        [...child.childNodes].forEach((n) => {
          if (n.nodeType === 1 && n.matches('br')) return;
          if (n.nodeType === 1) out.push(n);
          else if (n.textContent.trim()) {
            const p = document.createElement('p');
            p.append(n);
            out.push(p);
          }
        });
      } else out.push(child);
    });
    if (!cell.children.length && cell.textContent.trim()) {
      // harness-only fallback: a bare text cell (DA keeps every text in a <p>)
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

function buildItem(nodes) {
  const item = document.createElement('div');
  item.className = 'media-text-row-item';
  const image = document.createElement('div');
  image.className = 'media-text-row-image';
  const media = nodes.filter(isMedia).map(mediaOf);
  media.forEach((m, i) => {
    const w = document.createElement('div');
    if (media.length > 1) w.className = i === 0 ? 'media-desktop' : 'media-mobile';
    else w.className = 'media-all';
    w.append(m);
    image.append(w);
  });
  const content = document.createElement('div');
  content.className = 'media-text-row-content';
  const body = document.createElement('div');
  body.className = 'media-text-row-body';
  nodes.filter((n) => !isMedia(n)).forEach((n) => {
    if (n.matches(HEADING) && !content.querySelector('.media-text-row-title') && !body.children.length) {
      const t = document.createElement('div');
      t.className = 'media-text-row-title';
      t.append(n);
      content.append(t);
    } else body.append(n);
  });
  if (body.children.length) content.append(body);
  if (image.children.length) item.append(image);
  item.append(content);
  return item;
}

function buildText(nodes) {
  const text = document.createElement('div');
  text.className = 'media-text-row-text';
  text.append(...nodes);
  return text;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .media-text-row-item, :scope > .media-text-row-text')) return; // EW9
  const parts = [];
  [...block.children].forEach((row) => {
    const nodes = collect(row);
    if (!nodes.length) return;
    if (nodes.some(isMedia)) parts.push(buildItem(nodes));
    else {
      const prev = parts[parts.length - 1];
      if (prev && prev.classList.contains('media-text-row-text')) prev.append(...nodes);
      else parts.push(buildText(nodes));
    }
  });
  block.replaceChildren(...parts);
}
