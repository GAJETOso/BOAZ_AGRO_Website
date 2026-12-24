---
title: Brand
tags:
  - brand
  - design
  - colour
  - typography
related: "[[Architecture]], [[README]]"
---

# Brand & Visual Identity

> **Scope:** apart from Identity and Logo, this page describes the **internal portal**, which lives in another codebase. Files such as `src/styles/theme.js` and `src/lib/company.js` are not in the website repository, and the website uses different colours and fonts (see `src/app/globals.css` and `src/app/fonts.ts`).

There was no written style guide for this project before this document — colour and type choices live only as inline styles scattered across ~100 files. This page writes down what the portal actually uses today, grounded in the real code (`src/styles/theme.js`, `src/lib/company.js`, and real usage counts), not a new design proposal. Where the current code is inconsistent with itself, that's called out rather than smoothed over.

## Identity

Source of truth: `src/lib/company.js`.

| Field | Value |
|---|---|
| Legal name | BOAZ AGRO LIMITED |
| Trading name | Boaz Agro Holdings |
| CAC registration | RC 9390351 |
| Logo | A leaf in a leaf-green (`#5FA843`) hexagon, drawn once in `src/app/icon.svg` in the website repository. See [Logo](#logo) below. |

## Logo

The logo is a dark-green (`#0A2212`) leaf inside a leaf-green (`#5FA843`) hexagon.

- **Source drawing:** `src/app/icon.svg`. The website's header, footer and browser tab use this file.
- **Icons:** `npm run icons` rebuilds `favicon.ico` and `apple-icon.png` (phone home screen) from it.
- **In code:** the website lists its path in `src/data/images.ts`.

The internal portal was last described here as using a 🌿 emoji in place of a logo. Replace it with this drawing when the portal is next updated.

## Colour

Source of truth: the `C` export in `src/styles/theme.js`. Counts below are real `C.<name>` references across `src/` (grep, Dec 2026) — a rough proxy for how central each colour is, not a true rendered-pixel weight (e.g. `cream` is referenced once but is the entire app shell's background).

| Token | Hex | Refs | Real role |
|---|---|---|---|
| `forest` | `#1a3a2a` | 43 | The primary brand colour — topbar/header background (`Layout.jsx`), most heading/body accent text, default Card border accent |
| `emerald` | `#2d6a4f` | 30 | The default module accent (PageHeader's default accent, most Card/InfoBox defaults) — a lighter, more saturated green than forest |
| `amber` | `#e9a84c` | 17 | Accent/rule only — the topbar's 3px bottom border, the active-nav-item left border. See the inconsistency below — it's accidentally used as body text colour once. |
| `mist` | `#d8eee4` | 12 | Soft fills — card backgrounds, table row stripes, hover states |
| `lime` | `#95d5b2` | 9 | Light text on dark backgrounds — the active nav-link colour and the "Internal Portal" subtitle sit on forest; this is the one colour reserved for that job |
| `sage` | `#52b788` | 1 | Sidebar section-label colour (muted, on the dark sidebar) |
| `cream` | `#f8f4ec` | 1 | The whole app shell's background (`Layout.jsx` wraps every page in it) — low ref count, enormous visual footprint |
| `deep` | `#0f2218` | 3 | A darker forest variant, used sparingly for emphasis |
| `rust` | `#c25e1a` | 1 | One FlowChart diagram's accent colour (SOP Overview page) |
| `charcoal` | `#2c3e35` | 0 | Defined but never referenced — dark greys in the codebase are written as raw hex (`#333`, `#2c3e35` literally, `#555`) instead of this token |
| `white` | `#ffffff` | 0 | Defined but never referenced — white is written as raw `'#fff'` everywhere instead |

### Module accent colours

Separately from the brand palette above, each of the 11 non-SOP policy modules gets its own fixed accent (also in `theme.js`), used for that module's PageHeader/Card gradient — these identify which module you're in, not the Boaz Agro brand itself: HR `#7b3fa0` (purple), HSE `#b05a1a` (burnt orange), Finance `#1a5280` (blue), Docs `#2c6b2f` (green), Notices `#8b6914` (olive gold), Governance `#3949ab` (indigo), Compliance `#00695c` (teal), Risk `#b03a2e` (red), Supply Chain `#5d4037` (brown), Community `#ad1457` (pink/magenta), Quality `#0b7a75` (teal).

### ⚠️ Known inconsistency

`SOPPages.jsx`'s "📚 Cross-Commodity Planning Guides" section label is styled `color: C.amber` directly on the page's cream background — amber-on-cream is low-contrast, the same mistake a brand guide like this exists to prevent (amber/gold is meant for accents and text on dark surfaces, not body text on a light one). Worth a follow-up fix to `C.forest` or `C.emerald`.

## Typography

There is no named display font or script accent font like the GEMMIS guide's Cinzel/Cormorant Garamond — but there IS a real, consistent two-role system, just undocumented until now:

- **`'Georgia', serif`** — set once, on the app shell wrapper in `Layout.jsx` (and independently on the login screen, password-reset screen, and the three print views). Every heading (`<h2>` in PageHeader/DivHeader, `<h1>` on the SOP overview) has no font override, so it inherits this serif face. In effect: headings and titles render in Georgia.
- **`'sans-serif'`** (the browser/OS default sans stack — no specific family is pinned) — explicitly set on almost every other piece of UI: nav links, card bodies, tables, buttons, info boxes. Body and UI text renders sans-serif.
- **One exception:** `Documents.jsx` uses `fontFamily: 'monospace'` for a document-code column (e.g. policy reference codes) — the only monospace usage in the app.

No Word/Excel deliverables exist in this project (only browser-rendered/printed HTML), so there's no analogue to the GEMMIS guide's "Arial in Office files" rule here.

### Sizes actually in use

No documented rule exists; these are the real values in play:

- Page `<h1>` (SOP overview only): 26px, weight 900
- Section `<h2>` (PageHeader/DivHeader): 20px, weight 900
- Decorative header icon/emoji: 32–34px
- Body text / table cells / nav links: 11–13px
- Uppercase section labels / badges: 10–11px, letter-spacing 1.5–2px
- Nothing in the app goes below 9px (the smallest is the sidebar's uppercase "Internal Portal" subtitle)

## If you want to formalize this

This document only describes what exists. If BOAZ AGRO wants to actually decide on colour-balance ratios, a named display font, or fix the amber-on-cream issue above, that's a design decision for someone at the company to make — this page can be updated once that happens, the same way `src/lib/company.js` is the one place the legal/brand identity facts live.
