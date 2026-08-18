# VIT Pune — Single-Page Website (Classwork Assignment)

A single-page website for **Vishwakarma Institute of Technology, Pune**, built strictly
with **Bootstrap 5** and **jQuery** (no React/Vue/Angular, no other JS framework).
It reproduces VIT's real branding (logo, navy/maroon/gold colour theme, name,
tagline) and includes a fully interactive **Academics drill-down** that navigates:

```
Academic Year  →  Track (EDI / CP / DT)  →  Division (A–F)  →  Batch (1–3)  →  Group (1–5)  →  Members
```

This document explains **every single file**, where its content came from, and how
every feature works, so the whole project is reproducible and explainable.

---

## 1. Folder Structure

```
Cnt_A4/
├── index.html              → The entire site. One HTML file, four sections, shown/hidden by JS.
├── css/
│   └── style.css            → All custom theme CSS (navy/maroon/gold VIT palette + component styles).
├── js/
│   ├── data.js               → All content/data as JS objects + the Academics data GENERATOR.
│   └── script.js             → All interactivity (hash-based routing, rendering, drill-down) — jQuery only.
├── assets/                    → Real images actually used by the live page (see §3.5):
│   ├── vit-logo.png            → Full logo lockup (mark + wordmark), cropped from your upload.
│   ├── vit-logo-mark.png       → Compact icon-only crop, for the small offcanvas menu spot.
│   └── campus-photo.webp       → Campus building photo, used as the hero-card background.
├── images/                    → Your original, untouched uploads (not directly referenced by the page):
│   ├── logo to add.webp
│   └── IMG to add.webp
└── README.md                  → This file.
```

No build step, no npm install, no server required — it is a static site. Just open
`index.html` in a browser (double-click it, or right-click → Open with → your browser).
Bootstrap, Bootstrap Icons and jQuery are pulled from public CDNs, so **an internet
connection is required** the first time the page is opened (results are then cached by
the browser).

---

## 2. What Was Asked For, and How Each Requirement Was Met

| Requirement (from the assignment brief) | How it was implemented |
|---|---|
| Single page, Bootstrap + jQuery only | One `index.html`; all interactivity in `script.js` via jQuery; Bootstrap 5 CDN for grid/components (Offcanvas, Accordion); Bootstrap's own JS bundle is only used for those two components, everything else (menu switching, drill-down, content injection, routing) is hand-written jQuery. |
| VIT logo, name & colour theme like vit.edu | Navy-blue / maroon / light-gold palette matched to VIT's real site (see §4). The real VIT logo image (`assets/vit-logo.png`, supplied by you) is used in the navbar, the offcanvas menu, the hero card and the footer. |
| Top bar: logo (left) → Instagram/LinkedIn (center) → menu (right) | Implemented in the `<header class="vit-navbar">` block of `index.html`. |
| Menu opens to: Academics / Extra-curricular / Study at VIT / About | Implemented as a Bootstrap **Offcanvas** (`#vitMenu`) sliding in from the right. The Extra-curricular link was **removed in Round 3** at your request — see §8 and §11. |
| Academics section fully drills down | Implemented as a 6-level jQuery state machine in `script.js` (`renderAcademics()`), see §5. |
| About section like vit.edu/about | Implemented using the **exact** Vision/Mission/PEO/PO/PSO text from the CSE (AI&ML) syllabus document, plus history/accreditation facts fetched from vit.edu/about (see §6). |
| Study at VIT — subjects from the AIML syllabus | Implemented as a Bootstrap **Accordion**, one panel per Module (III–VIII), listing the real subject codes/names from the syllabus PDF (see §7). |
| Extra-curricular / social development info | Originally implemented as a card grid using the real "Life @ VIT" categories from vit.edu — **removed in Round 3** at your explicit request (see §8, §11). |
| README documenting everything | This file. |

---

## 3. File-by-File Breakdown

### 3.1 `index.html`
The single page. Structure, top to bottom:

1. **Skip link** — accessibility: lets keyboard users jump straight to `#mainContent`.
2. **`.vit-utility-strip`** — thin top bar (desktop only) with campus address + phone,
   matching the small info strip VIT's real header has above the main nav.
3. **`<header class="vit-navbar">`** — the sticky top bar:
   - Left: `.vit-logo-link` — the real VIT logo image, clicking it navigates Home.
   - Center (`.vit-social-center`, hidden on small screens): Instagram + LinkedIn pill
     links, opening the real VIT handles in a new tab.
   - Right: `.vit-menu-btn` — the hamburger button that opens the offcanvas menu.
4. **`#vitMenu`** — the Bootstrap Offcanvas menu (slides from the right) with the
   required links (`Home`, `Academics`, `Study at VIT`, `About`) plus a row of social
   icons at the bottom.
5. **`<main id="mainContent">`** — contains **four `<section>` elements**, one per
   "page". Only one is visible at a time (`.vit-page` vs `.vit-page.d-none`):
   - `#home` — Welcome/hero page (shown by default on load).
   - `#academics` — the drill-down directory.
   - `#studyatvit` — programme structure / subjects.
   - `#about` — vision, mission, PEO/PO/PSO, history.
   All of these sections contain **empty container elements with IDs** (e.g.
   `#homeTiles`, `#academicsContent`, `#studyAccordion`) — their contents are injected
   at runtime by `script.js` from the data in `data.js`. Nothing in these containers is
   hard-coded in the HTML; this is what makes the site "single page but data-driven"
   and lets one generic renderer handle every Academics group page without
   hand-writing them.
6. **`<footer class="vit-footer">`** — VIT-style footer: logo, socials, quick links
   (also wired to `data-nav-target`), the two real campus addresses, contact info, and
   a copyright/disclaimer line stating this is a classwork prototype.
7. **Script tags** at the very bottom, in load order: jQuery CDN → Bootstrap Bundle JS
   CDN → `data.js` → `script.js`. Order matters: `data.js` must exist before
   `script.js` runs, because `script.js` reads the data objects on page load.

### 3.2 `css/style.css`
All custom styling, organised top-to-bottom to mirror the page layout:

- **`:root` custom properties** — the whole colour system lives in variables
  (`--vit-navy`, `--vit-navy-2`, `--vit-maroon`, `--vit-gold`, `--vit-bg`, `--vit-text`)
  so the theme can be recoloured from one place if needed.
- **Fonts** — Poppins (headings/logo) + Inter (body text), loaded from Google Fonts in
  `index.html`'s `<head>`.
- **Navbar / logo / offcanvas** styles — the white `.vit-brand-logo-wrap` logo chip,
  the social pills, the maroon hamburger button, the dark-navy slide-out menu.
- **Hero / stats strip / home tiles / accreditation strip** — the Home page look.
- **Breadcrumb / drill-down cards / division buttons / group cards / member table /
  group-detail banner** — everything the Academics section needs at each of its 6
  levels.
- **Study accordion overrides**, **About page cards/tables**, **Footer** — one block
  each.
- A small `vit-fade-in` keyframe animation is applied every time the Academics content
  re-renders, so switching between drill-down levels feels smooth rather than an
  abrupt content swap.

No other CSS file or framework (no Tailwind, no custom SASS pipeline) is used — this
file is plain CSS3 written to sit on top of Bootstrap's grid/utility classes.

### 3.3 `js/data.js`
This is the **content layer** — every piece of text/data shown anywhere on the site
lives here as plain JavaScript objects/arrays, kept completely separate from both the
markup (`index.html`) and the rendering logic (`script.js`). Sections inside the file:

1. **`SITE`** — global constants: institute name, tagline, trust name, addresses,
   phone/email, and the real social-media URLs (Instagram, LinkedIn, Facebook,
   Twitter/X, YouTube).
2. **`ABOUT_DATA`** — history paragraph, Institute Vision/Mission, Department
   Vision/Mission, the 4 PEOs (with focus + full statement), the 12 POs, the 3 PSOs,
   headline stats (40+ years, 12 programmes, etc.) and the accreditation list.
3. **`STUDY_DATA`** — the programme name/year, an NEP-nomenclature note, and an array
   of 6 **modules** (SY Module III & IV, TY Module V & VI, B.Tech Module VII & VIII),
   each listing its real subject codes and names plus total credits.
4. **The Academics generator** — see §5 below; this is the most involved part of the
   file.

*(An `EXTRACURRICULAR_DATA` object used to live here for the Student Life section;
it was deleted in Round 3 along with the section itself — see §8, §11.)*

### 3.4 `js/script.js`
This is the **only** file with interactivity. It is wrapped in a single
`$(function () { ... })` (jQuery's document-ready handler) and organised into five
numbered sections:

1. **Section navigation — hash-based routing.** Every page/drill-down level is
   represented by the URL hash (`#home`, `#academics`, `#academics/SY/CP/E/b1/g2`,
   etc.). Clicking anything just changes `location.hash`; a single
   `$(window).on("hashchange", handleHashChange)` listener is what actually reads the
   hash and swaps the visible page or drill-down level. Because navigation always goes
   through the hash, the browser's native **Back/Forward buttons work correctly** at
   every level — see §5.6 for the full explanation. A single delegated click handler
   (`$(document).on("click", "[data-nav-target]", …)`) drives every top-level
   navigation trigger — navbar logo, offcanvas links, the two hero buttons, the home
   tiles, and the footer links — because they all simply carry a
   `data-nav-target="…"` attribute matching a section `id`.
2. **`renderHome()`** — fills `#statsStrip`, `#homeTiles`, `#accredStrip` from
   `ABOUT_DATA`.
3. **`renderAbout()`** — fills the vision/mission paragraphs, the PEO table, the PO/PSO
   ordered lists and the accreditation list from `ABOUT_DATA`.
4. **`renderStudy()`** — builds the Bootstrap Accordion (one `<div class="accordion-item">`
   per module) from `STUDY_DATA.modules`.
5. **Academics drill-down** — the core feature, explained fully in §5.

At the very bottom, the **INIT** block calls `renderHome()`, `renderAbout()`,
`renderStudy()` once (so every section is ready in the DOM before the user opens it),
then calls `handleHashChange()` — which reads whatever's currently in the URL bar (or
defaults to Home if there's nothing there) and shows the right screen. This also means
a page reload, or a shared link with a hash in it, opens directly to that exact screen.

*(A `renderStudentLife()` function used to live here; it was deleted in Round 3 along
with the section it rendered — see §8, §11.)*

### 3.5 `assets/`
Holds the real images now used across the site:

| File | Source | Used for |
|---|---|---|
| `assets/vit-logo.png` | Cropped from the file you supplied at `images/logo to add.webp` (1334×1000, mostly transparent padding). Auto-detected the opaque bounding box via `ffmpeg`'s alpha-channel `cropdetect`, then cropped to a clean 1000×278 PNG with transparency preserved. | The full VIT logo lockup (mark + "VISHWAKARMA INSTITUTE OF TECHNOLOGY, PUNE" wordmark) — shown inside a white `.vit-brand-logo-wrap` chip in the navbar, the "CSE (AI & ML)" hero card, and the footer. |
| `assets/vit-logo-mark.png` | A tighter crop from the same source file, isolating just the compact icon mark (the blue "V" shape + small "VISHWAKARMA INSTITUTES VI" caption, no long wordmark text). 236×296 PNG, transparency preserved. | The offcanvas menu title, where the full wide wordmark would shrink to illegible size next to "Menu" — the compact mark stays legible at small sizes. |
| `assets/campus-photo.webp` | Direct copy of the file you supplied at `images/IMG to add.webp` (1024×768 campus building photo). | Background of the "CSE (AI & ML)" hero card on the Home page (`.vit-hero-card` in `css/style.css`), under a navy gradient overlay so the white text stays readable. |

Because the logo image already contains the full institute name, no separate text
wordmark is placed next to it anywhere on the page.

Your original `images/logo to add.webp` and `images/IMG to add.webp` files are left
untouched in the `images/` folder — only copies/derivatives were placed in `assets/`.

---

## 4. Branding / Theme Decisions

VIT's real site (`vit.edu`) uses a **dark navy-blue** header/navbar with a wordmark
logo, gold/maroon accent colours on ranking & accreditation badges, and a clean
sans-serif type system. Since the exact hex codes aren't exposed in the page's
inline styles, this project uses a close, professional interpretation:

| Variable | Hex | Used for |
|---|---|---|
| `--vit-navy` | `#0b1f4b` | Navbar, page headers, hero background, primary buttons/icons |
| `--vit-navy-2` | `#13306e` | Gradient partner colour for navbar/hero/banners |
| `--vit-maroon` | `#7a1730` | Hamburger button, "Track" accent border, stats strip, active states |
| `--vit-gold` | `#f4d47c` | Logo chip background, CTA button, active accordion badge, highlight text (lightened from an earlier, darker mustard tone `#e8b13a` at your request) |
| `--vit-gold-dark` | `#ddb457` | Hover/gradient partner shade for the gold accent |
| `--vit-bg` | `#f5f7fb` | Page background |

The logo (`.vit-brand-logo-wrap`) is the real VIT logo image (`assets/vit-logo.png`,
supplied by you) inside a small white rounded chip, giving consistent contrast whether
it sits on the navy navbar, the offcanvas menu, the photo-backed hero card, or the
dark footer.

Content authenticity was checked directly against **`vit.edu`** and **`vit.edu/about`**
(fetched while building this project) for: the tagline *"The Cradle of Achievers"*,
the founding year (1983), founder name, BRACT trust details, autonomous status
(2008-09), SPPU affiliation, and 12 UG programmes / 3,720 intake figures.

---

## 5. How the Academics Drill-Down Works

### 5.1 The requirement, restated
> Academics → pick **Year** (FY/SY/TY/B.Tech) → pick **EDI / CP / DT** → pick
> **Division A–F** → pick **Batch** (of 3) → pick **Group** (of 15, i.e. 5 per batch) →
> see that **Group's members**.

*(Round 3 briefly scoped `DIVISIONS` down to just `["E"]`, then Round 4 restored all
six — see §11. The `DIVISIONS` array in `data.js` is what controls this, and every
renderer already loops over it generically, so either direction is a one-line edit.)*

### 5.2 Why the data is *generated*, not hand-typed
Doing the maths: **4 years × 3 tracks × 6 divisions × 3 batches × 5 groups = 1,080
groups**, each with ~4–5 members ≈ **4,500+ individual member rows**. Hand-authoring
that in HTML or even in a hand-written JS array is not realistic (and nobody supplied
1,000+ real students' names/roll numbers). So `data.js` contains a **generator
function**, `buildAcademicsData()`, that builds this entire tree once, the moment the
page loads:

```js
ACADEMICS[year][trackCode][division] = {
  batches: [
    { id, label, groups: [ { id, label, projectTitle, members: [{ name, roll }] } ] }
  ]
}
```

For every Year/Track/Division combination it:
1. Splits **72 students** into **3 batches of 24**.
2. Splits each batch's 24 students into **5 groups** (sizes 5, 5, 5, 5, 4 — so 24 is
   covered exactly).
3. Assigns each member a **name** and a **roll number**.
4. Assigns each group a **project/topic title**.

### 5.3 Where the *names* come from — important disclaimer
Nobody has (or should fabricate) a real roster of actual VIT students. So member names
are produced by a small **deterministic name generator**: two pools of 50 common
Indian first names and 30 common surnames (`FIRST_NAMES` / `LAST_NAMES` in `data.js`)
are combined using a seeded hash (`seededIndex()` / `nameForSeed()`) keyed off the
exact position in the tree (year, division, batch, group, member index). This means:
- The same seed always produces the same name, so **the roster looks identical every
  time you reload the page** (nothing is random-per-visit, which would look broken).
- The names are **clearly placeholder/sample data** for demonstrating the navigation
  UI — not real students. This is also stated directly to the end-user in a small
  note (`.vit-data-note`) at the bottom of every Group's detail page:
  > "Roster shown is sample/placeholder data generated for this classwork demo…"

Roll numbers follow the pattern `AIML<AdmissionYearCode><Division><SequenceNo>`, e.g.
`AIML24A007` — a plausible-looking but fictional pattern, not a real VIT numbering
scheme.

### 5.4 Where the *project titles* come from — this part IS real
Each Group's `projectTitle` is **not** random text — it's picked (deterministically,
same seeding approach) from year-appropriate pools (`CP_POOL`, `EDI_POOL`, `DT_POOL`
in `data.js`) that were built directly from the syllabus PDF's own tables:

- **CP (Course Project) pool** — titles lifted from the *"List of Course Projects"*
  tables of ML2301 (Data Structures), ML2303 (OOP), ML2308 (AI), ML3003 (Machine
  Learning), ML3008 (Software Engineering), ML3009 (Cyber Security & Blockchain), etc.
  e.g. *"Finding Nearest Neighbours"*, *"Airline Reservation System"*, *"Credit Card
  Fraud Detection"*.
- **EDI (Engineering Design & Innovation) pool** — titles lifted from the *"List of
  Course Project Areas"* under ML2304 (Digital Electronics & Microprocessor) and the
  Engineering-Design-and-Innovation preamble's sample case studies, e.g. *"Weather
  Imaging CubeSat with Telemetry Transmission"*, *"Advanced Electronic Voting Machine
  (EVM)"*.
- **DT (Design Thinking) pool** — since the actual ML2001/HS-series "Design Thinking"
  course is about **research paper writing & patent filing** (per its syllabus
  content), this pool uses research/patent-style titles consistent with that course's
  real objective, e.g. *"Research Paper: AI Applications in Agriculture"*, *"Patent
  Draft: Smart IoT Sensing Device"*.

So while the **who** (student rosters) is placeholder, the **what** (project subject
matter) is grounded in your actual CSE (AI&ML) syllabus document.

### 5.5 The rendering logic (`script.js`)
A single JS object holds the current position in the tree:

```js
var academicsState = { year: null, track: null, div: null, batch: null, group: null };
```

`renderAcademics()` looks at how many of those five keys are filled in and renders
exactly one of six views:

| State filled so far | What's shown |
|---|---|
| *(none)* | 4 Year cards (FY / SY / TY / B.Tech) |
| year | 3 Track cards (EDI / CP / DT) |
| year + track | 6 Division buttons (A–F) |
| year + track + div | 3 Batch cards |
| year + track + div + batch | 5 Group cards (each showing its project title) |
| year + track + div + batch + group | The **Group detail view**: a navy banner with
the project title, and a member table (avatar initials, name, roll no.) |

Every clickable card/button carries a `data-select-*` attribute (`data-select-year`,
`data-select-track`, `data-select-div`, `data-select-batch`, `data-select-group`).
Five small delegated jQuery handlers at the bottom of the file catch these clicks and
push a new URL hash for the choice (see §5.6) — this "single state object, derived
from the URL, plus one render function" pattern is what lets a small amount of code
serve every possible group page, instead of writing each one by hand.

**Breadcrumb & Back button:** `renderBreadcrumb()` reads the same `academicsState`
object and prints a Bootstrap breadcrumb (`Academics > Second Year > Course Project >
Division A > Batch 2 > Group 3`) where every crumb except the last is a clickable link
(`data-crumb-level`) that jumps the hash back to that level. A dedicated **"Back"**
button (`#academicsBackBtn`) is also injected at every level below the top, stepping
back exactly one level at a time — both of these now go through the hash too (see
§5.6), which is what makes them (and the browser's own Back button) all agree with
each other.

### 5.6 Browser Back/Forward support (Round 3 addition)
Originally, navigating the site only toggled CSS classes — nothing told the browser a
"page" had changed, so clicking the browser's own **← Back / Forward →** arrows did
nothing useful. As of Round 3, navigation is routed entirely through `location.hash`:

- Top-level pages are `#home`, `#academics`, `#studyatvit`, `#about`.
- Academics drill-down levels extend that: `#academics/SY`, `#academics/SY/CP`,
  `#academics/SY/CP/E`, `#academics/SY/CP/E/b1`, `#academics/SY/CP/E/b1/g2`.
- **Every click** (menu links, drill-down cards, breadcrumb, Back button) calls
  `goTo(hash)`, which sets `location.hash`. Setting the hash is a real, lightweight
  browser navigation — it adds an entry to the browser's history **without reloading
  the page**.
- A single `$(window).on("hashchange", handleHashChange)` listener is the only place
  that actually reads the current hash and renders the matching screen. Because the
  browser fires `hashchange` for *any* way the hash changes — a click, typing a URL,
  or the user pressing Back/Forward — all of those paths now behave identically.
- `parseAcademicsHash()` validates each hash segment against the real `YEARS` /
  `TRACKS` / `DIVISIONS` / generated `ACADEMICS` data before trusting it, so a
  hand-edited or stale URL (e.g. an old link to a division that no longer exists)
  safely falls back instead of crashing.

This works entirely offline / from a local file — hash routing doesn't need a server,
unlike `history.pushState` with real paths.

---

## 6. About Section — Content Source

Everything under **About** is either:
- **Verbatim from the syllabus document** (`AIML-Syllabus_CSE_AIML_AY-25_26-S2.pdf`):
  Institute Vision, Institute Mission (4 points), Department Vision, Department
  Mission (4 points), all 4 PEOs, all 12 POs, all 3 PSOs — see pages 3–8 of that
  document, reproduced in `ABOUT_DATA` inside `data.js`.
- **Summarised from `vit.edu/about`** (fetched while building this site): the 1983
  founding date & founder, BRACT trust (est. 1975), the move to the Bibwewadi campus
  in 1987, becoming Maharashtra's first private autonomous engineering college in
  2008-09, 12 UG programmes, ~3,720 annual intake, and SPPU affiliation.

---

## 7. Study at VIT — Content Source

The **module accordion** is built entirely from the *"Course Structure"* tables inside
the syllabus document — specifically:
- **S.Y. Module III** (ML2301–ML2306 + MDM Discrete Mathematics + HSSM/CC courses)
- **S.Y. Module IV** (ML2307–ML2312 + MDM Data Visualization/IoT)
- **T.Y. Module V** (ML3001–ML3007 + Audit Course)
- **T.Y. Module VI** (ML3008–ML3012 + Coursera electives)
- **B.Tech Module VII** (Generative AI/Agentic AI electives, Major Project, or
  Internship track)
- **B.Tech Module VIII** (final electives + Major Project, or Internship track)

Each accordion panel shows the module's real subject codes/names and total credit
count exactly as tabulated in the syllabus's *"Course Structure"* pages (pp. 11–23).
**First Year (FY)** is intentionally **not** included as a Study-at-VIT module,
because the supplied syllabus document only covers Modules III–VIII (i.e. it starts
from Second Year) — FY content wasn't available to source honestly. FY *is* still
selectable in the **Academics** drill-down (per your requirement that FY/SY/TY/B.Tech
all be browsable), but its project pool there uses generic, clearly-introductory
placeholder titles rather than syllabus-sourced ones, since no FY syllabus was
provided.

---

## 8. Student Life / Extracurricular — Removed in Round 3

This section originally existed (a card grid titled "Life @ VIT," pulled from
`vit.edu`'s homepage "100+ Activities · 50+ Student Clubs" framing, with six category
cards: Co-Curricular Activities, Sports, Technical Clubs, SPDC, SCCG, and NSS & Social
Outreach). **You explicitly asked for it to be removed in Round 3** (see §11), so:
- The `<section id="studentlife">` block, its offcanvas menu link, and its footer link
  were deleted from `index.html`.
- The `EXTRACURRICULAR_DATA` object was deleted from `data.js`.
- The `renderStudentLife()` function and its Home-page tile were deleted from
  `script.js`.
- The now-unused `.vit-life-card` CSS rules were deleted from `style.css`.

It is documented here only for completeness/history — it is **not** part of the live
site anymore.

---

## 9. Known Limitations / Honesty Notes

- **This is a classwork prototype**, not the official VIT website — said explicitly in
  the footer.
- **Academics roster names are placeholder/sample data** (see §5.3) — said explicitly
  on every Group detail page.
- **Exact VIT brand hex codes** were not extractable from the live site's markup, so
  the colour theme is a close, professional approximation rather than a pixel-perfect
  match (see §4).
- **First Year (FY)** has no real syllabus to source Study-at-VIT content from (the
  provided PDF starts at S.Y. Module III), so FY is present only in the Academics
  drill-down with generic placeholder project titles (see §7).
- The page was verified with: `node -c` syntax checks on both JS files, a full
  execution of the data generator in Node (confirming student/group counts, correct
  5-5-5-5-4 group splits, zero duplicate roll numbers, and correct year-appropriate
  project-title lookups), a manual trace of the hash-routing functions against the
  real generated data (valid deep links parse correctly; invalid/removed values like
  a stale Division A link fail safely instead of crashing), and HTML/CSS tag & brace
  balance checks. **I do not have a browser-automation tool in this environment**, so
  I opened `index.html` in your default browser for you to visually confirm — please
  click through the menu, drill all the way down to a Group page, and try the
  browser's Back/Forward buttons at a few different levels to sanity-check everything
  yourself, and let me know if anything looks off.

---

## 10. Quick Reference — How to Extend

- **Add a real student roster:** replace the generator's output for a specific
  division in `buildAcademicsData()` (or just hand-edit the resulting `ACADEMICS`
  object) with real names/rolls.
- **Change which divisions are generated:** edit the `DIVISIONS` array in `data.js`
  (currently `["A", "B", "C", "D", "E", "F"]`) — the generator, every renderer, and the
  hash-routing validation all loop over this array generically, so nothing else needs
  to change either way.
- **Change colours:** edit the `--vit-*` variables at the top of `css/style.css`.
- **Add another menu section:** add a new `<section id="x" class="vit-section vit-page d-none">`
  in `index.html`, a matching `<a data-nav-target="x">` in the offcanvas menu, add
  `"x"` to the `VALID_PAGES` array in `script.js`, and a `renderX()` function called
  from the INIT block.
- **Add a 7th academic year or a 4th track:** add it to `YEARS`/`YEAR_LABELS` or
  `TRACKS` in `data.js` — the generator and all renderers already loop over these
  arrays, so nothing else needs to change.

---

## 11. Revision Log

### Round 2 (Requested Fixes)

1. **Real logo instead of the CSS "VI" badge** — you supplied the real logo at
   `images/logo to add.webp` (a large mostly-transparent PNG-style canvas). It was
   cropped to its actual content (`ffmpeg` alpha-channel `cropdetect`, see §3.5) and
   saved as `assets/vit-logo.png`. All four logo spots (navbar, offcanvas menu title,
   "CSE (AI & ML)" hero card, footer) now render it inside a white `.vit-brand-logo-wrap`
   chip via `<img src="assets/vit-logo.png">`. Since the logo image already spells out
   "Vishwakarma Institute of Technology, Pune," the redundant adjacent text wordmark
   that used to sit next to the old "VI" badge was removed from the navbar and footer.
2. **Lighter gold** — `--vit-gold` changed from the darker mustard `#e8b13a` to a
   lighter `#f4d47c` (and `--vit-gold-dark` from `#c8931f` to `#ddb457`) in
   `css/style.css`, per feedback that the original shade "looks ugly."
3. **Campus photo on the AIML hero card** — you supplied the campus building photo at
   `images/IMG to add.webp`; it was copied to `assets/campus-photo.webp` and is now the
   background of `.vit-hero-card` (the "CSE (AI & ML)" panel on the Home page), under a
   navy gradient overlay so the white text stays readable.
4. **Removed the sub-headline** under "Welcome to Vishwakarma Institute of
   Technology" ("Top Engineering College in Pune with 40+ Years of Excellence…") —
   deleted from `index.html` per request; the hero now goes straight from the title
   to the two CTA buttons.
5. **Instagram switched to the official handle** — updated everywhere it appears
   (navbar pill, offcanvas social row, footer icon, and `SITE.social.instagram` in
   `data.js`) from `@vit_pune` to the officially-provided
   `https://www.instagram.com/official_vitpune?igsh=MW53dzl1aDNsaWV2dg==`
   (displayed as `@official_vitpune`).

### Round 3 (Requested Fixes)

1. **Removed the Student Life / "Life @ VIT" section entirely** — per your explicit
   confirmation. See §8 for exactly what was deleted from each file.
2. **Academics scoped down to Division E only** — `const DIVISIONS = ["A", "B", "C",
   "D", "E", "F"];` became `const DIVISIONS = ["E"];` in `data.js`, per your explicit
   confirmation. Everything downstream (the generator, the Division-selection screen,
   the Track-card division-count text) already read from this array generically, so
   this one-line change was all that was needed — see §5.1, §10 to reverse it.
3. **Browser Back/Forward buttons now work** — this was the real bug behind "if I'm at
   the batch section I can't go back": the site never used the URL at all, so the
   browser had no navigation history to step through. Rewrote the whole navigation
   layer (`script.js` §1) around `location.hash` — see §5.6 for the full explanation.
   Every click (menu, drill-down cards, breadcrumb, Back button) now pushes a hash
   change instead of silently mutating in-memory state, so the native browser arrows,
   the on-page Back button, and the breadcrumb are all now driven by the exact same
   code path and can never disagree with each other.

### Round 4 (Requested Fixes)

1. **Divisions A–F restored** — your professor asked for all divisions back, so
   `const DIVISIONS = ["E"];` in `data.js` was reverted to
   `const DIVISIONS = ["A", "B", "C", "D", "E", "F"];`. The Academics tree is back to
   the full 1,080-group structure. No other file needed to change — every renderer and
   the hash-routing validation already read this array generically (this reversibility
   was the whole point of scoping it through one array in Round 3).
2. **Password-field validation — explicitly not implemented.** This was requested and
   then explicitly retracted ("dont do this") in the same message. There is no
   password field, login form, or any `<form>` at all anywhere in this project (it's a
   static informational site with no user input), so there was nothing to validate —
   confirmed by grepping the whole codebase for `password`/`<form` before responding.
3. **Study at VIT explicitly left untouched**, per your instruction to "keep it as it
   is" — no changes were made to that section in this round.

---

## 12. Full Source Code

Every code file in this project, in full, in one place. These are copies for
reference — the live files the browser actually loads are the ones at the paths
shown in each heading; edit those, not this README, if you want to change behaviour.

### 12.1 `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vishwakarma Institute of Technology, Pune | CSE (AI&amp;ML)</title>
  <meta name="description" content="Vishwakarma Institute of Technology, Pune. Academics, Student Life and Programme information for CSE (Artificial Intelligence &amp; Machine Learning)." />

  <!-- Bootstrap 5 CSS (CDN) -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <!-- Bootstrap Icons (CDN) -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
  <!-- Google Font -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

  <!-- Custom theme -->
  <link href="css/style.css" rel="stylesheet">

  <!-- Favicon (simple inline SVG "VI" mark) -->
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%230b1f4b'/%3E%3Ctext x='32' y='44' font-family='Arial' font-weight='bold' font-size='30' fill='white' text-anchor='middle'%3EVI%3C/text%3E%3C/svg%3E">
</head>
<body>

<!-- ==================== SKIP LINK (accessibility) ==================== -->
<a class="visually-hidden-focusable skip-link" href="#mainContent">Skip to main content</a>

<!-- ==================== TOP UTILITY STRIP ==================== -->
<div class="vit-utility-strip d-none d-md-block">
  <div class="container d-flex justify-content-between align-items-center py-1">
    <div class="small">
      <i class="bi bi-geo-alt-fill me-1"></i>Bibwewadi &amp; Kondhwa Campus, Pune
      <span class="mx-2">|</span>
      <i class="bi bi-telephone-fill me-1"></i><a href="tel:+912024411000" class="vit-utility-link">+91-20-2441 1000</a>
    </div>
    <div class="small">
      <i class="bi bi-mortarboard-fill me-1"></i>Autonomous Institute Affiliated to Savitribai Phule Pune University
    </div>
  </div>
</div>

<!-- ==================== MAIN NAVBAR ==================== -->
<header class="vit-navbar sticky-top">
  <div class="container">
    <div class="d-flex align-items-center justify-content-between py-2">

      <!-- LEFT: Logo -->
      <a href="#" class="vit-logo-link d-flex align-items-center text-decoration-none" data-nav-target="home">
        <span class="vit-brand-logo-wrap">
          <img src="assets/vit-logo.png" alt="Vishwakarma Institute of Technology, Pune">
        </span>
      </a>

      <!-- CENTER: Social handles -->
      <div class="d-none d-lg-flex align-items-center vit-social-center">
        <a href="https://www.instagram.com/official_vitpune?igsh=MW53dzl1aDNsaWV2dg==" target="_blank" rel="noopener" class="vit-social-pill">
          <i class="bi bi-instagram"></i> <span>@official_vitpune</span>
        </a>
        <a href="https://www.linkedin.com/school/vishwakarma-institute-of-technology-pune/" target="_blank" rel="noopener" class="vit-social-pill">
          <i class="bi bi-linkedin"></i> <span>VIT Pune</span>
        </a>
      </div>

      <!-- RIGHT: Menu trigger -->
      <button class="vit-menu-btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#vitMenu" aria-controls="vitMenu">
        <span class="d-none d-sm-inline me-2">Menu</span>
        <i class="bi bi-list"></i>
      </button>
    </div>
  </div>
</header>

<!-- ==================== OFFCANVAS MENU ==================== -->
<div class="offcanvas offcanvas-end vit-offcanvas" tabindex="-1" id="vitMenu" aria-labelledby="vitMenuLabel">
  <div class="offcanvas-header">
    <h5 class="offcanvas-title" id="vitMenuLabel"><span class="vit-brand-logo-wrap vit-brand-logo-sm"><img src="assets/vit-logo-mark.png" alt="VIT Pune"></span> Menu</h5>
    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
  <div class="offcanvas-body d-flex flex-column">
    <nav class="nav flex-column vit-menu-nav">
      <a class="nav-link" href="#" data-nav-target="home"><i class="bi bi-house-door-fill"></i> Home</a>
      <a class="nav-link" href="#" data-nav-target="academics"><i class="bi bi-mortarboard-fill"></i> Academics</a>
      <a class="nav-link" href="#" data-nav-target="studyatvit"><i class="bi bi-journal-bookmark-fill"></i> Study at VIT</a>
      <a class="nav-link" href="#" data-nav-target="about"><i class="bi bi-info-circle-fill"></i> About</a>
    </nav>
    <div class="mt-auto pt-4 vit-menu-social">
      <p class="small text-uppercase mb-2 opacity-75">Connect with us</p>
      <a href="https://www.instagram.com/official_vitpune?igsh=MW53dzl1aDNsaWV2dg==" target="_blank" rel="noopener" class="me-3"><i class="bi bi-instagram"></i></a>
      <a href="https://www.linkedin.com/school/vishwakarma-institute-of-technology-pune/" target="_blank" rel="noopener" class="me-3"><i class="bi bi-linkedin"></i></a>
      <a href="https://www.facebook.com/VishwakarmaInstituteOfTechnology" target="_blank" rel="noopener" class="me-3"><i class="bi bi-facebook"></i></a>
      <a href="https://twitter.com/vit_pune" target="_blank" rel="noopener" class="me-3"><i class="bi bi-twitter-x"></i></a>
      <a href="https://www.youtube.com/@vitpune" target="_blank" rel="noopener"><i class="bi bi-youtube"></i></a>
    </div>
  </div>
</div>

<!-- ==================== MAIN CONTENT (single page, section switching) ==================== -->
<main id="mainContent">

  <!-- ============================================================
       HOME / WELCOME SECTION
  ============================================================= -->
  <section id="home" class="vit-section vit-page">
    <div class="vit-hero">
      <div class="container py-5">
        <div class="row align-items-center gy-4">
          <div class="col-lg-7">
            <h1 class="vit-hero-title">Welcome to <span>Vishwakarma Institute<br>of Technology</span></h1>
            <div class="d-flex flex-wrap gap-3 mt-5">
              <button class="btn vit-btn-gold btn-lg" data-nav-target="academics">Explore Academics <i class="bi bi-arrow-right ms-1"></i></button>
              <button class="btn vit-btn-outline-light btn-lg" data-nav-target="about">About VIT</button>
            </div>
          </div>
          <div class="col-lg-5">
            <div class="vit-hero-card">
              <div class="d-flex justify-content-center">
                <span class="vit-brand-logo-wrap vit-brand-logo-lg">
                  <img src="assets/vit-logo.png" alt="Vishwakarma Institute of Technology, Pune">
                </span>
              </div>
              <h5 class="text-center mt-3 mb-1">CSE (AI &amp; ML)</h5>
              <p class="text-center small opacity-75 mb-0">Computer Science &amp; Engineering<br>(Artificial Intelligence &amp; Machine Learning)</p>
              <hr class="opacity-25">
              <p class="text-center small mb-0"><i class="bi bi-calendar-check me-1"></i>Structure &amp; Syllabus, A.Y. 2025-26</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats strip -->
    <div class="vit-stats-strip">
      <div class="container">
        <div class="row text-center g-3" id="statsStrip"><!-- injected by script.js --></div>
      </div>
    </div>

    <!-- Quick nav tiles -->
    <div class="container py-5">
      <div class="text-center mb-4">
        <h2 class="vit-section-title">Discover VIT</h2>
        <p class="vit-section-sub">Everything about academics, campus life and the CSE (AI&amp;ML) programme on one page.</p>
      </div>
      <div class="row g-4" id="homeTiles"><!-- injected by script.js --></div>
    </div>

    <!-- Accreditation strip -->
    <div class="vit-accred-strip">
      <div class="container py-4">
        <div class="row text-center g-3" id="accredStrip"><!-- injected by script.js --></div>
      </div>
    </div>
  </section>

  <!-- ============================================================
       ACADEMICS SECTION
  ============================================================= -->
  <section id="academics" class="vit-section vit-page d-none">
    <div class="vit-page-header">
      <div class="container">
        <h1><i class="bi bi-mortarboard-fill me-2"></i>Academics</h1>
        <p class="mb-0 opacity-75">B.Tech. Computer Science &amp; Engineering (Artificial Intelligence &amp; Machine Learning): Project &amp; Group Directory</p>
      </div>
    </div>
    <div class="container py-4">
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb vit-breadcrumb" id="academicsBreadcrumb"><!-- injected --></ol>
      </nav>
      <div id="academicsContent"><!-- injected by script.js --></div>
    </div>
  </section>

  <!-- ============================================================
       STUDY AT VIT SECTION
  ============================================================= -->
  <section id="studyatvit" class="vit-section vit-page d-none">
    <div class="vit-page-header">
      <div class="container">
        <h1><i class="bi bi-journal-bookmark-fill me-2"></i>Study at VIT</h1>
        <p class="mb-0 opacity-75" id="studyProgTitle"></p>
      </div>
    </div>
    <div class="container py-4">
      <div class="alert vit-alert-note"><i class="bi bi-info-circle me-2"></i><span id="studyNepNote"></span></div>
      <div class="accordion" id="studyAccordion"><!-- injected by script.js --></div>
    </div>
  </section>

  <!-- ============================================================
       ABOUT SECTION
  ============================================================= -->
  <section id="about" class="vit-section vit-page d-none">
    <div class="vit-page-header">
      <div class="container">
        <h1><i class="bi bi-info-circle-fill me-2"></i>About VIT</h1>
        <p class="mb-0 opacity-75">Our History, Vision, Mission &amp; Outcomes</p>
      </div>
    </div>
    <div class="container py-4">

      <div class="row g-4 mb-4">
        <div class="col-lg-8">
          <h3 class="vit-h3">Our Story</h3>
          <p id="aboutHistory" class="vit-body-text"></p>
        </div>
        <div class="col-lg-4">
          <div class="vit-info-card">
            <h6 class="text-uppercase small mb-3 opacity-75">Accreditations</h6>
            <ul class="list-unstyled mb-0" id="aboutAccredList"></ul>
          </div>
        </div>
      </div>

      <div class="row g-4 mb-4">
        <div class="col-md-6">
          <div class="vit-vm-card">
            <h5><i class="bi bi-eye-fill me-2"></i>Institute Vision</h5>
            <p id="instVision" class="mb-0"></p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="vit-vm-card">
            <h5><i class="bi bi-eye-fill me-2"></i>Department Vision</h5>
            <p id="deptVision" class="mb-0"></p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="vit-vm-card">
            <h5><i class="bi bi-flag-fill me-2"></i>Institute Mission</h5>
            <ul id="instMission" class="mb-0 ps-3"></ul>
          </div>
        </div>
        <div class="col-md-6">
          <div class="vit-vm-card">
            <h5><i class="bi bi-flag-fill me-2"></i>Department Mission</h5>
            <ul id="deptMission" class="mb-0 ps-3"></ul>
          </div>
        </div>
      </div>

      <h3 class="vit-h3">Programme Educational Objectives (PEOs)</h3>
      <div class="table-responsive mb-4">
        <table class="table vit-table">
          <thead><tr><th style="width:10%">PEO</th><th style="width:20%">Focus</th><th>Statement</th></tr></thead>
          <tbody id="peoTableBody"></tbody>
        </table>
      </div>

      <div class="row g-4 mb-4">
        <div class="col-md-6">
          <h3 class="vit-h3">Programme Outcomes (POs)</h3>
          <ol class="vit-numbered-list" id="poList"></ol>
        </div>
        <div class="col-md-6">
          <h3 class="vit-h3">Programme Specific Outcomes (PSOs)</h3>
          <ol class="vit-numbered-list" id="psoList"></ol>
        </div>
      </div>

    </div>
  </section>

</main>

<!-- ==================== FOOTER ==================== -->
<footer class="vit-footer">
  <div class="container py-5">
    <div class="row g-4">
      <div class="col-lg-4">
        <div class="mb-3">
          <span class="vit-brand-logo-wrap">
            <img src="assets/vit-logo.png" alt="Vishwakarma Institute of Technology, Pune">
          </span>
        </div>
        <p class="small opacity-75">Bansilal Ramnath Agarwal Charitable Trust's Autonomous Institute, Affiliated to Savitribai Phule Pune University.</p>
        <div class="mt-3">
          <a href="https://www.instagram.com/official_vitpune?igsh=MW53dzl1aDNsaWV2dg==" target="_blank" rel="noopener" class="vit-footer-icon"><i class="bi bi-instagram"></i></a>
          <a href="https://www.linkedin.com/school/vishwakarma-institute-of-technology-pune/" target="_blank" rel="noopener" class="vit-footer-icon"><i class="bi bi-linkedin"></i></a>
          <a href="https://www.facebook.com/VishwakarmaInstituteOfTechnology" target="_blank" rel="noopener" class="vit-footer-icon"><i class="bi bi-facebook"></i></a>
          <a href="https://twitter.com/vit_pune" target="_blank" rel="noopener" class="vit-footer-icon"><i class="bi bi-twitter-x"></i></a>
          <a href="https://www.youtube.com/@vitpune" target="_blank" rel="noopener" class="vit-footer-icon"><i class="bi bi-youtube"></i></a>
        </div>
      </div>
      <div class="col-lg-2 col-md-4 col-6">
        <h6 class="text-white mb-3">Explore</h6>
        <ul class="list-unstyled vit-footer-links">
          <li><a href="#" data-nav-target="home">Home</a></li>
          <li><a href="#" data-nav-target="academics">Academics</a></li>
          <li><a href="#" data-nav-target="studyatvit">Study at VIT</a></li>
          <li><a href="#" data-nav-target="about">About</a></li>
        </ul>
      </div>
      <div class="col-lg-3 col-md-4 col-6">
        <h6 class="text-white mb-3">Campuses</h6>
        <p class="small opacity-75 mb-2"><i class="bi bi-geo-alt-fill me-1"></i>Bibwewadi, Pune - 411037</p>
        <p class="small opacity-75 mb-0"><i class="bi bi-geo-alt-fill me-1"></i>Kondhwa Campus, Pune</p>
      </div>
      <div class="col-lg-3 col-md-4">
        <h6 class="text-white mb-3">Contact</h6>
        <p class="small opacity-75 mb-2"><i class="bi bi-telephone-fill me-1"></i>+91-20-2441 1000</p>
        <p class="small opacity-75 mb-0"><i class="bi bi-envelope-fill me-1"></i>info@vit.edu</p>
      </div>
    </div>
    <hr class="opacity-25 my-4">
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-center small opacity-75 gap-2">
      <span>&copy; 2026 Vishwakarma Institute of Technology, Pune. All rights reserved.</span>
      <span>Academic classwork prototype, built with Bootstrap 5 &amp; jQuery. Not the official VIT website.</span>
    </div>
  </div>
</footer>

<!-- ==================== SCRIPTS ==================== -->
<!-- jQuery (CDN) -->
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<!-- Bootstrap Bundle JS (CDN) - powers Offcanvas / Accordion / Collapse -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<!-- App data + logic -->
<script src="js/data.js"></script>
<script src="js/script.js"></script>
</body>
</html>
```

### 12.2 `css/style.css`

```css
/* ==========================================================================
   style.css
   VIT-Pune inspired theme: deep navy + maroon/gold accents.
   Layered on top of Bootstrap 5 (no other CSS framework used).
   ========================================================================== */

:root {
  --vit-navy: #0b1f4b;
  --vit-navy-2: #13306e;
  --vit-navy-dark: #071230;
  --vit-maroon: #7a1730;
  --vit-maroon-2: #9c1f3d;
  --vit-gold: #f4d47c;
  --vit-gold-dark: #ddb457;
  --vit-bg: #f5f7fb;
  --vit-text: #2b2f3a;
  --vit-text-muted: #5c6272;
  --vit-radius: 14px;
  --vit-shadow: 0 10px 30px rgba(11, 31, 75, 0.08);
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
  color: var(--vit-text);
  background-color: var(--vit-bg);
}

h1, h2, h3, h4, h5, h6, .vit-hero-title {
  font-family: 'Poppins', 'Segoe UI', sans-serif;
}

.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--vit-navy);
  color: #fff;
  padding: 8px 16px;
  z-index: 2000;
}
.skip-link:focus { top: 0; }

/* ---------------------------------------------------------------------- */
/* Utility strip                                                          */
/* ---------------------------------------------------------------------- */
.vit-utility-strip {
  background: var(--vit-navy-dark);
  color: #cdd6ea;
  font-size: 0.8rem;
}
.vit-utility-link { color: #cdd6ea; text-decoration: none; }
.vit-utility-link:hover { color: var(--vit-gold); }

/* ---------------------------------------------------------------------- */
/* Navbar                                                                  */
/* ---------------------------------------------------------------------- */
.vit-navbar {
  background: linear-gradient(180deg, var(--vit-navy) 0%, #0e2559 100%);
  box-shadow: 0 2px 12px rgba(0,0,0,0.18);
  z-index: 1030;
}

.vit-brand-logo-wrap {
  display: inline-flex;
  align-items: center;
  background: #fff;
  border-radius: 8px;
  padding: 6px 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.25);
}
.vit-brand-logo-wrap img { display: block; height: 34px; width: auto; }

.vit-brand-logo-sm { padding: 4px 9px; border-radius: 6px; margin-right: 8px; }
.vit-brand-logo-sm img { height: 20px; }

.vit-brand-logo-lg { padding: 12px 20px; border-radius: 12px; }
.vit-brand-logo-lg img { height: 48px; }

.vit-social-center { gap: 0.6rem; }
.vit-social-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #fff;
  text-decoration: none;
  font-size: 0.82rem;
  padding: 6px 12px;
  border: 1px solid rgba(255,255,255,0.25);
  border-radius: 30px;
  transition: all 0.2s ease;
}
.vit-social-pill:hover {
  background: var(--vit-gold);
  color: var(--vit-navy-dark);
  border-color: var(--vit-gold);
}

.vit-menu-btn {
  display: inline-flex;
  align-items: center;
  background: var(--vit-maroon);
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.05rem;
  transition: background 0.2s ease;
}
.vit-menu-btn:hover { background: var(--vit-maroon-2); }
.vit-menu-btn i { font-size: 1.3rem; }

/* Offcanvas menu */
.vit-offcanvas {
  background: linear-gradient(180deg, var(--vit-navy) 0%, var(--vit-navy-dark) 100%);
  color: #fff;
  width: 320px;
}
.vit-offcanvas .offcanvas-title { color: #fff; display:flex; align-items:center; }
.vit-menu-nav .nav-link {
  color: #dfe6f5;
  font-size: 1.05rem;
  font-weight: 500;
  padding: 14px 10px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  transition: all 0.2s ease;
}
.vit-menu-nav .nav-link i { width: 26px; display:inline-block; color: var(--vit-gold); }
.vit-menu-nav .nav-link:hover,
.vit-menu-nav .nav-link.active {
  color: var(--vit-gold);
  padding-left: 18px;
}
.vit-menu-social a { color: #cdd6ea; font-size: 1.3rem; }
.vit-menu-social a:hover { color: var(--vit-gold); }

/* ---------------------------------------------------------------------- */
/* Page / section base                                                    */
/* ---------------------------------------------------------------------- */
.vit-section { min-height: 60vh; }

.vit-page-header {
  background: linear-gradient(120deg, var(--vit-navy) 0%, var(--vit-navy-2) 100%);
  color: #fff;
  padding: 2.5rem 0;
  margin-bottom: 0;
}
.vit-page-header h1 { font-weight: 700; font-size: 2rem; margin-bottom: 0.35rem; }

.vit-section-title {
  font-weight: 700;
  color: var(--vit-navy);
}
.vit-section-sub { color: var(--vit-text-muted); }

.vit-h3 {
  font-weight: 700;
  color: var(--vit-navy);
  border-left: 5px solid var(--vit-maroon);
  padding-left: 12px;
  margin-bottom: 1rem;
}

.vit-body-text { color: var(--vit-text-muted); line-height: 1.8; }

/* ---------------------------------------------------------------------- */
/* Hero (Home)                                                             */
/* ---------------------------------------------------------------------- */
.vit-hero {
  background:
    radial-gradient(circle at 85% 20%, rgba(232,177,58,0.18), transparent 45%),
    linear-gradient(120deg, var(--vit-navy-dark) 0%, var(--vit-navy) 55%, var(--vit-navy-2) 100%);
  color: #fff;
}
.vit-hero .container { padding-top: 5.5rem; padding-bottom: 5.5rem; }
.vit-hero-title {
  font-weight: 800;
  font-size: clamp(1.9rem, 4vw, 3rem);
  line-height: 1.2;
  margin-bottom: 1rem;
}
.vit-hero-title span { color: var(--vit-gold); }
.vit-hero-sub { color: #cdd6ea; font-size: 1.05rem; max-width: 560px; }

.vit-btn-gold {
  background: var(--vit-gold);
  border-color: var(--vit-gold);
  color: var(--vit-navy-dark);
  font-weight: 600;
}
.vit-btn-gold:hover { background: var(--vit-gold-dark); border-color: var(--vit-gold-dark); color: var(--vit-navy-dark); }

.vit-btn-outline-light {
  border: 2px solid rgba(255,255,255,0.6);
  color: #fff;
  font-weight: 600;
  background: transparent;
}
.vit-btn-outline-light:hover { background: #fff; color: var(--vit-navy); }

.vit-hero-card {
  position: relative;
  background:
    linear-gradient(165deg, rgba(11,31,75,0.90) 0%, rgba(19,48,110,0.84) 100%),
    url('../assets/campus-photo.webp') center/cover no-repeat;
  border: 1px solid rgba(255,255,255,0.18);
  border-radius: var(--vit-radius);
  padding: 2rem 1.5rem;
  color: #fff;
  overflow: hidden;
  box-shadow: var(--vit-shadow);
}

/* Stats strip */
.vit-stats-strip {
  background: var(--vit-maroon);
  padding: 1.75rem 0;
  color: #fff;
}
.vit-stat-item .vit-stat-value {
  font-weight: 800;
  font-size: 1.9rem;
  font-family: 'Poppins', sans-serif;
  color: var(--vit-gold);
}
.vit-stat-item .vit-stat-label {
  font-size: 0.82rem;
  opacity: 0.9;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

/* Home tiles */
.vit-tile {
  background: #fff;
  border-radius: var(--vit-radius);
  box-shadow: var(--vit-shadow);
  padding: 1.75rem 1.5rem;
  height: 100%;
  border: 1px solid #eef0f6;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  cursor: pointer;
}
.vit-tile:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 34px rgba(11,31,75,0.14);
}
.vit-tile-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--vit-navy) 0%, var(--vit-navy-2) 100%);
  color: var(--vit-gold);
  font-size: 1.5rem;
  margin-bottom: 1rem;
}
.vit-tile h5 { font-weight: 700; color: var(--vit-navy); }
.vit-tile p { color: var(--vit-text-muted); font-size: 0.92rem; margin-bottom: 0; }

/* Accreditation strip */
.vit-accred-strip { background: #eef1f8; }
.vit-accred-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #fff;
  border: 1px solid #dde2ef;
  border-radius: 30px;
  padding: 10px 18px;
  font-weight: 600;
  font-size: 0.85rem;
  color: var(--vit-navy);
}
.vit-accred-chip i { color: var(--vit-maroon); }

/* ---------------------------------------------------------------------- */
/* Breadcrumb (Academics)                                                  */
/* ---------------------------------------------------------------------- */
.vit-breadcrumb {
  background: #fff;
  border: 1px solid #e5e9f2;
  border-radius: 10px;
  padding: 12px 18px;
  font-weight: 500;
}
.vit-breadcrumb .breadcrumb-item a {
  color: var(--vit-navy);
  text-decoration: none;
  cursor: pointer;
}
.vit-breadcrumb .breadcrumb-item a:hover { color: var(--vit-maroon); text-decoration: underline; }
.vit-breadcrumb .breadcrumb-item.active { color: var(--vit-maroon); font-weight: 600; }

/* ---------------------------------------------------------------------- */
/* Academics drill-down cards                                             */
/* ---------------------------------------------------------------------- */
.vit-grid-heading {
  font-weight: 700;
  color: var(--vit-navy);
  margin-bottom: 1.25rem;
}

.vit-drill-card {
  background: #fff;
  border: 1px solid #e5e9f2;
  border-radius: var(--vit-radius);
  padding: 1.5rem 1.25rem;
  height: 100%;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: center;
}
.vit-drill-card:hover {
  border-color: var(--vit-gold);
  box-shadow: var(--vit-shadow);
  transform: translateY(-4px);
}
.vit-drill-card .vit-drill-icon {
  width: 52px; height: 52px;
  border-radius: 50%;
  background: var(--vit-navy);
  color: var(--vit-gold);
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 0.75rem;
  font-weight: 700;
}
.vit-drill-card h6 { font-weight: 700; color: var(--vit-navy); margin-bottom: 0.25rem; }
.vit-drill-card small { color: var(--vit-text-muted); }

.vit-track-card {
  border-left: 5px solid var(--vit-maroon);
}
.vit-track-card .vit-drill-icon { background: var(--vit-maroon); }

.vit-div-btn {
  width: 100%;
  padding: 1.25rem 0.5rem;
  border-radius: var(--vit-radius);
  border: 2px solid var(--vit-navy);
  background: #fff;
  color: var(--vit-navy);
  font-weight: 700;
  font-size: 1.3rem;
  transition: all 0.2s ease;
}
.vit-div-btn:hover, .vit-div-btn:focus {
  background: var(--vit-navy);
  color: #fff;
}
.vit-div-btn small { display: block; font-size: 0.7rem; font-weight: 500; margin-top: 4px; }

.vit-group-card {
  background: #fff;
  border: 1px solid #e5e9f2;
  border-radius: var(--vit-radius);
  padding: 1.25rem;
  height: 100%;
  cursor: pointer;
  transition: all 0.2s ease;
}
.vit-group-card:hover { box-shadow: var(--vit-shadow); border-color: var(--vit-gold); }
.vit-group-card .vit-group-badge {
  display: inline-block;
  background: var(--vit-navy);
  color: var(--vit-gold);
  font-weight: 700;
  border-radius: 6px;
  padding: 3px 10px;
  font-size: 0.78rem;
  margin-bottom: 0.6rem;
}
.vit-group-card h6 { font-weight: 600; color: var(--vit-text); margin-bottom: 0.4rem; min-height: 2.6em; }
.vit-group-card .vit-group-meta { color: var(--vit-text-muted); font-size: 0.82rem; }

.vit-member-table thead th {
  background: var(--vit-navy);
  color: #fff;
  font-weight: 600;
  border: none;
}
.vit-member-table td { vertical-align: middle; }
.vit-member-avatar {
  width: 34px; height: 34px;
  border-radius: 50%;
  background: var(--vit-gold);
  color: var(--vit-navy-dark);
  display: inline-flex; align-items: center; justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  margin-right: 10px;
}

.vit-group-detail-card {
  background: linear-gradient(120deg, var(--vit-navy) 0%, var(--vit-navy-2) 100%);
  color: #fff;
  border-radius: var(--vit-radius);
  padding: 1.75rem;
  margin-bottom: 1.5rem;
}
.vit-group-detail-card h4 { font-weight: 700; margin-bottom: 0.25rem; }
.vit-group-detail-card .vit-project-title { color: var(--vit-gold); font-weight: 600; }

.vit-back-btn {
  border: 1px solid var(--vit-navy);
  color: var(--vit-navy);
  background: #fff;
  font-weight: 600;
  border-radius: 8px;
  padding: 8px 16px;
  margin-bottom: 1.25rem;
}
.vit-back-btn:hover { background: var(--vit-navy); color: #fff; }

.vit-data-note {
  font-size: 0.8rem;
  color: var(--vit-text-muted);
  border-top: 1px dashed #d6dbe8;
  padding-top: 10px;
  margin-top: 1.5rem;
}

/* ---------------------------------------------------------------------- */
/* Study at VIT accordion                                                 */
/* ---------------------------------------------------------------------- */
.vit-alert-note {
  background: #fff6e0;
  border: 1px solid var(--vit-gold);
  color: #6b4e04;
  border-radius: 10px;
}
#studyAccordion .accordion-button {
  font-weight: 700;
  color: var(--vit-navy);
  background: #fff;
}
#studyAccordion .accordion-button:not(.collapsed) {
  background: var(--vit-navy);
  color: #fff;
}
#studyAccordion .accordion-button:not(.collapsed) .vit-module-badge {
  background: var(--vit-gold);
  color: var(--vit-navy-dark);
}
.vit-module-badge {
  background: var(--vit-maroon);
  color: #fff;
  font-size: 0.72rem;
  padding: 3px 10px;
  border-radius: 20px;
  margin-left: 10px;
}
#studyAccordion .accordion-body ul { margin-bottom: 0; }
#studyAccordion .accordion-body li { padding: 4px 0; color: var(--vit-text-muted); }

/* ---------------------------------------------------------------------- */
/* About section                                                          */
/* ---------------------------------------------------------------------- */
.vit-vm-card {
  background: #fff;
  border-radius: var(--vit-radius);
  border: 1px solid #e5e9f2;
  padding: 1.5rem;
  height: 100%;
  box-shadow: var(--vit-shadow);
}
.vit-vm-card h5 { color: var(--vit-navy); font-weight: 700; }
.vit-vm-card p, .vit-vm-card li { color: var(--vit-text-muted); }
.vit-vm-card li { margin-bottom: 6px; }

.vit-info-card {
  background: var(--vit-navy);
  color: #fff;
  border-radius: var(--vit-radius);
  padding: 1.5rem;
}
.vit-info-card li { padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.12); font-size: 0.92rem; }
.vit-info-card li:last-child { border-bottom: none; }
.vit-info-card li i { color: var(--vit-gold); margin-right: 8px; }

.vit-table thead th { background: var(--vit-navy); color: #fff; border: none; }
.vit-table td { color: var(--vit-text-muted); }

.vit-numbered-list li { color: var(--vit-text-muted); margin-bottom: 8px; padding-left: 4px; }

/* ---------------------------------------------------------------------- */
/* Footer                                                                  */
/* ---------------------------------------------------------------------- */
.vit-footer {
  background: var(--vit-navy-dark);
  color: #cdd6ea;
}
.vit-footer h6 { font-weight: 700; }
.vit-footer-links li { margin-bottom: 8px; }
.vit-footer-links a { color: #cdd6ea; text-decoration: none; font-size: 0.92rem; }
.vit-footer-links a:hover { color: var(--vit-gold); }
.vit-footer-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px; height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.25);
  color: #fff;
  margin-right: 8px;
  text-decoration: none;
}
.vit-footer-icon:hover { background: var(--vit-gold); border-color: var(--vit-gold); color: var(--vit-navy-dark); }

/* ---------------------------------------------------------------------- */
/* Misc / responsive                                                      */
/* ---------------------------------------------------------------------- */
@media (max-width: 575.98px) {
  .vit-brand-logo-wrap img { height: 26px; }
  .vit-hero-title { font-size: 1.6rem; }
}

.vit-fade-in { animation: vitFadeIn 0.35s ease; }
@keyframes vitFadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
```

### 12.3 `js/data.js`

```javascript
/* ==========================================================================
   data.js
   --------------------------------------------------------------------------
   Single source of truth for every piece of content shown on the page:
     1. Site-wide constants (branding, socials)
     2. About-section content   (Vision / Mission / PEO / PO / PSO)
     3. Study-at-VIT content    (Programme structure + Semester-wise subjects)
     4. Academics drill-down data, GENERATED programmatically:
          Year -> Track(EDI/CP/DT) -> Division -> Batch -> Group -> Members

   NOTE ON THE ACADEMICS ROSTER DATA
   --------------------------------------------------------------------------
   Real student names / PRNs are not available to this project, so the
   roster (division -> batch -> group -> member) is SAMPLE / PLACEHOLDER
   data, generated deterministically from name pools below. It exists to
   demonstrate the navigation structure the professor asked for
   (Year > EDI/CP/DT > Division A-F > Batch > Group > Members).
   ========================================================================== */

const SITE = {
  name: "Vishwakarma Institute of Technology",
  shortName: "VIT",
  tagline: "The Cradle of Achievers",
  subTagline: "Top Engineering College in Pune with 40+ Years of Excellence",
  trust: "Bansilal Ramnath Agarwal Charitable Trust's",
  affiliation: "An Autonomous Institute Affiliated to Savitribai Phule Pune University",
  address1: "Bibwewadi, Pune - 411037, Maharashtra, India",
  address2: "Kondhwa Campus, Pune, Maharashtra, India",
  phone: "+91-20-2441 1000",
  email: "info@vit.edu",
  social: {
    instagram: { handle: "@official_vitpune", url: "https://www.instagram.com/official_vitpune?igsh=MW53dzl1aDNsaWV2dg==" },
    linkedin: { handle: "VIT Pune", url: "https://www.linkedin.com/school/vishwakarma-institute-of-technology-pune/" },
    facebook: "https://www.facebook.com/VishwakarmaInstituteOfTechnology",
    twitter: "https://twitter.com/vit_pune",
    youtube: "https://www.youtube.com/@vitpune"
  },
  established: 1983,
  autonomousSince: "2008-09",
  founder: "Shri Rajkumarjee Agarwal"
};

/* --------------------------------------------------------------------------
   ABOUT SECTION CONTENT
   Source: VIT Pune AIML Syllabus AY 2025-26 document (Vision/Mission/PEO/PO/PSO
   pages) + www.vit.edu/about/
   -------------------------------------------------------------------------- */
const ABOUT_DATA = {
  history: `Vishwakarma Institute of Technology was established on 1 September 1983 by
    founder Shri Rajkumarjee Agarwal, under the aegis of the Bansilal Ramnath
    Agarwal Charitable Trust (BRACT), founded 16 June 1975. The institute moved
    to its present Bibwewadi campus in 1987 and became Maharashtra's first
    private, self-financed autonomous engineering college in 2008-09. VIT is
    permanently affiliated with Savitribai Phule Pune University and offers
    12 undergraduate engineering programmes with an annual intake of over
    3,720 students.`,
  instituteVision: `To be a globally acclaimed Institute in Technical Education and Research
    for holistic Socio-economic development.`,
  instituteMission: [
    "To ensure that 100% students are employable and employed in Industry, Higher Studies, become Entrepreneurs, Civil / Defense Services / Govt. Jobs and other areas like Sports and Theatre.",
    "To strengthen Academic Practices in terms of Curriculum, Pedagogy, Assessment and Faculty Competence.",
    "Promote Research Culture among Students and Faculty through Projects and Consultancy.",
    "To make students Socially Responsible Citizens."
  ],
  deptVision: `To be an academic excellence center for developing globally competent
    engineers and researchers for holistic Socio-economic development.`,
  deptMission: [
    "To ensure students' employability and entrepreneurial skills through knowledge of principles of computing, Artificial Intelligence, Machine Learning and Soft skills.",
    "To enhance academic excellence through effectual course contents, rigorous hands-on and active participation of industry in the Artificial Intelligence and Machine learning domain.",
    "To cultivate research culture by investigating complex problems by using computing, Artificial Intelligence and Machine learning approach.",
    "To develop a sense of responsibility and ethics among students to make them responsible citizens."
  ],
  peos: [
    { code: "PEO1", focus: "Core competence", text: "Demonstrate core competence in principles of computing and AIML based Technologies." },
    { code: "PEO2", focus: "Breadth", text: "Apply engineering knowledge to solve industry problems with creative and innovative design, development tools and AIML techniques." },
    { code: "PEO3", focus: "Professionalism", text: "Develop ethical and professional practices effectively to gain desired soft skills in social and global context." },
    { code: "PEO4", focus: "Learning Environment", text: "Aim for continuing education and entrepreneurship in emerging areas of computing and AIML." }
  ],
  pos: [
    "Engineering Knowledge", "Problem Analysis", "Design/Development of Solutions",
    "Conduct Investigations of Complex Problems", "Modern Tool Usage",
    "The Engineer and Society", "Environment and Sustainability", "Ethics",
    "Individual and Team Work", "Communication", "Project Management and Finance",
    "Life-long Learning"
  ],
  psos: [
    "Demonstrate competence in programming with sound knowledge of principles of computing.",
    "Formulate coherent design, execute proficient implementation, and conduct testing to solve real world problems using software paradigms and AIML methodologies.",
    "Adapt and exhibit skills in emerging domains of computer science, engineering and technology."
  ],
  stats: [
    { label: "Years of Excellence", value: "40+" },
    { label: "UG Programmes", value: "12" },
    { label: "Annual Intake", value: "3720+" },
    { label: "Student Clubs", value: "50+" },
    { label: "Accreditation", value: "NAAC A++" }
  ],
  accreditations: ["NAAC A++", "AICTE Approved", "NBA Accredited", "Autonomous (2008-09 to 2030)", "Affiliated to SPPU"]
};

/* --------------------------------------------------------------------------
   STUDY AT VIT — Programme + Module structure
   Source: CSE (AI&ML) Structure & Syllabus, AY 2025-26 document
   -------------------------------------------------------------------------- */
const STUDY_DATA = {
  programme: "B.Tech. Computer Science & Engineering (Artificial Intelligence and Machine Learning)",
  academicYear: "2025-26",
  nepNote: "Curriculum designed as per NEP nomenclature: BSC, ESC, PCC, PEC, ELC, MD, MDOE, CC, HSSM, IKS, FP and INT course categories.",
  modules: [
    {
      year: "Second Year (S.Y.)",
      moduleLabel: "Module III",
      credits: 21,
      subjects: [
        "ML2301: Fundamentals of Data Structures",
        "ML2302: Database Management Systems",
        "ML2303: Object Oriented Programming",
        "ML2304: Digital Electronics and Microprocessor",
        "MLM001: Multidisciplinary Minor: Discrete Mathematics",
        "HS2002: From Campus to Corporate: I",
        "HS2001: Reasoning and Aptitude Development",
        "ML2001: Design Thinking: III",
        "ML2002: Engineering Design and Innovation: III"
      ]
    },
    {
      year: "Second Year (S.Y.)",
      moduleLabel: "Module IV",
      credits: 21,
      subjects: [
        "ML2307: Advanced Data Structures",
        "ML2308: Artificial Intelligence",
        "ML2309: Operating Systems",
        "ML2310: Automata Theory and Compiler Design",
        "MM0302 / MM0303: MDM: Data Visualization / Internet of Things",
        "HS2003: From Campus to Corporate: 2",
        "ML2311: Design Thinking: 4",
        "ML2312: Engineering Design and Innovation: 2"
      ]
    },
    {
      year: "Third Year (T.Y.)",
      moduleLabel: "Module V",
      credits: 24,
      subjects: [
        "ML3001: Computer Network Technology",
        "ML3002: Design and Analysis of Algorithms",
        "ML3003: Machine Learning",
        "ML3004: Cloud Computing",
        "ML3005: Design Thinking: 5",
        "ML3007: Engineering Design & Innovation: 5",
        "Audit Course (Industrial Robotics / Smart City / Data Engineering)"
      ]
    },
    {
      year: "Third Year (T.Y.)",
      moduleLabel: "Module VI",
      credits: 24,
      subjects: [
        "ML3008: Software Engineering",
        "ML3009: Cyber Security and Blockchain",
        "ML3010: Deep Learning",
        "Coursera Courses (IBM Full Stack / Power BI / Google Data Analytics / UX Design)",
        "ML3011: Design Thinking: 6",
        "ML3012: Engineering Design and Innovation: 6"
      ]
    },
    {
      year: "Final Year (B.Tech.)",
      moduleLabel: "Module VII",
      credits: 16,
      subjects: [
        "ML4001 / ML4016: Generative AI / Agentic AI",
        "ML4015: Deep Learning for Computer Vision / Parallel Computer Architecture (Swayam)",
        "LinkedIn Learning Electives (LLM, Prompt Engineering, Power BI, AWS, etc.)",
        "ML4009: Major Project",
        "OR Industry / Project / Research Internship"
      ]
    },
    {
      year: "Final Year (B.Tech.)",
      moduleLabel: "Module VIII",
      credits: 16,
      subjects: [
        "ML4016: Generative AI / Agentic AI",
        "ML4015: Parallel Computer Architecture (Swayam)",
        "ML4018: Major Project",
        "OR Industry / Project / Research / Global Internship"
      ]
    }
  ]
};

/* --------------------------------------------------------------------------
   ACADEMICS DRILL-DOWN DATA GENERATOR
   -------------------------------------------------------------------------- */
const YEARS = ["FY", "SY", "TY", "BTech"];
const YEAR_LABELS = {
  FY: "First Year",
  SY: "Second Year",
  TY: "Third Year",
  BTech: "Final Year (B.Tech.)"
};
const TRACKS = [
  { code: "EDI", label: "Engineering Design & Innovation" },
  { code: "CP", label: "Course Project" },
  { code: "DT", label: "Design Thinking" }
];
const DIVISIONS = ["A", "B", "C", "D", "E", "F"];
const BATCHES_PER_DIV = 3;
const GROUPS_PER_BATCH = 5;
const STUDENTS_PER_DIV = 72; // -> 24 per batch -> ~4-5 per group

/* Real project / topic pools lifted from the syllabus "List of Course
   Projects" / "List of Project Areas" tables, bucketed per academic year. */
const CP_POOL = {
  FY: [
    "Basic Calculator using C", "Student Marks Analyzer", "Simple Library Catalogue",
    "Number Pattern Generator", "Matrix Operations Tool", "Temperature Converter Utility",
    "Basic Inventory Tracker", "Text-based Quiz Game", "Simple Banking Simulation",
    "Unit Converter Application"
  ],
  SY: [
    "Finding Nearest Neighbours", "Calendar Application using File Handling", "Path Finder in Maze",
    "Word Completion Using Trie", "Bloom Filters", "Library Management System",
    "Scheduling Applications and Simulation", "Shortest Path Applications (TSP)",
    "Efficient Storage and Data Retrieval System", "Gaming Application", "Cash Flow Minimizer",
    "Students' Grade Checker", "Airline Reservation System", "Course Management System",
    "Data Visualization Software", "Electricity Billing System", "e-Healthcare Management System",
    "Online Bank Management System", "Inventory Management for E-Commerce",
    "Stock Market Price Prediction", "Object Identification / Detection", "Pick-and-Drop Robotic Arm",
    "Smart City Water / Light Management System", "Automatic Interview Conduction System",
    "College Enquiry ChatBot"
  ],
  TY: [
    "Stock Market Price Prediction", "Housing Prices Prediction", "Sign Language Text Identification",
    "Iris Flowers Classification", "Fake News Detection", "MNIST Digit Classification",
    "Bitcoin Price Predictor", "Credit Card Fraud Detection", "Customer Segmentation",
    "Automated Parking Lot Identifier", "Healthcare Software Platform", "Financial Application Suite",
    "Smart Project Administrative System", "Translator for Agriculture Advisory",
    "Steganography for Image / Video Security", "Secure Video Conferencing App",
    "Decentralized Peer-to-Peer Carpooling", "Decentralized Skill Verification System",
    "Plant Disease Detection using CNN", "Brain Tumor Segmentation (Deep Learning)"
  ],
  BTech: [
    "Major Project: Generative AI Application", "Major Project: Agentic AI Workflow Automation",
    "Industry Internship Capstone", "Research Internship Publication", "AI Research Paper & Patent Filing",
    "LLM-based Enterprise Assistant", "Multi-Agent System for Business Process Automation",
    "Cloud-Native AI Deployment Pipeline", "Computer Vision for Smart Manufacturing",
    "Retrieval-Augmented Generation System"
  ]
};
const EDI_POOL = {
  FY: [
    "Basic Sensor Interfacing Kit", "LED Pattern Controller", "Simple IoT Weather Display",
    "Mini Robotic Arm Prototype", "Line Following Robot", "Digital Clock Design"
  ],
  SY: [
    "Weather Imaging CubeSat with Telemetry Transmission", "E-bike Speed Controller System",
    "Air & Water Pollution Sensing Smart Watch", "Solar Sea Weather & Pollution Transmitter Buoy",
    "Coin-Operated Water ATM with Bottle Dispenser", "Multi-City Load Shedding System using ARM",
    "Wireless Biomedical Parameter Monitoring System", "ARM & RFID Based Security System",
    "Advanced Electronic Voting Machine (EVM)", "Deployable Soil-Moisture Detection Product",
    "Deployable Smoke-Detection Product", "Deployable Motion-Detection Product"
  ],
  TY: [
    "Smart City Traffic Congestion Management", "Smart Healthcare Monitoring Wearable",
    "Industry 4.0 Predictive Maintenance Rig", "IoT-based Smart Agriculture Advisory System",
    "Autonomous Delivery Robot Prototype", "Gesture-Controlled Assistive Device",
    "Smart Energy Grid Load Balancer", "AI-Powered Waste Segregation System"
  ],
  BTech: [
    "Capstone: Autonomous Multi-Agent Robotics", "Capstone: Smart Campus IoT Ecosystem",
    "Capstone: AI-driven Precision Agriculture Platform", "Capstone: Industry 4.0 Digital Twin",
    "Capstone: Assistive Technology for Differently-Abled", "Capstone: Renewable Energy Smart Grid"
  ]
};
const DT_POOL = {
  FY: [
    "Literature Review: Basics of Computing Research", "Introduction to IPR & Patent Awareness",
    "Design Thinking Ideation Workshop Output", "Problem Identification Brief"
  ],
  SY: [
    "Research Paper: Data Structures for Efficient Retrieval", "Patent Draft: Smart IoT Sensing Device",
    "Research Paper: Trends in Digital Electronics", "Literature Survey: Database Optimization Techniques",
    "Research Paper: AI Applications in Agriculture", "Patent Draft: Automated Voting Mechanism"
  ],
  TY: [
    "Research Paper: Machine Learning for Healthcare Diagnostics", "Patent Draft: Cloud-based Resource Scheduler",
    "Research Paper: Cybersecurity in Blockchain Networks", "Literature Survey: Deep Learning Architectures",
    "Research Paper: Software Engineering Best Practices", "Patent Draft: Secure IoT Communication Protocol"
  ],
  BTech: [
    "Research Publication: Generative AI in Industry", "Patent Filing: Agentic AI Workflow System",
    "Research Publication: LLM Fine-Tuning Techniques", "Business Plan: AI Startup Proposal",
    "Research Publication: Ethics in Autonomous Systems", "Patent Filing: Multi-Agent Coordination Framework"
  ]
};
function poolFor(trackCode, year) {
  const pool = trackCode === "EDI" ? EDI_POOL : trackCode === "DT" ? DT_POOL : CP_POOL;
  return pool[year] || pool.SY;
}

/* Deterministic name generator so the roster is stable across reloads
   without hand-authoring individual names. Placeholder data only. */
const FIRST_NAMES = [
  "Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Sai", "Reyansh", "Krishna", "Ishaan", "Rohan",
  "Ananya", "Diya", "Isha", "Kavya", "Myra", "Prisha", "Riya", "Saanvi", "Siya", "Tara",
  "Aryan", "Dhruv", "Kabir", "Laksh", "Neel", "Om", "Parth", "Rudra", "Shaurya", "Yash",
  "Aditi", "Anika", "Avni", "Bhavya", "Charvi", "Gauri", "Ira", "Jiya", "Kiara", "Meera",
  "Rahul", "Karan", "Amit", "Nikhil", "Varun", "Sanjay", "Pranav", "Aniket", "Gaurav", "Sarthak"
];
const LAST_NAMES = [
  "Sharma", "Verma", "Patil", "Kulkarni", "Deshmukh", "Joshi", "Kadam", "Shinde", "Pawar", "Jadhav",
  "Gupta", "Iyer", "Nair", "Reddy", "Rao", "Chavan", "Bhosale", "More", "Salunkhe", "Naik",
  "Agarwal", "Mehta", "Shah", "Bansal", "Chopra", "Kapoor", "Malhotra", "Bhatt", "Trivedi", "Save"
];
function seededIndex(seed, mod) {
  // simple deterministic pseudo-random using a multiplicative hash
  let h = seed * 2654435761 % 2 ** 32;
  h = (h ^ (h >>> 15)) >>> 0;
  return h % mod;
}
function nameForSeed(seed) {
  const f = FIRST_NAMES[seededIndex(seed * 3 + 1, FIRST_NAMES.length)];
  const l = LAST_NAMES[seededIndex(seed * 7 + 5, LAST_NAMES.length)];
  return `${f} ${l}`;
}

/**
 * Builds the full Academics tree once at page load.
 * Structure:
 * ACADEMICS[year][trackCode][division] = {
 *   batches: [ { id, label, groups: [ { id, label, projectTitle, members: [{name, roll}] } ] } ]
 * }
 */
function buildAcademicsData() {
  const data = {};
  const yearIndex = { FY: 0, SY: 1, TY: 2, BTech: 3 };

  YEARS.forEach((year) => {
    data[year] = {};
    TRACKS.forEach((track) => {
      data[year][track.code] = {};
      DIVISIONS.forEach((div, divIdx) => {
        const rosterSeedBase =
          yearIndex[year] * 100000 + divIdx * 1000 + track.code.charCodeAt(0) * 13;

        const batches = [];
        let rollCounter = 1;
        for (let b = 1; b <= BATCHES_PER_DIV; b++) {
          const groups = [];
          const studentsInBatch = Math.round(STUDENTS_PER_DIV / BATCHES_PER_DIV); // 24
          const pool = poolFor(track.code, year);

          for (let g = 1; g <= GROUPS_PER_BATCH; g++) {
            // distribute 24 students across 5 groups (5,5,5,5,4)
            const baseSize = Math.floor(studentsInBatch / GROUPS_PER_BATCH);
            const extra = g <= studentsInBatch % GROUPS_PER_BATCH ? 1 : 0;
            const groupSize = baseSize + extra;

            const members = [];
            for (let m = 0; m < groupSize; m++) {
              const seed = rosterSeedBase + b * 500 + g * 37 + m;
              members.push({
                name: nameForSeed(seed),
                roll: `AIML${String(25 - yearIndex[year]).padStart(2, "0")}${div}${String(
                  rollCounter
                ).padStart(3, "0")}`
              });
              rollCounter++;
            }

            const titleIdx = seededIndex(rosterSeedBase + b * 11 + g, pool.length);
            groups.push({
              id: `g${g}`,
              label: `Group ${g}`,
              projectTitle: pool[titleIdx],
              members
            });
          }

          batches.push({ id: `b${b}`, label: `Batch ${b}`, groups });
        }

        data[year][track.code][div] = { batches };
      });
    });
  });

  return data;
}

const ACADEMICS = buildAcademicsData();
```

### 12.4 `js/script.js`

```javascript
/* ==========================================================================
   script.js
   All interactivity for the single-page VIT site, written with jQuery only
   (Bootstrap's bundled JS is used strictly for its components: Offcanvas
   menu and the Accordion in "Study at VIT" — no other JS framework/library
   is used anywhere in this project).
   ========================================================================== */

$(function () {

  /* ======================================================================
     1. SECTION NAVIGATION (single-page section switching)
     --------------------------------------------------------------------
     Routed entirely through the URL hash (#page or #academics/y/t/d/b/g)
     so the browser's native Back/Forward buttons work: every click here
     just changes location.hash, and a single "hashchange" handler is what
     actually swaps the visible page / drill-down level. That handler is
     also what runs on page load, so a reload or a shared link lands on
     the right screen too.
     ====================================================================== */
  var VALID_PAGES = ["home", "academics", "studyatvit", "about"];

  function showPage(target) {
    $(".vit-page").addClass("d-none");
    $("#" + target).removeClass("d-none").addClass("vit-fade-in");

    // Highlight active link in the offcanvas menu
    $(".vit-menu-nav .nav-link").removeClass("active");
    $('.vit-menu-nav .nav-link[data-nav-target="' + target + '"]').addClass("active");

    // Close the offcanvas menu if it is open
    var offcanvasEl = document.getElementById("vitMenu");
    var offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasEl);
    if (offcanvasInstance) offcanvasInstance.hide();

    // Scroll back to top of the page content
    $("html, body").animate({ scrollTop: 0 }, 200);
  }

  // Rebuilds academicsState from the hash segments after "academics"
  // (year, track, div, batch, group), validating each against real data
  // so a hand-edited/garbage hash just falls back to whatever's valid.
  function parseAcademicsHash(parts) {
    var state = { year: null, track: null, div: null, batch: null, group: null };
    if (parts[0] && YEARS.indexOf(parts[0]) !== -1) {
      state.year = parts[0];
      var trackMatch = parts[1] && TRACKS.some(function (t) { return t.code === parts[1]; });
      if (trackMatch) {
        state.track = parts[1];
        if (parts[2] && DIVISIONS.indexOf(parts[2]) !== -1) {
          state.div = parts[2];
          var batches = ACADEMICS[state.year][state.track][state.div].batches;
          var batchObj = parts[3] && batches.find(function (b) { return b.id === parts[3]; });
          if (batchObj) {
            state.batch = batchObj.id;
            var groupObj = parts[4] && batchObj.groups.find(function (g) { return g.id === parts[4]; });
            if (groupObj) state.group = groupObj.id;
          }
        }
      }
    }
    return state;
  }

  // Builds a "#academics/y/t/d/b/g" hash from a (partial) state object,
  // stopping at the first missing piece.
  function academicsHash(state) {
    var segs = ["academics"];
    if (!state.year) return segs.join("/");
    segs.push(state.year);
    if (!state.track) return segs.join("/");
    segs.push(state.track);
    if (!state.div) return segs.join("/");
    segs.push(state.div);
    if (!state.batch) return segs.join("/");
    segs.push(state.batch);
    if (state.group) segs.push(state.group);
    return segs.join("/");
  }

  function handleHashChange() {
    var parts = location.hash.replace(/^#/, "").split("/").filter(Boolean);
    var page = parts[0] && VALID_PAGES.indexOf(parts[0]) !== -1 ? parts[0] : "home";

    if (page === "academics") {
      academicsState = parseAcademicsHash(parts.slice(1));
      renderAcademics();
    }

    showPage(page);
  }

  // Sets the hash (triggering handleHashChange via "hashchange"). If the
  // target hash is already current, hashchange won't fire on its own, so
  // re-run the handler manually (e.g. re-clicking "Academics" while deep
  // in the drill-down still needs to reset it — that case sets a
  // *different* hash so it's fine; this guards the identical-hash case).
  function goTo(hash) {
    if (location.hash === "#" + hash) handleHashChange();
    else location.hash = hash;
  }

  // Any element with data-nav-target (navbar logo, offcanvas links, hero
  // buttons, home tiles, footer links) triggers section navigation.
  $(document).on("click", "[data-nav-target]", function (e) {
    e.preventDefault();
    goTo($(this).data("nav-target"));
  });

  $(window).on("hashchange", handleHashChange);

  /* ======================================================================
     2. HOME SECTION — stats strip, quick tiles, accreditation strip
     ====================================================================== */
  function renderHome() {
    // Stats strip
    var $stats = $("#statsStrip").empty();
    ABOUT_DATA.stats.forEach(function (s) {
      $stats.append(
        '<div class="col-6 col-md-2 vit-stat-item">' +
          '<div class="vit-stat-value">' + s.value + "</div>" +
          '<div class="vit-stat-label">' + s.label + "</div>" +
        "</div>"
      );
    });

    // Quick nav tiles
    var tiles = [
      { icon: "bi-mortarboard-fill", title: "Academics", desc: "Browse Year → EDI / CP / DT → Division → Batch → Group → Members.", target: "academics" },
      { icon: "bi-journal-bookmark-fill", title: "Study at VIT", desc: "CSE (AI & ML) programme structure, modules and subjects.", target: "studyatvit" },
      { icon: "bi-info-circle-fill", title: "About VIT", desc: "Our history, vision, mission and programme outcomes.", target: "about" }
    ];
    var $tiles = $("#homeTiles").empty();
    tiles.forEach(function (t) {
      $tiles.append(
        '<div class="col-sm-6 col-lg-4">' +
          '<div class="vit-tile" data-nav-target="' + t.target + '">' +
            '<div class="vit-tile-icon"><i class="bi ' + t.icon + '"></i></div>' +
            "<h5>" + t.title + "</h5>" +
            "<p>" + t.desc + "</p>" +
          "</div>" +
        "</div>"
      );
    });

    // Accreditation strip
    var $accred = $("#accredStrip").empty();
    ABOUT_DATA.accreditations.forEach(function (a) {
      $accred.append(
        '<div class="col-auto"><span class="vit-accred-chip"><i class="bi bi-patch-check-fill"></i>' + a + "</span></div>"
      );
    });
  }

  /* ======================================================================
     3. ABOUT SECTION
     ====================================================================== */
  function renderAbout() {
    $("#aboutHistory").text(ABOUT_DATA.history);
    $("#instVision").text(ABOUT_DATA.instituteVision);
    $("#deptVision").text(ABOUT_DATA.deptVision);

    var $im = $("#instMission").empty();
    ABOUT_DATA.instituteMission.forEach(function (m) { $im.append("<li>" + m + "</li>"); });

    var $dm = $("#deptMission").empty();
    ABOUT_DATA.deptMission.forEach(function (m) { $dm.append("<li>" + m + "</li>"); });

    var $peo = $("#peoTableBody").empty();
    ABOUT_DATA.peos.forEach(function (p) {
      $peo.append(
        "<tr><td><strong>" + p.code + "</strong></td><td>" + p.focus + "</td><td>" + p.text + "</td></tr>"
      );
    });

    var $po = $("#poList").empty();
    ABOUT_DATA.pos.forEach(function (p) { $po.append("<li>" + p + "</li>"); });

    var $pso = $("#psoList").empty();
    ABOUT_DATA.psos.forEach(function (p) { $pso.append("<li>" + p + "</li>"); });

    var $al = $("#aboutAccredList").empty();
    ABOUT_DATA.accreditations.forEach(function (a) {
      $al.append("<li><i class='bi bi-check-circle-fill'></i>" + a + "</li>");
    });
  }

  /* ======================================================================
     4. STUDY AT VIT SECTION
     ====================================================================== */
  function renderStudy() {
    $("#studyProgTitle").text(STUDY_DATA.programme + ", A.Y. " + STUDY_DATA.academicYear);
    $("#studyNepNote").text(STUDY_DATA.nepNote);

    var $acc = $("#studyAccordion").empty();
    STUDY_DATA.modules.forEach(function (m, idx) {
      var headId = "heading" + idx;
      var collId = "collapse" + idx;
      var subjectsHtml = "<ul>";
      m.subjects.forEach(function (s) { subjectsHtml += "<li>" + s + "</li>"; });
      subjectsHtml += "</ul>";

      $acc.append(
        '<div class="accordion-item">' +
          '<h2 class="accordion-header" id="' + headId + '">' +
            '<button class="accordion-button ' + (idx === 0 ? "" : "collapsed") + '" type="button" ' +
              'data-bs-toggle="collapse" data-bs-target="#' + collId + '" ' +
              'aria-expanded="' + (idx === 0 ? "true" : "false") + '" aria-controls="' + collId + '">' +
              m.year + ": " + m.moduleLabel +
              '<span class="vit-module-badge">' + m.credits + " Credits</span>" +
            "</button>" +
          "</h2>" +
          '<div id="' + collId + '" class="accordion-collapse collapse ' + (idx === 0 ? "show" : "") + '" ' +
            'aria-labelledby="' + headId + '" data-bs-parent="#studyAccordion">' +
            '<div class="accordion-body">' + subjectsHtml + "</div>" +
          "</div>" +
        "</div>"
      );
    });
  }

  /* ======================================================================
     5. ACADEMICS DRILL-DOWN
        Year -> Track (EDI/CP/DT) -> Division -> Batch -> Group -> Members
     ====================================================================== */
  var academicsState = { year: null, track: null, div: null, batch: null, group: null };

  function renderBreadcrumb() {
    var $bc = $("#academicsBreadcrumb").empty();
    var crumbs = [{ label: "Academics", level: "root" }];

    if (academicsState.year) crumbs.push({ label: YEAR_LABELS[academicsState.year], level: "year" });
    if (academicsState.track) {
      var trackLabel = TRACKS.find(function (t) { return t.code === academicsState.track; }).label;
      crumbs.push({ label: trackLabel, level: "track" });
    }
    if (academicsState.div) crumbs.push({ label: "Division " + academicsState.div, level: "div" });
    if (academicsState.batch) crumbs.push({ label: "Batch " + academicsState.batch.replace("b", ""), level: "batch" });
    if (academicsState.group) crumbs.push({ label: "Group " + academicsState.group.replace("g", ""), level: "group" });

    crumbs.forEach(function (c, idx) {
      var isLast = idx === crumbs.length - 1;
      if (isLast) {
        $bc.append('<li class="breadcrumb-item active" aria-current="page">' + c.label + "</li>");
      } else {
        $bc.append('<li class="breadcrumb-item"><a data-crumb-level="' + c.level + '">' + c.label + "</a></li>");
      }
    });
  }

  // Breadcrumb click -> jump the hash back to that level
  $(document).on("click", "[data-crumb-level]", function () {
    var level = $(this).data("crumb-level");
    var s = academicsState;
    if (level === "root") goTo("academics");
    else if (level === "year") goTo(academicsHash({ year: s.year }));
    else if (level === "track") goTo(academicsHash({ year: s.year, track: s.track }));
    else if (level === "div") goTo(academicsHash({ year: s.year, track: s.track, div: s.div }));
    else if (level === "batch") goTo(academicsHash({ year: s.year, track: s.track, div: s.div, batch: s.batch }));
  });

  function backButtonHtml() {
    return '<button type="button" class="vit-back-btn" id="academicsBackBtn"><i class="bi bi-arrow-left me-1"></i>Back</button>';
  }
  $(document).on("click", "#academicsBackBtn", function () {
    var s = academicsState;
    if (s.group) goTo(academicsHash({ year: s.year, track: s.track, div: s.div, batch: s.batch }));
    else if (s.batch) goTo(academicsHash({ year: s.year, track: s.track, div: s.div }));
    else if (s.div) goTo(academicsHash({ year: s.year, track: s.track }));
    else if (s.track) goTo(academicsHash({ year: s.year }));
    else if (s.year) goTo("academics");
  });

  function renderAcademics() {
    renderBreadcrumb();
    var $c = $("#academicsContent").empty().removeClass("vit-fade-in")[0].offsetHeight; // reflow for animation restart
    var $content = $("#academicsContent").addClass("vit-fade-in");

    // ---------- LEVEL 1: choose Year ----------
    if (!academicsState.year) {
      var html = '<h5 class="vit-grid-heading">Select Academic Year</h5><div class="row g-4">';
      YEARS.forEach(function (y) {
        html +=
          '<div class="col-6 col-md-3">' +
            '<div class="vit-drill-card" data-select-year="' + y + '">' +
              '<div class="vit-drill-icon">' + y + "</div>" +
              "<h6>" + YEAR_LABELS[y] + "</h6>" +
              "<small>EDI &middot; CP &middot; DT</small>" +
            "</div>" +
          "</div>";
      });
      html += "</div>";
      $content.html(html);
      return;
    }

    // ---------- LEVEL 2: choose Track (EDI / CP / DT) ----------
    if (!academicsState.track) {
      var html2 = backButtonHtml() +
        '<h5 class="vit-grid-heading">' + YEAR_LABELS[academicsState.year] + ": Select Track</h5>" +
        '<div class="row g-4">';
      TRACKS.forEach(function (t) {
        html2 +=
          '<div class="col-md-4">' +
            '<div class="vit-drill-card vit-track-card" data-select-track="' + t.code + '">' +
              '<div class="vit-drill-icon">' + t.code + "</div>" +
              "<h6>" + t.label + "</h6>" +
              "<small>" + DIVISIONS.length + " Division" + (DIVISIONS.length === 1 ? "" : "s") +
                " &middot; " + DIVISIONS.join(", ") + "</small>" +
            "</div>" +
          "</div>";
      });
      html2 += "</div>";
      $content.html(html2);
      return;
    }

    // ---------- LEVEL 3: choose Division ----------
    if (!academicsState.div) {
      var trackLabel3 = TRACKS.find(function (t) { return t.code === academicsState.track; }).label;
      var html3 = backButtonHtml() +
        '<h5 class="vit-grid-heading">' + YEAR_LABELS[academicsState.year] + ": " + trackLabel3 + ": Select Division</h5>" +
        '<div class="row g-3">';
      DIVISIONS.forEach(function (d) {
        html3 +=
          '<div class="col-4 col-md-2">' +
            '<button type="button" class="vit-div-btn" data-select-div="' + d + '">Div ' + d +
              "<small>3 Batches</small>" +
            "</button>" +
          "</div>";
      });
      html3 += "</div>";
      $content.html(html3);
      return;
    }

    // ---------- LEVEL 4: choose Batch ----------
    if (!academicsState.batch) {
      var divData = ACADEMICS[academicsState.year][academicsState.track][academicsState.div];
      var html4 = backButtonHtml() +
        '<h5 class="vit-grid-heading">Division ' + academicsState.div + ": Select Batch</h5>" +
        '<div class="row g-4">';
      divData.batches.forEach(function (b) {
        var totalStudents = b.groups.reduce(function (sum, g) { return sum + g.members.length; }, 0);
        html4 +=
          '<div class="col-md-4">' +
            '<div class="vit-drill-card" data-select-batch="' + b.id + '">' +
              '<div class="vit-drill-icon"><i class="bi bi-people"></i></div>' +
              "<h6>" + b.label + "</h6>" +
              "<small>" + b.groups.length + " Groups &middot; " + totalStudents + " Students</small>" +
            "</div>" +
          "</div>";
      });
      html4 += "</div>";
      $content.html(html4);
      return;
    }

    // ---------- LEVEL 5: choose Group ----------
    if (!academicsState.group) {
      var batchData = ACADEMICS[academicsState.year][academicsState.track][academicsState.div]
        .batches.find(function (b) { return b.id === academicsState.batch; });
      var html5 = backButtonHtml() +
        '<h5 class="vit-grid-heading">' + batchData.label + ": Select Group</h5>" +
        '<div class="row g-4">';
      batchData.groups.forEach(function (g) {
        html5 +=
          '<div class="col-sm-6 col-lg-4">' +
            '<div class="vit-group-card" data-select-group="' + g.id + '">' +
              '<span class="vit-group-badge">' + g.label + "</span>" +
              "<h6>" + g.projectTitle + "</h6>" +
              '<div class="vit-group-meta"><i class="bi bi-person-fill me-1"></i>' + g.members.length + " Members</div>" +
            "</div>" +
          "</div>";
      });
      html5 += "</div>";
      $content.html(html5);
      return;
    }

    // ---------- LEVEL 6: Group detail (members) ----------
    var batchData2 = ACADEMICS[academicsState.year][academicsState.track][academicsState.div]
      .batches.find(function (b) { return b.id === academicsState.batch; });
    var groupData = batchData2.groups.find(function (g) { return g.id === academicsState.group; });
    var trackLabel6 = TRACKS.find(function (t) { return t.code === academicsState.track; }).label;

    var rows = "";
    groupData.members.forEach(function (m, idx) {
      var initials = m.name.split(" ").map(function (n) { return n[0]; }).join("");
      rows +=
        "<tr><td>" + (idx + 1) + "</td>" +
        "<td><span class='vit-member-avatar'>" + initials + "</span>" + m.name + "</td>" +
        "<td>" + m.roll + "</td></tr>";
    });

    var html6 = backButtonHtml() +
      '<div class="vit-group-detail-card">' +
        "<h4>" + groupData.label + ": " + YEAR_LABELS[academicsState.year] + ", Division " + academicsState.div + "</h4>" +
        '<div class="vit-project-title"><i class="bi bi-lightbulb-fill me-1"></i>' + groupData.projectTitle + "</div>" +
        '<div class="small opacity-75 mt-2">' + trackLabel6 + " &middot; " + batchData2.label + " &middot; " + groupData.members.length + " Members</div>" +
      "</div>" +
      '<div class="table-responsive">' +
        '<table class="table vit-member-table align-middle">' +
          "<thead><tr><th style='width:8%'>#</th><th>Student Name</th><th>Roll No.</th></tr></thead>" +
          "<tbody>" + rows + "</tbody>" +
        "</table>" +
      "</div>" +
      '<p class="vit-data-note"><i class="bi bi-info-circle me-1"></i>Roster shown is sample/placeholder data generated for this classwork demo; project titles are drawn from the official CSE (AI&amp;ML) syllabus course-project lists.</p>';

    $content.html(html6);
  }

  // Event delegation for all drill-down clicks -> push a new hash for
  // each choice, so every click is its own Back/Forward-able step.
  $(document).on("click", "[data-select-year]", function () {
    goTo(academicsHash({ year: $(this).data("select-year") }));
  });
  $(document).on("click", "[data-select-track]", function () {
    goTo(academicsHash({ year: academicsState.year, track: $(this).data("select-track") }));
  });
  $(document).on("click", "[data-select-div]", function () {
    goTo(academicsHash({ year: academicsState.year, track: academicsState.track, div: $(this).data("select-div") }));
  });
  $(document).on("click", "[data-select-batch]", function () {
    goTo(academicsHash({ year: academicsState.year, track: academicsState.track, div: academicsState.div, batch: $(this).data("select-batch") }));
  });
  $(document).on("click", "[data-select-group]", function () {
    goTo(academicsHash({ year: academicsState.year, track: academicsState.track, div: academicsState.div, batch: academicsState.batch, group: $(this).data("select-group") }));
  });

  /* ======================================================================
     INIT
     ====================================================================== */
  renderHome();
  renderAbout();
  renderStudy();
  handleHashChange();
});
```
