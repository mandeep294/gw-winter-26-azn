---
name: "myAstraZeneca Switzerland"
colors:
  bg-color-core-1: "#830051"
  bg-color-core-2: "#4f0031"
  bg-color-core-3: "#d0006f"
  bg-color-secondary-1: "#f0ab00"
  bg-color-secondary-2: "#9db0ac"
  bg-color-secondary-3: "#3c4242"
  bg-color-supporting-1: "#ebefee"
  bg-color-supporting-2: "#ffffff"
  text-color-body-1: "#3c4242"
  text-color-body-2: "#ffffff"
  text-color-title-1: "#830051"
  text-color-title-2: "#d0006f"
  text-color-interaction: "#d0006f"
  border-color-1: "#ebefee"
  border-color-3: "#d8dada"
  border-color-4: "#3c4242"
  border-color-7: "#b2b4b4"
  button-primary-bg-color: "#d0006f"
  button-primary-border-color: "#d0006f"
  button-primary-text-color: "#ffffff"
  button-secondary-border-color: "#d0006f"
  button-secondary-text-color: "#d0006f"
  table-bg-color-1: "#c4cfcd"
spacing:
  md: "20px"
  sm: "20px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "{rounded.primary}"
    padding: "8px 16px"
  button-secondary:
    textColor: "{colors.primary}"
    rounded: "{rounded.primary}"
    padding: "6px 16px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.secondary}"
---

<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-12-10T07:30:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/pages/*.json
    - stardust/current/assets/screenshots/
    - stardust/replica/sizing.json
    - stardust/migration.json
  synthesizedInputs: []
  stardustVersion:  0.55.0
-->

# Design System: myAstraZeneca Switzerland

## Overview

**Creative North Star: "The Clinical Reference Shelf"**

myAstraZeneca Switzerland is a quiet, evidence-heavy information portal for healthcare professionals. The pages read like a well-kept reference binder: a full-bleed photographic banner names the topic in large white serif type, then long runs of 16px sans-serif body copy, superscript citations and numbered references carry the substance. Colour is rationed: a single magenta does all interactive work (buttons, active states, link hovers), a deep plum carries section headings and the wordmark, and everything else is charcoal text on white with pale grey-green cards.

Density is moderate and the rhythm is template-driven: every therapy-area page repeats the same sequence (banner, overview heading, three key-figure cards, alternating Symptoms / Diagnosis / Treatment image-and-text rows, references, a "Useful product information" band, approval code). The site is flat: there are no shadows and no gradients anywhere in the census; depth comes from photography and the grey-green surface tint.

**Key Characteristics:**
- Slab-serif display (Lexia, regular weight only) over a neutral grotesque body (Inter faces).
- One interactive colour (magenta) and one heading colour (plum); text is charcoal, never pure black.
- Small, functional radii (4px on buttons, 8px on cards); no pills, no shadows.
- Photographic banners with white type for every page title; scientific illustration (cell/molecule imagery, hexagon montages) inside content.
- Compliance furniture is part of the design: HCP disclaimer in the footer, approval code + revision date above it, references lists on clinical pages.

## Colors

A restrained clinical palette: charcoal and white carry almost everything, with magenta and plum as the only brand hues.

### Primary
- **AstraZeneca Magenta** (#d0006f): the only interactive colour. Fills primary buttons ("Discover now", "Learn more", "Contact Us", "Send"), outlines the header Login button, marks the current breadcrumb item, the active language and the active tab underline, and is the hover colour of every text link. Declared on the site as `--button-primary-bgColor`, `--textColor-interaction` and `--bgColor-core-3`.

### Secondary
- **Deep Plum** (#830051): heading colour for section titles (h2/h3, e.g. "Our therapy areas", "Asthma at a glance", "Useful product information") and the fill of the AstraZeneca wordmark. Used as text only in the captured pages, never as a fill. Declared as `--textColor-title-1` / `--bgColor-core-1`.

### Tertiary
- **Mid Grey** (#a9a9a9): ancestor links in the breadcrumb ("Therapy areas", "R&I"), text only.

### Neutral
- **Charcoal** (#3c4242): body text, h4 card titles, navigation labels, default link colour, and the overlay tone on product cards. Declared as `--textColor-body-1`.
- **White** (#ffffff): page canvas, hero headline and lead text on banner photography, button label colour.
- **Grey-Green Mist** (#ebefee): card bodies (therapy-area cards, key-figure cards), the band behind the produkte contact teaser, hairline dividers under the header and above the footer.
- **Soft Border Grey** (#d8dada): form-input strokes on the contact form and product-card borders.
- **Black** (#000000): backing fill of banner and teaser image wrappers only; it is covered by photography at render and is not a visible surface colour.

### Named Rules
**The One Magenta Rule.** Magenta means "you can act here". Buttons, link hovers, active states and the current breadcrumb are magenta; headings and decoration never are.

**The Plum Heading Rule.** Section headings on white are plum; card titles inside grey-green cards stay charcoal (a `title-color-core` variant switches them to plum on a few pages).

## Typography

**Display Font:** Lexia (served by the site as a self-hosted web font; no generic fallback declared in the captured computed style)
**Body Font:** Inter, shipped as separate per-weight families (Inter-Regular for prose, Inter-Bold for primary buttons, Inter-Medium for the small Login button and fine print)

**Character:** A friendly slab serif in a single regular weight gives headings an editorial, almost textbook voice; Inter keeps dense clinical prose and UI neutral and legible.

### Hierarchy
- **Display** (Lexia 400, 56px / 60px; 36px / 40px at 360): page title in the photographic banner, always white.
- **Headline** (Lexia 400, 46px / 50px; 36px / 40px at 360): page-level section headings such as "Asthma at a glance", in plum.
- **Title** (Lexia 400, 36px / 40px; 26px / 34px at 360): sub-sections and band titles ("Our therapy areas", "Useful product information"), in plum.
- **Subtitle** (Lexia 400, 26px / 34px at all widths): card titles and the Symptoms / Diagnosis / Treatment row titles, charcoal.
- **Lead** (Inter-Regular, 18px / 28px): banner sub-copy on the home page.
- **Body** (Inter-Regular, 16px / 24px): all prose, lists and footer links.
- **Label** (Inter-Medium, 12px / 20px): Login button, fine print; Lexia 14px for navigation and breadcrumb labels, 10px for the language switcher.

The heading scale is ad hoc (56 → 46 → 36 → 26, ratios 1.217 / 1.278 / 1.385), and headings are never uppercase (1% of 151 headings).

### Named Rules
**The Single-Weight Serif Rule.** Lexia appears only at regular weight; hierarchy comes from size and colour, never from bold headings.

**The Weight-by-Face Rule.** Inter weight is chosen by family name (Inter-Regular / Inter-Medium / Inter-Bold), not by `font-weight`; the computed weight is 400 everywhere.

## Layout

A single centred content column capped at 1180px (the header and content start at x=130 in a 1440 viewport); banner content is capped at 1220px while the banner photograph itself runs full-bleed. Page structure is a vertical stack of full-width sections inside an AEM 12-column responsive grid: three-up card rows, 50/50 image-and-text rows that alternate image side, and full-width text. At 360 the rows collapse to one column, banner images swap to dedicated mobile crops, and the display sizes step down (h1 and h2 to 36px, h3 to 26px). The header is a two-tier bar (utility language row above logo, mega-menu and actions) with a breadcrumb strip under it on interior pages. No spacing scale was measured by the census; button padding is 8px 16px (primary) and 6px 16px (Login).

## Elevation & Depth

The system is flat: the computed-style census found no box-shadows and no gradients on any of the 15 pages. Depth comes from photography (banner images, scientific illustrations), the grey-green card tint against white, and a translucent charcoal overlay on product cards.

### Named Rules
**The Flat Page Rule.** Surfaces never float; separation is tint and hairline, not shadow.

## Shapes

Corners are gently softened and functional. Buttons, the Login outline and small list tiles use a 4px radius (the most frequent value, 158 elements); content cards and image teasers use 8px (88 elements, the largest area); search input wrappers use 2px. There are no pill shapes and no circular avatars. Card images sit flush at the top of the card with the 8px corner clipping both image and body. Recurring silhouettes come from imagery, not CSS: hexagon montages in the Symptoms / Diagnosis / Treatment illustrations and line-icon pictograms on the key-figure cards.

## Components

### Buttons
- **Shape:** softly squared (4px).
- **Primary:** magenta fill with white Inter-Bold 16px label, 8px 16px padding, 1px magenta border. Labels: "Discover now", "Learn more", "Contact Us", "Send", "Download the … Pocket Guide".
- **Hover / Focus:** no visual change was measured on hover.
- **Secondary (outline):** transparent on white, magenta 1px border and magenta Inter-Medium 12px label, 6px 16px padding; used for the header Login button.

### Text links
- Charcoal, underlined, turning magenta on hover; in-body reference links are underlined charcoal URLs.

### Cards / Containers
- **Corner Style:** 8px.
- **Background:** grey-green mist body under a full-width image (or a blue pictogram tile on key-figure cards).
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** none; product cards on the products page carry a thin grey border and a charcoal overlay with white Lexia product names.
- **Internal Padding:** not measured; copy is centred in therapy-area and key-figure cards.

### Inputs / Fields
- **Style:** thin soft-grey stroke on white (contact form: first name, last name, email, area of interest, enquiry, two consent checkboxes, "Send" primary button).
- **Focus:** not captured.

### Navigation
- **Header:** white two-tier bar. Utility row: DE | EN | FR | IT language links in Lexia 10px, underlined, the active one magenta. Main row: AstraZeneca wordmark left, mega-menu triggers "Our medicines" and "Therapeutic Areas" with chevron icons plus a plain "Contact us" link in Lexia 14px charcoal, search icon and Login outline button right. The mega menu nests therapy area > indication > product.
- **Breadcrumb:** Lexia 14px under the header, charcoal / mid-grey ancestors separated by small play-triangle glyphs, current page magenta. Absent on the home page.
- **Footer:** white, separated by a hairline; wordmark and the "intended for healthcare professionals in Switzerland only" disclaimer on the left, two columns of Inter 16px links (Cookie policy, Contact, Privacy notice, Terms of use / Report side effects, Report quality complaint, Medical enquiries).

### Page hero (signature)
Full-bleed photographic banner (scientific imagery, or plum-tinted molecular imagery on the products page) with the page title in white Lexia 56px on the left of the content column and an optional 18px lead line. Present on 14 of 15 pages; the contact page has none.

### Key-figure card trio
Three equal 8px cards per therapy-area page: a deep-blue pictogram tile on top (globe, Switzerland outline, pulse line), then a centred Lexia 26px label ("Prevalence", "Mortality") and a one-sentence statistic with a superscript citation on the grey-green body.

### Media-text rows
Symptoms, Diagnosis and Treatment as 50/50 rows that alternate image side; Lexia 26px title, bulleted Inter body, and a hexagon-montage illustration with a glowing line pictogram.

### Product information band
"Useful product information" title in plum, a two-line explanation and a magenta "Discover now" button; on the home page it pairs with a laboratory photograph.

### Social actions
Magenta outline icons (heart, bookmark-plus, share) right-aligned under the banner on interior pages.

### Compliance line
Approval code and revision date (e.g. "CH-12797 Revision date 05/2026") right-aligned in body text above the footer.

## Do's and Don'ts

### Do:
- **Do** keep magenta (#d0006f) as the only interactive colour, on buttons, link hovers, active tabs, active language and the current breadcrumb.
- **Do** set every page title in white Lexia (56px / 60px) over a full-bleed photographic banner.
- **Do** set section headings in plum Lexia at regular weight; reserve charcoal for card and row titles.
- **Do** keep corners at 4px for buttons and 8px for cards, and keep surfaces flat.
- **Do** keep the clinical furniture: superscript citations, a numbered references list, the approval code + revision date line and the HCP-only footer disclaimer.
- **Do** write in a formal, third-person clinical voice with sourced figures ("One person dies of asthma in Switzerland about every 5 days").

### Don't:
- **Don't** add shadows or gradients; none exist in the captured site.
- **Don't** bold Lexia headings or uppercase them; hierarchy comes from size and colour.
- **Don't** use pure black (#000000) for text; body text is charcoal (#3c4242).
- **Don't** use plum (#830051) for buttons or fills; on the captured pages it is a text colour only.
- **Don't** introduce pill-shaped buttons or chips; the site has no pill radius.
