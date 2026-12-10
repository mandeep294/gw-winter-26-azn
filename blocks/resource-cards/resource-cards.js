/**
 * resource-cards — downloadable resources (source .container--3-column-wrap of
 * teaser--image-top-text-bottom.teaser--text-left cards): cover image, title, CTA button.
 * Authoring: one row per card — cell 1 the cover image, cell 2 the title (heading), optional text
 * and the CTA link (bold link = button). Classified by content, never by index; authored nodes are
 * moved into the card wrappers (EW1).
 * Contract: design/components/resource-cards.json
 */
const MEDIA = 'picture, img';

export default function decorate(block) {
  if (block.querySelector(':scope > .resource-card')) return; // EW9
  const cards = [...block.children].map((row) => {
    const card = document.createElement('div');
    card.className = 'resource-card';
    const image = document.createElement('div');
    image.className = 'resource-card-image';
    const content = document.createElement('div');
    content.className = 'resource-card-content';
    [...row.children].forEach((cell) => {
      [...cell.children].forEach((n) => {
        if (n.matches(MEDIA) || (!n.textContent.trim() && n.querySelector(MEDIA))) image.append(n);
        else content.append(n);
      });
    });
    if (image.children.length) card.append(image);
    card.append(content);
    return card;
  });
  block.replaceChildren(...cards);
}
