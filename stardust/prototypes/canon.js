/* myAstraZeneca CH replica — shared chrome behaviour.
   Mega menu (desktop click panels, mobile drill-down with Back), mobile menu toggle, search toggle.
   The search field is inert (no search backend — dynamics disposition). */
(() => {
  const header = document.querySelector('.cmp-experiencefragment--customMenu');
  if (!header) return;
  const nav = header.querySelector('.cmp-megamenu');
  const overlay = nav?.parentElement;
  const burger = header.querySelector('.megamenu-hamburger-box');
  const mobile = window.matchMedia('(max-width: 1023px)');
  const triggerOf = (li) => li.querySelector(':scope > .cmp-megamenu__toggle, :scope > button.cmp-megamenu__content');

  const close = (li) => {
    [li, ...li.querySelectorAll('.cmp-megamenu__item.open')].forEach((item) => {
      item.classList.remove('open');
      triggerOf(item)?.setAttribute('aria-expanded', 'false');
    });
  };
  const closeAll = () => nav?.querySelectorAll(':scope .cmp-megamenu__item--level-0.open').forEach(close);

  nav?.querySelectorAll('.cmp-megamenu__item').forEach((li) => {
    const trigger = triggerOf(li);
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !li.classList.contains('open');
      [...li.parentElement.children].forEach((sib) => { if (sib !== li && sib.classList.contains('open')) close(sib); });
      if (open) { li.classList.add('open'); trigger.setAttribute('aria-expanded', 'true'); } else close(li);
    });
    li.querySelector(':scope > .cmp-megamenu-back_button')?.addEventListener('click', (e) => {
      e.stopPropagation();
      close(li);
      trigger.focus();
    });
  });

  const setMobileMenu = (open) => {
    if (!burger || !nav) return;
    burger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('show', open);
    document.body.classList.toggle('menu-open', open);
    if (open) {
      nav.style.setProperty('--menu-top', `${header.getBoundingClientRect().bottom}px`);
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Mobile Navigation Menu');
    } else {
      closeAll();
      ['role', 'aria-modal', 'aria-label'].forEach((a) => overlay.removeAttribute(a));
    }
  };
  burger?.addEventListener('click', (e) => {
    e.stopPropagation();
    setMobileMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  mobile.addEventListener('change', () => { setMobileMenu(false); closeAll(); });

  /* search toggle */
  const box = header.querySelector('.searchbox');
  const toggle = box?.querySelector('.searchbox__toggle');
  const input = box?.querySelector('.searchbox__input');
  const closeSearch = () => {
    if (!box) return;
    box.classList.remove('searchbox-enabled');
    toggle.setAttribute('aria-expanded', 'false');
    input.tabIndex = -1;
  };
  toggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !box.classList.contains('searchbox-enabled');
    box.classList.toggle('searchbox-enabled', open);
    toggle.setAttribute('aria-expanded', String(open));
    input.tabIndex = open ? 0 : -1;
    if (open) input.focus();
  });

  document.addEventListener('click', (e) => {
    if (box && !box.contains(e.target)) closeSearch();
    if (!header.contains(e.target)) { closeAll(); if (mobile.matches) setMobileMenu(false); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openLis = nav ? [...nav.querySelectorAll('.cmp-megamenu__item.open')] : [];
    const deepest = openLis[openLis.length - 1];
    if (box?.classList.contains('searchbox-enabled')) { closeSearch(); toggle.focus(); return; }
    if (burger?.getAttribute('aria-expanded') === 'true') { setMobileMenu(false); burger.focus(); return; }
    if (deepest) {
      const top = deepest.closest('.cmp-megamenu__item--level-0');
      close(top);
      triggerOf(top)?.focus();
    }
  });
})();
