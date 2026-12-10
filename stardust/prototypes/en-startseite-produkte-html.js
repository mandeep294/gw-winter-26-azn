/* en-startseite-produkte-html — tabs (click / arrow keys switch the panel, as the source's cmp-tabs) and the
   sticky tab bar (tabs--sticky: the wrapper is fixed to the top once the page scrolls past it, as observed live). */
(() => {
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('cmp-tabs__tab--active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) { panel.classList.toggle('cmp-tabs__tabpanel--active', on); panel.hidden = !on; }
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length], true);
        if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length], true);
      });
    });
  });
  document.querySelectorAll('.tabs--sticky').forEach((root) => {
    const bar = root.querySelector('.tabs__tablist-wrapper');
    if (!bar) return;
    let top = bar.getBoundingClientRect().top + window.scrollY;
    const update = () => {
      if (!bar.classList.contains('cmp-tabs__tablist--sticky')) top = bar.getBoundingClientRect().top + window.scrollY;
      const stick = window.scrollY > top;
      if (stick !== bar.classList.contains('cmp-tabs__tablist--sticky')) {
        // keep the bar's place in the flow while it is fixed (the page does not jump, as on the source)
        root.style.paddingTop = stick ? `${bar.offsetHeight}px` : '';
        bar.classList.toggle('cmp-tabs__tablist--sticky', stick);
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', () => { bar.classList.remove('cmp-tabs__tablist--sticky'); root.style.paddingTop = ''; update(); });
    update();
  });
})();
