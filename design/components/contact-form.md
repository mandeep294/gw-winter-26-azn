---
id: contact-form
version: 0.1.0
lifecycle: interim
---

# Contact form

## 1. Requirements

## 2. Rules and reasons

the source's contact form (dynamicformv2), rebuilt as a static form.
Interim (stardust/dynamic-features.md row 3): no intake endpoint is connected — a submit
validates the mandatory fields, sends NOTHING and shows the authored notice.

One row per item: [label] · [type, name, required] · [placeholder | options list | value].
Types: text, email, textarea, select, checkbox, submit, reset; `error` (the validation message)
and `notice` (shown after a submit) rows carry their text in the first cell.

@ew-exempt config: the type/name/required cell and the placeholder, option-value and checkbox
  value cells are form-control attributes (an <input> cannot host the editor)
@ew-exempt derived: per-field copies of the authored validation message
Contract: design/components/contact-form.json
