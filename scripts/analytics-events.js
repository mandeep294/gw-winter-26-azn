/*
 * analytics-events.js — copied verbatim into the EDS repo (scripts/analytics-events.js) by the
 * instrument-eds-websdk skill. Do not edit there; edit the skill's assets/ copy and re-run.
 *
 * Pushes page-level XDM as data-layer state and each mapped interaction as `{ event: <XDM eventType>, ...fields }`.
 * aem-martech sends every data-layer event and merges the whole state into its XDM (shallow, state wins), so
 * interaction fields must be state too, never under an `xdm` key; each push sets the previous interaction's
 * fields to null (ACDL deletes null keys) so they do not repeat on the next event.
 */

const FILE = /\.(pdf|zip|docx?|xlsx?|pptx?)$/i;

const norm = (s) => String(s ?? '').replace(/\s+/g, ' ').trim().toLowerCase();

function pathOf(href, base) {
  try {
    const p = new URL(href, base).pathname.replace(/\.html$/, '').replace(/\/+$/, '');
    return p || '/';
  } catch {
    return null;
  }
}

function linkText(link) {
  const clean = (v) => String(v ?? '').replace(/\s+/g, ' ').trim();
  // migrated markup can carry whitespace-only labels (e.g. title copied from an image link's text)
  return [link.textContent, link.getAttribute('aria-label'), link.getAttribute('title'), link.querySelector('img')?.alt]
    .map(clean).find(Boolean) || '';
}

export function setPath(obj, path, value) {
  const keys = path.split('.');
  let o = obj;
  keys.slice(0, -1).forEach((k) => { o[k] ||= {}; o = o[k]; });
  o[keys.at(-1)] = value;
  return obj;
}

export function resolveValue(source, ctx) {
  const { location, document, link } = ctx;
  switch (source.from) {
    case 'const': return source.value;
    case 'url': return location.href;
    case 'hostname': return location.hostname;
    case 'title': return document.title;
    case 'lang': return document.documentElement?.lang;
    case 'meta': return document.querySelector(`meta[name="${source.name}"]`)?.content;
    case 'linkText': return link ? linkText(link) : undefined;
    case 'href': return link?.href;
    case 'threshold': return ctx.threshold;
    default: return undefined;
  }
}

function merge(target, src) {
  Object.entries(src).forEach(([k, v]) => {
    if (v && typeof v === 'object' && !Array.isArray(v) && target[k] && typeof target[k] === 'object') merge(target[k], v);
    else target[k] = v;
  });
  return target;
}

export function buildXdm(xdmMap, ctx) {
  const xdm = {};
  Object.entries(xdmMap).forEach(([path, source]) => {
    const v = resolveValue(source, ctx);
    if (v !== undefined && v !== null && v !== '') setPath(xdm, path, v);
  });
  return xdm;
}

export function matchClick({ kind, trigger = {} }, link, location, internalHosts = []) {
  let url;
  try { url = new URL(link.href, location.href); } catch { return false; }
  if (kind === 'exit') {
    return /^https?:$/.test(url.protocol) && url.hostname !== location.hostname && !internalHosts.includes(url.hostname);
  }
  if (kind === 'download') return FILE.test(url.pathname);
  if (kind !== 'link') return false;
  if (trigger.text && norm(trigger.text) === norm(linkText(link))) return true;
  return !!trigger.href && pathOf(trigger.href) === pathOf(url.href);
}

// a mapped link (matched by text or path) is more specific than the generic download/exit items
const CLICK_ORDER = ['link', 'download', 'exit'];
const SETTLE_MS = 1000;

export default function initAnalyticsEvents(config, win = window) {
  const { document, location } = win;
  win[config.dataLayerName] ||= [];
  const push = (entry) => win[config.dataLayerName].push(entry);
  const ctx = { document, location };

  const page = config.items.find((i) => i.sender === 'plugin-pageview');
  const pageValues = Object.fromEntries(Object.entries(page?.xdm || {}).map(([p, s]) => [p, resolveValue(s, ctx)]));
  let lastPaths = [];
  let lastSent = -Infinity;
  // reset what the previous interaction set: page fields back to the page value, the rest deleted (null).
  // A measure (…eventNN.value, …linkClicks.value) is deleted as a whole: ACDL drops a null key and would
  // leave `eventNN: {}`, which AEP rejects (DCVS-1106-400, required key [value]).
  const resetPath = (p) => (p.endsWith('.value') && !(p in pageValues) ? p.slice(0, -'.value'.length) : p);
  const send = (item, extra) => {
    const fields = {};
    lastPaths.forEach((p) => setPath(fields, resetPath(p), p in pageValues ? (pageValues[p] ?? null) : null));
    merge(fields, buildXdm(item.xdm, { ...ctx, ...extra }));
    push({ event: item.eventType, ...fields });
    lastPaths = Object.keys(item.xdm);
    lastSent = Date.now();
  };
  // aem-martech reads the data-layer state when Alloy sends, not at push time, so a hit pushed right after
  // another would overwrite the pending one's fields. Clicks go out at once (the page may navigate away);
  // a scroll waits until the previous hit has settled.
  const sendWhenSettled = (item, extra) => {
    const wait = lastSent + SETTLE_MS - Date.now();
    if (wait > 0 && typeof win.setTimeout === 'function') win.setTimeout(() => sendWhenSettled(item, extra), wait);
    else send(item, extra);
  };
  if (page) {
    const state = buildXdm(page.xdm, ctx);
    if (Object.keys(state).length) push(state);
  }

  const acdl = config.items.filter((i) => i.sender === 'acdl');
  const clicks = acdl.filter((i) => CLICK_ORDER.includes(i.kind))
    .sort((a, b) => CLICK_ORDER.indexOf(a.kind) - CLICK_ORDER.indexOf(b.kind));
  document.addEventListener('click', (e) => {
    const link = e.target?.closest?.('a[href]');
    if (!link) return;
    const hit = clicks.find((i) => matchClick(i, link, location, config.internalHosts || []));
    if (hit) send(hit, { link });
  }, true);

  const scrolls = acdl.filter((i) => i.kind === 'scroll').sort((a, b) => a.trigger.threshold - b.trigger.threshold);
  if (scrolls.length) {
    const fired = new Set();
    win.addEventListener('scroll', () => {
      // EDS keeps unloaded sections hidden, so the page is too short to measure before load
      if (document.readyState !== 'complete') return;
      const pct = ((win.scrollY + win.innerHeight) / document.documentElement.scrollHeight) * 100;
      // one threshold per scroll event: events pushed in the same tick would share the last one's fields
      const next = scrolls.find((i) => !fired.has(i.id) && pct >= i.trigger.threshold);
      if (!next) return;
      fired.add(next.id);
      sendWhenSettled(next, { threshold: next.trigger.threshold });
    }, { passive: true });
  }
}
