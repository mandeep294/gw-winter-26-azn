import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * header — source chrome: language bar, logo, mega menu, Login, search toggle.
 * Contract: design/components/header.json
 * @ew-exempt search placeholder — derived from the authored search label, which is moved
 *   into a visually hidden label (still editable)
  */

const DESKTOP = window.matchMedia('(width >= 1024px)');
let panelSeq = 0;

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function glyph(name) {
  return el('span', `glyph glyph-${name}`, { 'aria-hidden': 'true' });
}

function backButton() {
  const b = el('button', 'megamenu-back', { type: 'button' });
  b.append(glyph('arrow-left'), document.createTextNode('Back'));
  return b;
}

/** unwrap the <p> the delivery pipeline puts around list-item labels (#98) */
function unwrapListParagraphs(list) {
  list.querySelectorAll('li > p').forEach((p) => p.replaceWith(...p.childNodes));
}

/** a pseudo-button that hosts authored label nodes (EW7: never a <button>) */
function makeTrigger(li, sub, className, arrow) {
  const trigger = el(className === 'megamenu-toggle' ? 'span' : 'div', className, {
    role: 'button',
    tabindex: '0',
    'aria-expanded': 'false',
  });
  const label = [];
  let node = li.firstChild;
  while (node && node !== sub) {
    // whitespace-only formatting nodes of the delivered markup would widen the label box
    if (node.nodeType !== 3 || node.textContent.trim()) label.push(node);
    node = node.nextSibling;
  }
  if (className === 'megamenu-toggle') {
    const span = el('span', 'megamenu-label');
    span.append(...label);
    trigger.append(span);
  } else {
    trigger.append(...label);
  }
  trigger.append(document.createTextNode(' '), glyph(arrow));
  return trigger;
}

function decorateItem(li, depth) {
  const sub = li.querySelector(':scope > ul');
  if (!sub) {
    const link = li.querySelector(':scope > a');
    if (depth === 0) li.className = 'megamenu-item level-0';
    else {
      if (link) link.classList.add('megamenu-content');
      if (depth === 1) li.className = 'megamenu-item level-1 megamenu-viewall';
    }
    return;
  }
  li.className = `megamenu-item level-${depth}`;
  if (depth === 0) {
    panelSeq += 1;
    const id = `mm-${panelSeq}`;
    const trigger = makeTrigger(li, sub, 'megamenu-toggle', 'arrow-down');
    trigger.setAttribute('aria-controls', id);
    sub.id = id;
    sub.className = 'megamenu-panel';
    li.prepend(backButton(), trigger);
  } else {
    const trigger = makeTrigger(li, sub, 'megamenu-content', 'arrow-right');
    sub.className = depth === 1 ? 'megamenu-sub' : 'megamenu-sub megamenu-sub-l3';
    li.prepend(backButton(), trigger);
  }
  [...sub.children].forEach((child) => decorateItem(child, depth + 1));
}

function triggerOf(li) {
  return li.querySelector(':scope > .megamenu-toggle, :scope > .megamenu-content[role="button"]');
}

function bindMenu(nav, overlay, burger) {
  const close = (li) => {
    [li, ...li.querySelectorAll('.megamenu-item.open')].forEach((item) => {
      item.classList.remove('open');
      triggerOf(item)?.setAttribute('aria-expanded', 'false');
    });
  };
  const closeAll = () => nav.querySelectorAll('.level-0.open').forEach(close);

  nav.querySelectorAll('.megamenu-item').forEach((li) => {
    const trigger = triggerOf(li);
    if (!trigger) return;
    const toggle = (e) => {
      e.stopPropagation();
      const open = !li.classList.contains('open');
      [...li.parentElement.children].forEach((sib) => {
        if (sib !== li && sib.classList.contains('open')) close(sib);
      });
      if (open) {
        li.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      } else close(li);
    };
    trigger.addEventListener('click', toggle);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle(e);
      }
    });
    li.querySelector(':scope > .megamenu-back')?.addEventListener('click', (e) => {
      e.stopPropagation();
      close(li);
      trigger.focus();
    });
  });

  const setMobileMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('show', open);
    document.body.classList.toggle('menu-open', open);
    if (open) {
      const headerBar = nav.closest('.header-bar');
      nav.style.setProperty('--menu-top', `${headerBar.getBoundingClientRect().bottom}px`);
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Mobile Navigation Menu');
    } else {
      closeAll();
      ['role', 'aria-modal', 'aria-label'].forEach((a) => overlay.removeAttribute(a));
    }
  };
  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    setMobileMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  DESKTOP.addEventListener('change', () => {
    setMobileMenu(false);
    closeAll();
  });
  return { close, closeAll, setMobileMenu };
}

function buildSearch(labelNodes) {
  const box = el('div', 'searchbox', { role: 'search' });
  const form = el('form', 'searchbox-field', { action: '#' });
  form.addEventListener('submit', (e) => e.preventDefault());
  const toggle = el('button', 'searchbox-toggle', {
    type: 'button',
    'aria-expanded': 'false',
    'aria-controls': 'search-text-box',
  });
  const icon = glyph('search');
  icon.classList.add('searchbox-icon');
  toggle.append(icon);
  const label = el('div', 'sr-only', { id: 'search-label' });
  label.append(...labelNodes);
  // the placeholder and aria-label derive from the authored label, which stays in the DOM
  const name = label.textContent.trim();
  toggle.setAttribute('aria-label', name);
  const input = el('input', 'searchbox-input', {
    id: 'search-text-box',
    type: 'text',
    placeholder: name,
    tabindex: '-1',
    'aria-labelledby': 'search-label',
  });
  form.append(toggle, label, input);
  box.append(form);

  const closeSearch = () => {
    box.classList.remove('searchbox-enabled');
    toggle.setAttribute('aria-expanded', 'false');
    input.tabIndex = -1;
  };
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !box.classList.contains('searchbox-enabled');
    box.classList.toggle('searchbox-enabled', open);
    toggle.setAttribute('aria-expanded', String(open));
    input.tabIndex = open ? 0 : -1;
    if (open) input.focus();
  });
  return { box, toggle, closeSearch };
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;

  const sections = [...fragment.querySelectorAll(':scope > .section')]
    .filter((s) => !(s.children.length === 1 && s.querySelector(':scope > .metadata-wrapper')));
  const [langSec, brandSec, navSec, toolsSec] = sections;

  // 1. language bar
  const langBar = el('div', 'languagenavigation');
  const langNav = el('nav', 'langnav', { 'aria-label': 'Language' });
  const langList = langSec?.querySelector('ul');
  if (langList) {
    unwrapListParagraphs(langList);
    const lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    langList.querySelectorAll('a').forEach((a) => {
      const code = a.textContent.trim().toLowerCase();
      a.setAttribute('hreflang', code);
      if (code === lang) {
        a.setAttribute('aria-current', 'page');
        a.closest('li').classList.add('active');
      } else a.setAttribute('lang', code);
    });
    langNav.append(langList);
  }
  langBar.append(langNav);

  // 2. header row
  const bar = el('div', 'header-bar experiencefragment cmp-experiencefragment--customMenu');
  const inner = el('div', 'header-inner');

  const logo = el('div', 'header-logo');
  const media = brandSec?.querySelector('picture, img');
  let logoLink = brandSec?.querySelector('a');
  if (!logoLink) logoLink = el('a', '', { href: '/' });
  if (media && !logoLink.contains(media)) logoLink.append(media);
  logo.append(logoLink);

  const megaMenu = el('div', 'mega-menu');
  const menuHeader = el('div', 'megamenu-header');
  const overlay = el('div', 'megamenu-overlay', { id: 'megamenu-mobile' });
  const nav = el('nav', 'megamenu', { id: 'megamenu', 'aria-label': 'primary' });
  const navList = navSec?.querySelector('ul');
  if (navList) {
    unwrapListParagraphs(navList);
    navList.className = 'megamenu-bar';
    [...navList.children].forEach((li) => decorateItem(li, 0));
    nav.append(navList);
  }
  overlay.append(nav);
  const burger = el('button', 'megamenu-hamburger-box', {
    type: 'button',
    'aria-label': 'Mobile Navigation Menu',
    'aria-expanded': 'false',
    'aria-controls': 'megamenu-mobile',
  });
  burger.append(
    el('span', 'megamenu-hamburger megamenu-hamburger-top'),
    el('span', 'megamenu-hamburger megamenu-hamburger-bottom'),
  );
  menuHeader.append(overlay, burger);
  megaMenu.append(menuHeader);

  const tools = el('div', 'header-tools');
  const toolParas = toolsSec ? [...toolsSec.querySelectorAll('p')] : [];
  const loginP = toolParas.find((p) => p.querySelector('a'));
  const searchP = toolParas.find((p) => !p.querySelector('a'));
  if (loginP) {
    const login = el('div', 'header-login');
    const a = loginP.querySelector('a');
    a.id = 'loginHeader';
    a.classList.remove('button', 'primary', 'secondary');
    if (!a.querySelector('.cmp-button__text')) {
      const label = el('span', 'cmp-button__text');
      label.append(...a.childNodes);
      a.append(label);
    }
    loginP.className = '';
    login.append(loginP);
    tools.append(login);
  }
  const search = buildSearch(searchP ? [searchP] : []);
  tools.append(search.box);

  inner.append(logo, megaMenu, tools);
  bar.append(inner);

  block.replaceChildren(langBar, bar);

  const menu = bindMenu(nav, overlay, burger);
  document.addEventListener('click', (e) => {
    if (!search.box.contains(e.target)) search.closeSearch();
    if (!bar.contains(e.target)) {
      menu.closeAll();
      if (!DESKTOP.matches) menu.setMobileMenu(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openLis = [...nav.querySelectorAll('.megamenu-item.open')];
    const deepest = openLis[openLis.length - 1];
    if (search.box.classList.contains('searchbox-enabled')) {
      search.closeSearch();
      search.toggle.focus();
      return;
    }
    if (burger.getAttribute('aria-expanded') === 'true') {
      menu.setMobileMenu(false);
      burger.focus();
      return;
    }
    if (deepest) {
      const top = deepest.closest('.level-0');
      menu.close(top);
      triggerOf(top)?.focus();
    }
  });
}
