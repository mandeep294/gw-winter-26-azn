/**
 * social-actions — like / save / share icon buttons beside the page intro (the source's
 * cmp-socialFeatures). Authoring: one list (or one paragraph per action) naming the actions;
 * each label stays in the DOM as the button's visually hidden text and its accessible name.
 * Interim behaviour (stardust/dynamic-features.md row 2): share opens the native share sheet,
 * else a mail draft; like / save carry no backend and only toggle their pressed state.
 * Contract: design/components/social-actions.json
 */

const KINDS = [
  ['share', /share|teilen|partager|condividi/i],
  ['save', /save|bookmark|merken|speichern|enregistrer|salva/i],
  ['like', /like|gefällt|aime|piace/i],
];

function kindOf(text) {
  const hit = KINDS.find(([, re]) => re.test(text));
  if (hit) return hit[0];
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'action';
}

function share() {
  const { title } = document;
  const url = window.location.href;
  if (navigator.share) {
    navigator.share({ title, url }).catch(() => {});
    return;
  }
  window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;
}

function activate(kind, button) {
  if (kind === 'share') share();
  else button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
}

/** turn one authored item (li or p) into an icon button; the authored node itself stays */
function decorateItem(item) {
  const label = item.textContent.trim();
  const kind = kindOf(label);
  item.classList.add('social-actions-item', `social-actions-item-${kind}`);
  const button = document.createElement('div');
  button.className = 'social-actions-button';
  button.setAttribute('role', 'button');
  button.tabIndex = 0;
  if (label) button.setAttribute('aria-label', label);
  if (kind !== 'share') button.setAttribute('aria-pressed', 'false');
  const icon = document.createElement('span');
  icon.className = 'social-actions-icon';
  icon.setAttribute('aria-hidden', 'true');
  const text = document.createElement('span');
  text.className = 'social-actions-label';
  text.append(...item.childNodes);
  button.append(icon, text);
  item.append(button);
  button.addEventListener('click', () => activate(kind, button));
  button.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activate(kind, button);
    }
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .social-actions-list')) return; // EW9: already decorated
  let list = block.querySelector('ul, ol');
  if (list) {
    list.querySelectorAll(':scope > li').forEach(decorateItem);
  } else {
    // one paragraph per action: the paragraphs move into a list-shaped wrapper
    list = document.createElement('div');
    const paras = [...block.querySelectorAll('p')].filter((p) => p.textContent.trim());
    paras.forEach(decorateItem);
    list.append(...paras);
  }
  list.classList.add('social-actions-list');
  block.replaceChildren(list);
}
