/**
 * accordion — FAQ items (source .accordion--headings-fixed-width): a heading row with a chevron,
 * the answer panel collapsed at rest.
 * Authoring: one row per item — cell 1 the question (a heading), cell 2 the answer (rich text).
 * The authored heading and answer are moved into the item wrappers (EW1); the toggle is a separate
 * text-less button stretched over the header (EW7), labelled by the heading.
 * Contract: design/components/accordion.json
 */
let seq = 0;

export default function decorate(block) {
  if (block.querySelector(':scope > .accordion-item')) return; // EW9
  const items = [...block.children].map((row) => {
    seq += 1;
    const [q, a] = row.children;
    const item = document.createElement('div');
    item.className = 'accordion-item';
    const header = document.createElement('div');
    header.className = 'accordion-header';
    const title = document.createElement('div');
    title.className = 'accordion-title';
    if (q) title.append(...q.childNodes);
    const heading = title.querySelector('h1, h2, h3, h4, h5, h6');
    const hid = `accordion-${seq}-title`;
    if (heading && !heading.id) heading.id = hid;
    const panel = document.createElement('div');
    panel.className = 'accordion-panel';
    panel.id = `accordion-${seq}-panel`;
    panel.hidden = true;
    panel.setAttribute('role', 'region');
    if (a) panel.append(...a.childNodes);
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'accordion-toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', panel.id);
    toggle.setAttribute('aria-labelledby', heading ? heading.id : hid);
    const icon = document.createElement('span');
    icon.className = 'accordion-icon glyph glyph-arrow-right';
    icon.setAttribute('aria-hidden', 'true');
    toggle.append(icon);
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      item.classList.toggle('is-open', open);
    });
    header.append(title, toggle);
    item.append(header, panel);
    return item;
  });
  block.replaceChildren(...items);
}
