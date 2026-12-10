/**
 * back-to-top — the right-aligned "Back to top" link between article chapters
 * (source .text--right.text--link-color-title-2).
 * Authoring: one cell holding the link paragraph (href `#top`). The authored paragraph is moved
 * into the alignment wrapper; a `#top` link scrolls to the page top.
 * Contract: design/components/back-to-top.json
 */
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
  if (block.querySelector(':scope > .back-to-top-link')) return; // EW9
  unbutton(block);
  const wrap = document.createElement('div');
  wrap.className = 'back-to-top-link';
  block.querySelectorAll(':scope > div > div').forEach((cell) => wrap.append(...cell.children));
  block.replaceChildren(wrap);
  wrap.querySelectorAll('a[href="#top"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}
