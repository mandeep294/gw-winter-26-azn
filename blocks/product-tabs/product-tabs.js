/**
 * product-tabs — the listing's therapy-area tabs. One row per tab label; the panels are the
 * sections that follow the block's section with the section style `tab-panel`, in order.
 * The tab bar sticks to the top of the viewport once the page scrolls past it
 * (source tabs--sticky).
 * Contract: design/components/product-tabs.json
 */

function panelSections(block, count) {
  const panels = [];
  let next = block.closest('.section')?.nextElementSibling;
  while (next && panels.length < count && next.classList.contains('tab-panel')) {
    panels.push(next);
    next = next.nextElementSibling;
  }
  return panels;
}

function select(tabs, panels, index, focus) {
  tabs.forEach((tab, i) => {
    const on = i === index;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    if (panels[i]) panels[i].hidden = !on;
  });
  if (focus) tabs[index].focus();
}

function stickyBar(block, bar) {
  let top = 0;
  const measure = () => {
    if (bar.classList.contains('is-sticky')) return;
    top = bar.getBoundingClientRect().top + window.scrollY;
  };
  const update = () => {
    measure();
    const stick = window.scrollY > top;
    if (stick !== bar.classList.contains('is-sticky')) {
      // keep the bar's place in the flow while it is fixed (no page jump, as on the source)
      block.style.paddingTop = stick ? `${bar.offsetHeight}px` : '';
      bar.classList.toggle('is-sticky', stick);
    }
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', () => {
    bar.classList.remove('is-sticky');
    block.style.paddingTop = '';
    update();
  });
  update();
}

export default function decorate(block) {
  if (block.querySelector(':scope > .product-tabs-bar')) return; // EW9: already decorated
  const cells = [...block.querySelectorAll(':scope > div > div')].filter((c) => c.textContent.trim());
  const panels = panelSections(block, cells.length);

  const bar = document.createElement('div');
  bar.className = 'product-tabs-bar';
  const list = document.createElement('ol');
  list.className = 'product-tabs-list';
  list.setAttribute('role', 'tablist');

  const tabs = cells.map((cell, i) => {
    const tab = document.createElement('li');
    tab.className = 'product-tabs-tab';
    tab.id = `product-tab-${i + 1}`;
    tab.setAttribute('role', 'tab');
    const label = cell.querySelector('p') ? [...cell.children] : [...cell.childNodes];
    tab.append(...label);
    const panel = panels[i];
    if (panel) {
      panel.id = panel.id || `product-tabpanel-${i + 1}`;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      tab.setAttribute('aria-controls', panel.id);
    }
    list.append(tab);
    return tab;
  });

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tabs, panels, i));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') select(tabs, panels, (i + 1) % tabs.length, true);
      if (e.key === 'ArrowLeft') select(tabs, panels, (i - 1 + tabs.length) % tabs.length, true);
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select(tabs, panels, i);
      }
    });
  });

  bar.append(list);
  block.replaceChildren(bar);
  if (tabs.length) select(tabs, panels, 0);
  stickyBar(block, bar);
}
