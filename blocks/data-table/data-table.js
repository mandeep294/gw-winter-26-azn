/**
 * data-table — a genuine data table inside article copy (GOLD stages, treatment groups, criteria).
 * Authoring: one row per table row, one cell per column; rich text (paragraphs, lists, bold) in
 * cells. Variant `header`: the first row is the header row; `indent`: cell paragraphs indented;
 * `equal`: equal column widths.
 * Authored cell content is moved into <td>/<th> elements (EW1).
 * Contract: design/components/data-table.json
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .data-table-scroll')) return; // EW9
  const table = document.createElement('table');
  const head = block.classList.contains('header');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');
  [...block.children].forEach((row, ri) => {
    const tr = document.createElement('tr');
    [...row.children].forEach((cell) => {
      const td = document.createElement(head && ri === 0 ? 'th' : 'td');
      td.append(...cell.childNodes);
      tr.append(td);
    });
    (head && ri === 0 ? thead : tbody).append(tr);
  });
  if (block.classList.contains('equal')) {
    // the source td width="33%" / "50%": a preferred width per column (auto table layout)
    const rowsEls = [...thead.children, ...tbody.children];
    const cols = Math.max(...rowsEls.map((tr) => tr.children.length), 0);
    if (cols) {
      const width = `${Math.floor(100 / cols)}%`;
      rowsEls.forEach((tr) => [...tr.children].forEach((cell) => {
        cell.style.width = width;
      }));
    }
  }
  if (thead.children.length) table.append(thead);
  table.append(tbody);
  const scroll = document.createElement('div');
  scroll.className = 'data-table-scroll';
  scroll.append(table);
  block.replaceChildren(scroll);
}
