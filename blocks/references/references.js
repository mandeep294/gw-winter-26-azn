/**
 * references — the small-print block under an article: abbreviations, the "References:" label,
 * the numbered source list and closing notes (the source's .text--small runs).
 * Authoring: one cell of rich text (paragraphs, lists) in reading order. Each authored element
 * is moved into its own small-print run; consecutive runs are separated by the text gap.
 * Contract: design/components/references.json
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .references-item')) return; // EW9: already decorated
  const nodes = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    if (cell.children.length) nodes.push(...cell.children);
    else if (cell.textContent.trim()) {
      // harness-only fallback: a bare text cell (DA keeps every text in a <p>)
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      nodes.push(p);
    }
  });
  const items = nodes.map((n, i) => {
    const item = document.createElement('div');
    item.className = i === 0 ? 'references-item references-item-first' : 'references-item';
    if (n.matches('ol, ul')) item.classList.add('references-list');
    item.append(n);
    return item;
  });
  block.replaceChildren(...items);
}
