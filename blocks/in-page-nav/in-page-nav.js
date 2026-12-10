/**
 * in-page-nav — the article's jump bar (source .text--in-page-nav-hr): bold links between two
 * rules, each item opened by a 2px accent bar; scrolls horizontally when it overflows.
 * Authoring: one row per link — cell 1 the link (`#anchor`), cell 2 (optional) the text of the
 * heading it jumps to. The block gives that heading the anchor's id, so the links work without
 * authored ids.
 * @ew-exempt target cell: the heading text is configuration (the jump target), not displayed copy
 * Contract: design/components/in-page-nav.json
 */
function targetHeading(text) {
  const want = text.replace(/\s+/g, ' ').trim();
  if (!want) return null;
  return [...document.querySelectorAll('main :is(h1, h2, h3, h4, h5, h6)')]
    .find((h) => h.textContent.replace(/\s+/g, ' ').trim() === want) || null;
}

/** decorateButtons turns the authored bold link into a CTA button: restore the plain bold link */
function unbutton(root) {
  root.querySelectorAll('a.button').forEach((a) => {
    const p = a.closest('.button-wrapper');
    if (p) p.classList.remove('button-wrapper');
    a.classList.remove('button', 'primary', 'secondary', 'accent');
    if (!a.className) a.removeAttribute('class');
    if (!a.querySelector('strong')) {
      const strong = document.createElement('strong');
      strong.append(...a.childNodes);
      a.append(strong);
    }
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .in-page-nav-list')) return; // EW9
  unbutton(block);
  const list = document.createElement('ul');
  list.className = 'in-page-nav-list';
  const rows = [...block.children];
  rows.forEach((row) => {
    const [linkCell, targetCell] = row.children;
    if (!linkCell) return;
    const item = document.createElement('li');
    item.className = 'in-page-nav-item';
    item.append(...linkCell.children);
    const a = item.querySelector('a[href^="#"]');
    if (a && targetCell) {
      const id = a.getAttribute('href').slice(1);
      const h = targetHeading(targetCell.textContent);
      if (id && h && !document.getElementById(id)) h.id = id;
    }
    list.append(item);
  });
  const nav = document.createElement('nav');
  nav.className = 'in-page-nav-bar';
  nav.setAttribute('aria-label', 'On this page');
  nav.append(list);
  block.replaceChildren(nav);
}
