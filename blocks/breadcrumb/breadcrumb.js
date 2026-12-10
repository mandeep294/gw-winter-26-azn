/**
 * breadcrumb — the source's trail between the header and the content (authored as one list).
 * Contract: design/components/breadcrumb.json
 */
export default function decorate(block) {
  if (block.querySelector(':scope > nav')) return; // EW9: already decorated
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Breadcrumb');
  const list = block.querySelector('ul, ol');
  if (list) {
    const items = [...list.querySelectorAll(':scope > li')];
    const current = items[items.length - 1];
    if (current && !current.querySelector('a')) current.setAttribute('aria-current', 'page');
    nav.append(list);
  } else {
    // authored as paragraphs: keep every node, in order
    nav.append(...block.querySelectorAll('p'));
  }
  block.replaceChildren(nav);
}
