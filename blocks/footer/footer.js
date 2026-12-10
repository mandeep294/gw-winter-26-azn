import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * footer — brand column (logo + audience note) and two link columns.
 * Contract: design/components/footer.json
 */

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

/** external links open in a new tab, as on the source (the cookie policy opens in place) */
function markExternal(a) {
  try {
    const url = new URL(a.href, window.location);
    const external = /^https?:$/.test(url.protocol) && url.host !== window.location.host;
    if (external && !url.host.includes('cookiereports')) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  } catch { /* keep the link as authored */ }
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;

  const sections = [...fragment.querySelectorAll(':scope > .section')]
    .filter((s) => !(s.children.length === 1 && s.querySelector(':scope > .metadata-wrapper')));
  const [brandSec, ...linkSecs] = sections;

  const root = el('div', 'footer-root experiencefragment cmp-experiencefragment--footerSocial');
  const inner = el('div', 'footer-inner');

  const brand = el('div', 'footer-col footer-brand');
  const logo = el('div', 'footer-logo');
  const media = brandSec?.querySelector('picture, img');
  let logoLink = brandSec?.querySelector('a');
  if (!logoLink) {
    logoLink = el('a');
    logoLink.href = '/';
  }
  if (media && !logoLink.contains(media)) logoLink.append(media);
  const logoP = logoLink.closest('p');
  logo.append(logoP || logoLink);
  const brandText = el('div', 'footer-text');
  if (brandSec) {
    [...brandSec.querySelectorAll('p, ul, ol, h2, h3, h4')]
      .filter((n) => !logo.contains(n) && !n.querySelector('picture, img'))
      .forEach((n) => brandText.append(n));
  }
  brand.append(logo, brandText);

  const links = el('div', 'footer-col footer-links');
  links.id = 'FooterLinks';
  linkSecs.forEach((sec) => {
    const col = el('div', 'footer-text');
    [...sec.querySelectorAll('.default-content-wrapper > *')].forEach((n) => col.append(n));
    col.querySelectorAll('a').forEach((a) => {
      a.classList.remove('button', 'primary', 'secondary');
      a.closest('p')?.classList.remove('button-wrapper');
      markExternal(a);
    });
    links.append(col);
  });

  inner.append(brand, links);
  root.append(inner);
  block.replaceChildren(root);
}
