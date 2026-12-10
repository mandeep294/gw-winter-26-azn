/**
 * contact-form — the source's contact form (dynamicformv2), rebuilt as a static form.
 * Interim (stardust/dynamic-features.md row 3): no intake endpoint is connected — a submit
 * validates the mandatory fields, sends NOTHING and shows the authored notice.
 *
 * One row per item: [label] · [type, name, required] · [placeholder | options list | value].
 * Types: text, email, textarea, select, checkbox, submit, reset; `error` (the validation message)
 * and `notice` (shown after a submit) rows carry their text in the first cell.
 *
 * @ew-exempt config: the type/name/required cell and the placeholder, option-value and checkbox
 *   value cells are form-control attributes (an <input> cannot host the editor)
 * @ew-exempt derived: per-field copies of the authored validation message
 * Contract: design/components/contact-form.json
 */

let uid = 0;

function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}

function words(cell) {
  return (cell?.textContent || '').toLowerCase().split(/[\s,|]+/).filter(Boolean);
}

function configOf(cell) {
  const w = words(cell);
  const types = ['text', 'email', 'textarea', 'select', 'checkbox', 'submit', 'reset', 'error', 'notice'];
  const type = w.find((x) => types.includes(x)) || 'text';
  const required = w.includes('required');
  const raw = (cell?.textContent || '').split(/[\s,|]+/).filter(Boolean);
  const name = raw.find((x) => !types.includes(x.toLowerCase()) && x.toLowerCase() !== 'required');
  return { type, required, name };
}

function labelNodes(cell) {
  if (!cell) return [];
  if (cell.querySelector(':scope > p')) return [...cell.children];
  const p = el('p');
  p.append(...cell.childNodes);
  return [p];
}

function buildControl(type, valueCell, id, name) {
  let control;
  if (type === 'textarea') control = el('textarea', 'form-control');
  else if (type === 'select') {
    control = el('select', 'form-control');
    const items = [...(valueCell?.querySelectorAll('li') || [])];
    items.forEach((li, i) => {
      const option = el('option');
      option.value = i === 0 ? '' : li.textContent;
      option.append(...li.childNodes);
      control.append(option);
    });
  } else {
    control = el('input', type === 'checkbox' ? '' : 'form-control');
    control.type = type === 'checkbox' ? 'checkbox' : 'text';
  }
  control.id = id;
  if (name) control.name = name;
  const value = valueCell && !valueCell.querySelector('li') ? valueCell.textContent : '';
  if (type === 'checkbox') control.value = value;
  else if (type !== 'select' && value) control.placeholder = value;
  if (valueCell) valueCell.replaceChildren();
  return control;
}

function decorateField(row, cfg, errorText) {
  const [labelCell, , valueCell] = [...row.children];
  uid += 1;
  const id = `contact-form-${uid}`;
  const group = el('div', `contact-form-group contact-form-${cfg.type}`);
  const control = buildControl(cfg.type, valueCell, id, cfg.name);
  const label = el('label', 'contact-form-label');
  label.htmlFor = id;
  label.append(...labelNodes(labelCell));
  if (cfg.required) {
    control.required = true;
    control.setAttribute('aria-required', 'true');
    const star = el('span', 'text-danger');
    star.setAttribute('aria-hidden', 'true');
    star.textContent = '*';
    label.append(' ', star);
  }
  const holder = el('div', 'contact-form-control');
  if (cfg.type === 'checkbox') {
    const box = el('div', 'checkbox');
    box.append(control, ' ', label);
    holder.append(box);
    group.append(holder);
  } else {
    holder.append(control);
    group.append(label, holder);
  }
  const error = el('div', 'contact-form-error text-danger');
  error.setAttribute('aria-live', 'assertive');
  error.textContent = errorText;
  group.append(error);
  return group;
}

function decorateButton(row, cfg) {
  const [labelCell] = [...row.children];
  const wrap = el('div', `contact-form-button contact-form-${cfg.type}`);
  const text = el('div', 'contact-form-button-label');
  text.append(...labelNodes(labelCell));
  const button = el('button');
  button.type = cfg.type;
  button.setAttribute('aria-label', labelCell?.textContent.trim() || cfg.type);
  wrap.append(text, button);
  return wrap;
}

function valid(control) {
  return control.type === 'checkbox' ? control.checked : control.value.trim() !== '';
}

export default function decorate(block) {
  if (block.querySelector(':scope > form')) return; // EW9: already decorated
  const rows = [...block.children].map((row) => ({ row, cfg: configOf(row.children[1]) }));
  const errorRow = rows.find((r) => r.cfg.type === 'error');
  const errorText = errorRow ? errorRow.row.children[0].textContent.trim() : '';
  const noticeRow = rows.find((r) => r.cfg.type === 'notice');

  const form = el('form', 'contact-form-form');
  form.noValidate = true;
  form.setAttribute('action', '#');
  const buttons = el('div', 'contact-form-group contact-form-buttons');
  rows.forEach(({ row, cfg }) => {
    if (cfg.type === 'error' || cfg.type === 'notice') return;
    if (cfg.type === 'submit' || cfg.type === 'reset') buttons.append(decorateButton(row, cfg));
    else form.append(decorateField(row, cfg, errorText));
  });
  if (buttons.children.length) form.append(buttons);

  // the authored validation message is kept (moved) in the first required field
  const firstError = form.querySelector('.contact-form-group:has([required]) .contact-form-error');
  if (errorRow && firstError) {
    firstError.replaceChildren(...labelNodes(errorRow.row.children[0]));
  }

  const notice = el('div', 'contact-form-notice');
  notice.setAttribute('role', 'status');
  notice.hidden = true;
  if (noticeRow) notice.append(...labelNodes(noticeRow.row.children[0]));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelectorAll('[required]').forEach((control) => {
      const good = valid(control);
      control.closest('.contact-form-group').classList.toggle('has-error', !good);
      control.setAttribute('aria-invalid', String(!good));
    });
    notice.hidden = false; // nothing is sent: no backend is connected
  });
  form.addEventListener('reset', () => {
    form.querySelectorAll('.has-error').forEach((g) => g.classList.remove('has-error'));
    notice.hidden = true;
  });

  block.replaceChildren(form, notice);
}
