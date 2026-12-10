/**
 * approval-code — the revision id / approval code line, placed below the footer as on the source.
 * Contract: design/components/approval-code.json
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .approval-code-text')) return; // EW9
  const text = document.createElement('div');
  text.className = 'approval-code-text';
  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  if (nodes.length) text.append(...nodes);
  else {
    // harness-only fallback: a bare text cell (DA content always carries a <p>)
    const cell = block.querySelector(':scope > div > div');
    if (cell) {
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      text.append(p);
    }
  }
  block.replaceChildren(text);
}
