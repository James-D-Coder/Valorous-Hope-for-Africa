# VHAY Website — Engineering & Product Process Log

> **Project:** Valorous Hope for African Youths (VHAY) Official Website  
> **Stack Target:** Next.js (App Router), Tailwind CSS, Framer Motion (planned for build phase)  
> **Phase:** Phase 1 — Brand Audit, Information Architecture & Interactive UI/UX Prototyping  

---

## 2026-12-17 — Entry 01: Project Kickoff, Content & Brand Audit

### 1. Project Mandate & Workflow Decision
- **Objective:** Design and validate a high-craft, section-animated website UI/UX for **Valorous Hope for African Youths (VHAY)** before writing the production Next.js application.
- **Core Rule:** UI/UX must reach commendable satisfaction first (layout, visual hierarchy, color/typography system, section animation choreography, media placement, and content reconciliation) before replicating into the Next.js codebase.

### 2. Brand Identity Audit (From Supplied Graphics & Brief)
- **Organization Name:** Valorous Hope for African Youths (VHAY) — Pan-African Non-Profit Organisation (Founded July 2022 by Akuma Shedrack Chukwuebuka).
- **Taglines / Mottos Observed:**
  - *Building Hope. Inspiring Generations. Preserving Legacies.*
  - *Restoring Hope, Raising Leaders, Rebuilding Africa.*
  - *ONE AFRICA, REBORN, Empowering Her Youths* (observed on official logo lockup and pillar cards).
- **Visual Language from Supplied Assets:**
  - **Primary Brand Gold:** Burnished Ochre Gold (`#B58234` / `#C8963E`) paired with clean white (`#FFFFFF` / `#FAF7F2`) and deep ink black (`#141210`).
  - **Typography Personality:** Editorial high-contrast Serif for display headings and institutional authority, paired with a crisp geometric Sans-serif for UI, metrics, and scannable body copy.
  - **Motifs:** Gold Africa continent silhouette with uplifting hand negative space; framed double-line gold corner rules; numbered editorial blocks (`01.`–`05.`).

### 3. Content & Data Reconciliation Notes (To Confirm with Stakeholder)
1. **Impact Figures Discrepancy:**
   - *Feb 2026 Profile (OHAFIATV):* `500+` people empowered, `28` Nigerian states, `12` African countries, `13` Ebonyi LGAs, `70+` communities engaged, founded `2022`.
   - *Current Indexed Site Figures:* `1,000+` youths empowered, `14+` countries reached, `20+` skills programmes, `50+` community partners.
   - **UI/UX Decision:** Design the Impact section to display one primary verified metric strip with an expandable/transparent **Reporting Period & Verification Note** (or clear selector/footnote) so credibility with international development partners is preserved.
2. **Strategic Frameworks Reconciliation:**
   - Supplied text outlines the **Seven-Point Agenda of VHAY** (Skills, Education, Healthcare, Agriculture, Environment, Entrepreneurship, Leadership).
   - Supplied brand slides also feature **5 Pillar Cards** (including *Social Justice and Rehabilitation*) and **Five Aims of VHAY** (focusing on poverty reduction, free medical services, verifiable data collection, social inclusion/peacebuilding, and GDP/job creation starting from Ebonyi State).
   - **UI/UX Decision:** Unify cleanly — present the **Seven-Point Agenda** as the primary interactive programme explorer, integrate **Five Aims / Ebonyi Project Objectives** as the strategic mission driver, and confirm whether *Social Justice & Rehabilitation* should be folded under Leadership/Civic Transformation or featured as an 8th/special focus.
3. **Typography Fix Noted:** Mission graphic has `"educate ang engage"` → corrected to `"educate and engage"` in website copy.

### 4. Planned 9-Page Website Architecture
1. `/` — **Home** (Hero, Mission/Vision, Impact Strip, 7-Point Agenda Preview, Ebonyi Needs Assessment Spotlight, Programmes, Founder Spotlight, Join/Donate CTA)
2. `/about` — **About Us** (Story, Philosophy, Founder Profile, 8 Core Values, Organisational Profile)
3. `/agenda` — **Seven-Point Agenda** (Deep interactive breakdown: Interventions, Problems Solved, Expected Benefits)
4. `/programmes` — **Programmes** (Vocational/Digital Skills + Equipment Distribution, Scholarships, Ifite Ogwari & Medical Outreaches, Agriculture, Community/Environment)
5. `/impact` — **Impact & Research** (Verified Metrics, Oct 2025 Ebonyi 13-LGA / 70+ Communities Needs Assessment, Akaeze Case Study, Accountability Framework)
6. `/media` — **Media & Gallery** (Categorized original photos & 7 video documentary categories)
7. `/partnerships` — **Partnerships** (Institutional collaboration tiers, why partner, sponsorship types)
8. `/get-involved` — **Get Involved** (Volunteer, Sponsor a Scholar, Donate Equipment, Fund Outreach)
9. `/contact` — **Contact Us** (Official channels, CAC/document trust badges, enquiry form)

---

## 2026-12-17 — Entry 02: Interactive UI/UX Prototype & Media Slot Architecture

### 1. Deliverable Created (Pre-Build UI/UX Gate)
- Created standalone interactive UI/UX & Motion Prototype: `vhay-uiux-prototype.html` (in conversation artifact directory).
- **Implemented Prototype Features:**
  - **Studio Bar:** Switch between `Website Preview`, `9-Page Sitemap`, and `Design System & Motion`; toggle `Desktop / Mobile (400px)` viewport; toggle `Media Slots` labels; replay section animations.
  - **9 Animated Home Sections:**
    1. Kinetic Hero Banner with VHAY brand lockup & floating Ebonyi 13-LGA badge.
    2. Scroll-triggered Impact Counter Strip with transparency switcher (`Feb 2026 Verified Profile` vs `Indexed Site Figures`).
    3. Double-gold-corner-rule Vision & Mission cards (with `"ang"` → `"and"` correction) + interactive 7-pair Organisational Philosophy model.
    4. Interactive **Seven-Point Agenda** pillar selector + **Five Aims of VHAY** strip.
    5. Dark-contrast **Ebonyi 13-LGA / 70+ Communities Needs Assessment** explorer + Akaeze (Ivo LGA) case study.
    6. **Programmes & Equipment Showcase** (Skills + Tools, Scholarships, Ifite Ogwari Medical Outreach, Agriculture & Environment).
    7. **Founder Spotlight** (Akuma Shedrack Chukwuebuka) + **8 Core Values** grid.
    8. **Media & Documentary Hub** (7 video categories + original photo gallery).
    9. **Join the Movement / Partner CTA** + 9-page institutional footer.

### 2. Standardized Media Slot Mapping (`MEDIA-01` to `MEDIA-14`)
- Assigned unique slot IDs across the UI/UX prototype so the stakeholder can upload assets in organized batches:
  - **Identity & Leadership:** `MEDIA-00` (Logo JPEG + transparent cutout), `MEDIA-01` (Hero photo/reel), `MEDIA-02` (Founder portrait).
  - **Agenda & Programmes (`MEDIA-04` to `MEDIA-10`):** Vocational/equipment handover, school/scholarship visit, Ifite Ogwari medical outreach, agriculture/farming, sanitation/environment, SME mentorship, leadership/civic dialogue.
  - **Research & Proof (`MEDIA-11` to `MEDIA-14`):** Ebonyi 13-LGA needs assessment & Akaeze photos, Our Story documentary video, beneficiary testimonial clips/quotes, remaining video category reels.

### 3. Next Gate
- Await stakeholder feedback on the interactive UI/UX prototype, resolution of open content/brand questions (impact stats baseline, Pillar/Aims unification, contact details), and organized media uploads before scaffolding the Next.js codebase.

---

## 2026-12-18 — Entry 03: UI/UX Prototype v2, Mobile Fixes, Get Involved Page & Repo Media Ingestion

### 1. Stakeholder Feedback Addressed
- **Mobile Header / Organisation Name Visibility:**
  - *Issue:* `"Partner With Us"` and `"Get Involved"` header buttons compressed and truncated `"Valorous Hope for African Youths"` on mobile viewports.
  - *Fix:* Moved action buttons and nav links into a mobile hamburger slide-down drawer (`< lg`), leaving full header width for the VHAY logo + full non-truncated organization name (`Valorous Hope for African Youths`). Also forced the 400px Mobile Simulator mode in the prototype to trigger mobile CSS rules cleanly on desktop screens.
- **Seven-Point Agenda Mobile List:**
  - *Issue:* Horizontal scroll pill strip hid pillars 3–7 off-screen on mobile.
  - *Fix:* Replaced mobile horizontal strip with a **Vertical Expandable Accordion Stack** (`01`–`07`), showing all 7 pillars immediately with tap-to-expand interventions, challenge solved, expected impact, and assigned media. Desktop retains the 2-column vertical rail + detail panel.
- **Get Involved Sub-Page:**
  - Built a complete interactive **Get Involved** sub-page (`/get-involved`) featuring 4 interactive action pathways (*Become a Volunteer*, *Sponsor a Scholar*, *Donate Equipment*, *Partner / Fund*), live `school_fees_paid.mp4` proof integration, and donor accountability commitments.
- **Standard NGO Footer:**
  - Upgraded from a minimal 2-line footer to a 3-zone institutional NGO footer: (1) Field Dispatches & Newsletter bar, (2) 4-column directory (Dark Brand Logo + Taglines + Socials, Who We Are, Our Work & Research, Take Action & Official Contact/CAC slot), and (3) Safeguarding, Privacy & Financial Transparency legal bar.

### 2. Project Repository Assets Created
- **`ui-ux/vhay-uiux-prototype.html`**: Full v2 interactive UI/UX prototype saved directly inside the workspace repo (referencing local `../media/...` files).
- **`media/` Directory (22 uploaded assets organized):**
  - `media/brand/` — `vhay-logo-primary.jpg`, `vhay-logo-primary-alt.jpg`, `vhay-logo-light.jpg`, `vhay-logo-dark.jpg`, `vision-card.jpg`, `mission-card.jpg`, `pillar-01`..`pillar-05`, `five-aims-cover.jpg`, `aim-01`..`aim-05`, `project-goals-ebonyi.jpg`.
  - `media/photos/` — `education-school-support-01.jpg`.
  - `media/videos/` — `v_hero_video.mp4`, `school_fees_paid.mp4`, `award_given.mp4`.
- Synced artifact copy at `vhay-uiux-prototype.html` in the conversation artifact directory.

---

## 2026-12-18 — Entry 04: Next.js App Router Build & Media Quality Audit

### 1. Media Audit & Quality Decisions
- Inspected dimensions, file sizes, and visual composition across all 7 categorized directories (`agric/`, `edu/`, `en/`, `entre/`, `lead/`, `med/`, `v & e/`).
- **Curated into `public/media/programmes/` (21 field photos) + `public/media/brand/` + `public/media/videos/`:**
  - *Vocational & Equipment:* HP Notebook handover, baking mixer & gas cylinder handover, hairdressing mannequins/beauty kit, cosmetology workshop, salon graduates.
  - *Education:* Rural school group photo, school supplies distribution, student uniform/book support, plus `school_fees_paid.mp4`.
  - *Healthcare:* Field medical consultation & medication table, market consultation, inclusive mobility outreach group.
  - *Agriculture:* Livestock/pastoral farmer engagement series (`agric-livestock-1..3.jpg`).
  - *Ebonyi Needs Assessment & Environment:* Community elders dialogue, rural market & tailoring assessment, rural inclusion hut survey.
  - *Entrepreneurship:* Graduating cohort holding certificates, laptop recipient celebration, founder podium address.
  - *Leadership:* Sharp portrait of Founder Akuma Shedrack Chukwuebuka speaking at VHAY event (`founder-speaking.jpg`), youth leadership forum photos.
- **Excluded Images (Quality / Framing / Context Reasons):**
  1. `agric/WhatsApp Image 2026-12-16 at 2.45.53 PM.jpeg` — Field representative captured mid-climb on livestock; replaced by stronger, respectful dialogue shots (`2.45.52 PM.jpeg` and `2.45.52 PM (1).jpeg`).
  2. `lead/WhatsApp Image 2026-12-16 at 11.06.46 AM (2).jpeg` — Heavy window backlighting glare and low subject contrast; replaced by sharp portrait `11.06.45 AM (4).jpeg`.
  3. `entre/IMG-20261214-WA0021.jpg` & `entre/WhatsApp Image 2026-12-16 at 11.06.46 AM (3).jpeg` — Overexposed banner highlights / low-contrast projector glare with backs to camera; replaced by crisp certificate & laptop cohort photos (`11.08.01 AM (3).jpeg` and `11.08.01 AM (4).jpeg`).
  4. `edu/WhatsApp Image 2026-12-16 at 11.08.00 AM (3).jpeg` — Stage moment from vocational event rather than a school outreach, with uncomfortable mid-frame subject expression; replaced by authentic school photos (`2.46.01 PM (2).jpeg`, `2.45.55 PM (1).jpeg`).
- Applied subtle `scale-[1.01]` inside `object-cover` frames to cleanly crop 2–4px white screenshot margins present on several WhatsApp-exported images.

### 2. Next.js Application Implemented
- **Stack:** Next.js App Router + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide React + `Playfair Display` & `Plus Jakarta Sans`.
- **All 9 Routes Built:** `/`, `/about`, `/agenda`, `/programmes`, `/impact`, `/media`, `/partnerships`, `/get-involved`, `/contact`.
- **Shared Chrome:** Mobile-first `Navbar` (full org name always visible + animated hamburger drawer) and 3-zone NGO `Footer`.

### 3. Build & Verification Results
- `npx tsc --noEmit`: Passed with exit code `0`.
- `npm run build` (`Next.js 15.5.31`): Passed with exit code `0`. All 12 static pages generated cleanly (`/`, `/_not-found`, `/about`, `/agenda`, `/contact`, `/get-involved`, `/impact`, `/media`, `/partnerships`, `/programmes`).
- Media integrity check verified all `/media/...` paths referenced in `src/` exist under `public/media/`.

---

## 2026-12-18 — Entry 05: Image Focal-Point & Cropping Fix

### 1. Issue Identified
- Visual review showed several outdoor and event photos (`edu-school-group.jpg`, `agric-livestock-1.jpg`, `agric-livestock-2.jpg`, `ebonyi-elders-dialogue.jpg`, `ebonyi-inclusion-hut.jpg`, `med-outreach-field.jpg`, etc.) had sky, tree canopy, or roof occupying the top 35–45% of the source photo while the people stood in the lower half. Using `object-top` caused cards to crop to sky/canopy and cut off people.

### 2. Fix Applied
- Added explicit per-image `imagePosition` / `pos` focal coordinates across `src/data/vhayData.ts`, `src/components/sections/SevenPointAgendaSection.tsx`, `src/components/sections/EbonyiNeedsSection.tsx`, `src/components/sections/MediaGalleryInteractive.tsx`, `src/app/page.tsx`, `src/app/about/page.tsx`, and `src/app/programmes/page.tsx` (e.g., `50% 68%` for school group & livestock outreach, `50% 62%` for community elders dialogue, `50% 58%` for medical outreach, `50% 24%` for founder portrait).
- Increased Home programme card media container height (`h-44` → `h-52`) and desktop Agenda media preview (`h-56` → `h-64`) for fuller human subject framing.

### 3. Clean Rebuild Verification
- Cleared stale `.next` incremental cache (which had hit a transient `/about` invariant error) and re-ran `npx tsc --noEmit` + `npm run build`.
- Result: Exit code `0`, `✓ Compiled successfully in 33.0s`, `12/12` static pages generated cleanly.

---

## 2026-12-20 — Entry 08: Git History Purge & Repository Size Optimization

### 1. Problem
- The initial remote push to `origin/master` measured ~161 MB (`200.31 MiB` in `.git` objects) because `.next/` (`87` files, including multi-megabyte `.next/cache/webpack/*.pack.gz` binaries) and duplicate/raw media folders (`media/` + 7 WhatsApp source folders = `83` files) had been committed prior to `.gitignore` updates.

### 2. Actions Executed
- Added `media/`, `agric/`, `edu/`, `en/`, `entre/`, `lead/`, `med/`, and `v & e/` to `.gitignore` (preserving all raw folders locally on disk while excluding them from GitHub).
- Removed local `.next/` safely and rewrote `master` cleanly via an orphan branch + `git gc --prune=now --aggressive` so only active website code (`src/`), active curated assets (`public/`), UI/UX prototype (`ui-ux/`), `process.md`, and configs are tracked.
- Force-pushed the cleaned `master` branch (`git push --force-with-lease origin master`) to purge `.next/` and duplicate media from GitHub history.
