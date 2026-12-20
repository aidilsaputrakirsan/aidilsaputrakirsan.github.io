# CLAUDE.md — Project Guide for AI Agents

Guidance for any AI/new chat working on this repo. Read this first.

## What this is
**myst-tech.com** — the company website of **PT Myst Tech Core** (brand "Myst Tech"):
its business lines (from the KBLI codes in its NIB) and the launcher for every Myst
Tech app (GuruPintar, SkripsiPintar, AsdosPintar, Sistem Manajemen RT, …).
React + Vite + Tailwind + Framer Motion + three.js. Deployed to GitHub Pages
(`.github/workflows/deploy.yml` on push to `main`, or `npm run deploy`).

### Company-only rule (IMPORTANT)
The live site must **not** reveal who runs the company: no founder/director name,
photo, bio, personal WhatsApp, personal Instagram/GitHub/LinkedIn, CV, or link to a
personal profile — not in the UI, `<meta>`/JSON-LD, static pages in `public/`, or the
JS bundle (check with `grep -ri aidil dist/` after `npm run build`; only the GoatCounter
subdomain remains). Contact = the company email `admin@myst-tech.com` only. The QRIS
(`public/qris.jpeg`) is registered to Myst Tech, so "Support Myst Tech" may stay.

## One built page (+ an archived profile)
| URL | HTML | Entry | Root component |
|---|---|---|---|
| `/` | [index.html](index.html) | [src/main.jsx](src/main.jsx) | [src/HubApp.jsx](src/HubApp.jsx) — company hub |
| ~~`/aidil/`~~ (archived, not built) | [aidil/index.html](aidil/index.html) | [src/main-profile.jsx](src/main-profile.jsx) | [src/App.jsx](src/App.jsx) — founder profile + CV |

Only `main` is in `build.rollupOptions.input` in [vite.config.js](vite.config.js). The
founder profile code (App.jsx, `*Soft` sections, CV, FounderHub, InstagramSoft,
research/PDDikti/SINTA data) stays in the repo as a reference for a future personal
site; its images/CV live in `archive/profile-public/` (not served). Don't re-enable it
on myst-tech.com.

Hub sections live in [src/components/hub/](src/components/hub/): Hero with 3D orbit →
**Video** (`VideoHub`, `#video`) → **Layanan** (`ServicesHub`, `#layanan`) → Aplikasi launcher (`#produk`) → Myst-Core
(`#core`) → Kontak (`#kontak`, email + legal box with NIB/KBLI). `NavbarSoft`/`FooterSoft`
are shared; their defaults are company-neutral and each page passes `links`, `brand`,
`cta`, `labels`, `socials` (the archived profile passes its personal values from App.jsx).

## Two languages: English (default) + Bahasa Indonesia
- [src/i18n/LangContext.jsx](src/i18n/LangContext.jsx): `LangProvider` (wraps both pages),
  `useLang()` → `{ lang, setLang, t }`. Choice is saved in `localStorage.lang` and shared
  by `/` and `/aidil/`. Switch = `LangToggle` (EN | ID) in the navbar.
- **Any bilingual text is `{ en: '…', id: '…' }`** — in components *and* in `src/data/*`.
  Render it with `t(value)`; plain strings pass through untouched (brand names, paper
  titles, `projects.js` descriptions — translate those later by turning them into `{ en, id }`).
- Never render a data field directly (`{item.title}`) — always `{t(item.title)}`, or React
  will crash on the object.
- The CV is always English (`resolve(v, 'en')` in CvDocument); the rollback dark theme too.
- `experience.js` keeps `period: "... - Present"` (used by `currentRoles()`); the UI shows
  "Sekarang" in ID.

## Active design = "Soft / Warm" (light + warm-dark theme)
The site was redesigned. The current live design is the **Soft/Warm** light theme.
The original dark theme is **kept for rollback, not used**.

- Toggle lives in [src/App.jsx](src/App.jsx) (profile page): `const USE_SOFT = true`.
  - `true` → Soft/Warm profile (Navbar/Hero/About/Skills/Research/Experience/Projects/Contact/Footer + CV).
  - `false` → original dark site (old components).
- New components are suffixed **`*Soft`** (e.g. `HeroSoft.jsx`). Old ones have no suffix.
- **When editing the live site, edit the `*Soft` components**, not the old ones.
- Palette, fonts (`Sora` display / `Plus Jakarta Sans` body), shadows live in
  [tailwind.config.js](tailwind.config.js) under the `warm*` color keys.
- Colour scheme = **"Sumi & Vermilion"** (washi paper / sumi ink, vermilion primary, matcha
  secondary, indigo tertiary). The token names are legacy: `warmPeach` = vermilion,
  `warmSage` = matcha, `warmSky` = indigo. Values live in [src/index.css](src/index.css).
- Logo: [MystMark.jsx](src/components/ui/MystMark.jsx) = animated pseudo-3D mark (planets orbit
  behind/in front of the core, hover tilt). `public/myst-mark.svg` is the static favicon version.

## Content is data-driven — edit data, not JSX
All real content lives in [src/data/](src/data/). Change data → UI + CV update together.

| Content | File |
|---|---|
| **Myst apps (hub launcher, 3D orbit, CV)** | [src/data/products.js](src/data/products.js) |
| Research, publications, grants, pengabdian, teaching | [src/data/research.js](src/data/research.js) |
| Works / client & campus systems | [src/data/projects.js](src/data/projects.js) |
| Work experience | [src/data/experience.js](src/data/experience.js) |
| Education | [src/data/education.js](src/data/education.js) |
| Achievements/certs | [src/data/achievements.js](src/data/achievements.js) |
| Time-based values (years, current projects) | [src/data/site.js](src/data/site.js) |
| Legal entity (PT Myst Tech Core: NIB, SK AHU, address, email `admin@myst-tech.com`) + **KBLI list** + `mailtoQuote()` | [src/data/company.js](src/data/company.js) — shown in footer + hub Kontak; mirror changes in the JSON-LD in [index.html](index.html) |
| **Business lines / services** (each mapped to KBLI codes) + the "school goes digital" example | [src/data/services.js](src/data/services.js) — hub `#layanan`. Only list services whose KBLI is in the NIB; wholesale KBLI (46xxx) = *pengadaan* (B2B supply), not retail or printing/training services. Each row shows a still from the company video (`image`, `public/images/services/`) that plays the film from `videoAt` |
| **Company video** (sources, poster, chapters, `playVideoAt()`) | [src/data/video.js](src/data/video.js) — hub `#video` |

## Auto-updating values — single source of truth
[src/data/site.js](src/data/site.js) drives everything time-based. **Never hardcode "5+ years"
or a "currently working on" list again** — use these helpers:

- `yearsOfExperience()` = current year − `CAREER_START_YEAR` (2020). Used in Hero stats,
  About paragraph, Skills subtitle, and CV profile.
- `currentProjects()` = products + projects whose `year` === the **current calendar year**.
  Powers "Currently working on …" (About).
- `publicationCount()` = `publications.length` (hero/founder stats); `shippedCount()`.
- `currentRoles()` = experience entries whose `period` contains "Present". Powers the
  **rotating badge on the hero photo** — add/end a role in `experience.js` and the badge
  follows automatically. Give entries an optional `shortTitle`/`shortCompany` so the
  badge shows a hand-picked short label instead of truncating the long one.
- `formatList([...])` = "A, B, and C".

Implication: a project shows up under "currently working on" **only if its `year`
matches the current year**. If an older project is still active, bump its `year`.

## HOW TO: add a new Myst app (most common task)
Add one entry to `productsData` in [src/data/products.js](src/data/products.js) (field
docs are at the top of that file): `id`, `title`, `tagline`, `pitch` (ID), `description`
(EN, for profile/CV), `audience` (+ `audienceLabel`), `features`, `url`, `poster`,
`color` (brand hex), `icon` (key from [productIcons.js](src/components/hub/productIcons.js)),
`status: 'live' | 'building'`, `poweredByCore`, `ai`, `year`, `technologies`, `screenshot`.
Bilingual fields (`tagline`, `pitch`, `audienceLabel`, `features[]`) are `{ en, id }`.
Nothing else to wire: the hub hero badge + quick-launch chips + marquee, the 3D orbit
(new planet in the app's color; going `live` adds the beam + packets to the core), the launcher
cards + audience filter, the Myst-Core diagram, the footer, the profile page's
"Products I run" strip, Skills "AI Product Engineering" count and the CV all update.
Put posters in `public/images/projects/` (compress, <~500KB). Not released yet →
`status: 'building'`, `url: ''`, `poster: null`.

### Landing-page screenshots on the app cards
- Cards with `screenshot` show the app's real landing page in a browser frame (full card
  width; optional `screenshotZoom: 1.5` zooms into the centre for narrow centred pages;
  hover scrolls down the page). Screenshots from elsewhere: convert to JPEG ≤1280px wide,
  crop to the top ~1.3 screens, save as `public/images/landing/<id>.jpg`. `screenshot: null` → brand-colour
  panel + icon instead.
- Optional `screenshotDark: '/images/landing/<id>-dark.jpg'` = the app's dark-mode landing page,
  shown when the site is in dark theme (CSS `dark:` swap, no JS). Crop it to the same aspect
  ratio as the light one. Without it, the light screenshot is used in both themes.
- **`npm run screenshots`** (script: [scripts/capture-landings.mjs](scripts/capture-landings.mjs))
  opens every live app's `url` in the locally installed Chrome/Edge (`playwright-core`, no
  download; or set `CHROME_PATH`), saves `public/images/landing/<id>.jpg` (1280px wide,
  ≤1600px tall, ~100–250KB) and sets that product's `screenshot` field automatically.
  `npm run screenshots -- asdospintar` captures only the listed ids. Re-run when a landing
  page changes, then commit the images.

## HOW TO: add a publication / research / pengabdian
- **Publications are automatic**: [scripts/sync-publications.mjs](scripts/sync-publications.mjs)
  (`npm run publications`) pulls every work of OpenAlex author `A5056587617` (linked to
  ORCID) into `src/data/publications.openalex.json` (generated, don't hand-edit).
  [.github/workflows/sync-publications.yml](.github/workflows/sync-publications.yml) runs it
  by hand only ("Run workflow"; the monthly schedule is off while the profile is archived), commits changes and triggers deploy
  (deploy.yml has `workflow_dispatch` for this — GITHUB_TOKEN pushes don't fire `push`).
- In [src/data/research.js](src/data/research.js): `publicationFixes` (by DOI: fix venue/title,
  add `indexing`), `manualPublications` (papers OpenAlex lacks), `hiddenPublications`
  (DOI/title to drop). `publications` = merged + sorted newest first.
- **Research grants & community service are automatic too**: [scripts/sync-sinta.mjs](scripts/sync-sinta.mjs)
  (`npm run sinta`) reads the public SINTA profile HTML (no API; needs a browser User-Agent)
  into `src/data/sinta.json` (generated). Same workflow, monthly. If SINTA blocks it or
  changes markup, the script fails without touching the JSON (last good data stays).
  In research.js: `sintaLinks` (item id → URL), `manualResearchGrants` /
  `manualCommunityService` (activities SINTA lacks), `hiddenSinta` (ids to drop).
- **Teaching is automatic too**: [scripts/sync-pddikti.mjs](scripts/sync-pddikti.mjs) (`npm run pddikti`)
  calls the JSON backend of pddikti.kemdiktisaintek.go.id (`/dosen/teaching-history/<id>`,
  needs browser-like Origin/Referer headers) → `src/data/pddikti.json` (generated), one entry
  per course with semesters taught. Same monthly workflow. Add English names for new courses
  to `courseNames` in research.js.
- The CV lists only the newest 10 publications (`CV_PUBLICATIONS` in CvDocument.jsx).
- The profile Research section, counters and the CV "Publications" list update automatically.
  Entries with `verify: true` still need checking.

## HOW TO: add a work / project (non-Myst system)
1. Optional image in [public/images/projects/](public/images/projects/) (only shown in the detail modal).
2. Add an entry at the **top** of `projectsData` in [src/data/projects.js](src/data/projects.js):
   ```js
   {
     id: <next unused number>,
     title: "My Project",
     description: "One or two sentences.",
     image: "/images/projects/myproject.png",   // local path, not a CDN
     technologies: ["Laravel", "Vue.js", "MySQL"],
     category: "web",        // one of: web | mobile | iot | other
     demoLink: "#",
     codeLink: "#",          // GitHub URL or "#"
     year: "2026",
     location: "Balikpapan, Indonesia",
     internal: true,         // optional: "Internal system" chip
   }
   ```
It shows in the profile's "Selected works" list (+ filter), Skills domain counts and
the CV "Selected Projects" (top 8).

## Instagram highlight ("Learn" / "Belajar")
- IG = free IT lessons (Information Systems courses + AI). Data in [src/data/social.js](src/data/social.js):
  `handle`, `url`, optional `followers`, `aiTopics`, optional `posts` (thumbnail grid, hidden while empty;
  images in `public/images/instagram/`, square ≤600px). Course chips come from the PDDikti `teaching` data.
- Section [InstagramSoft.jsx](src/components/sections/InstagramSoft.jsx) (`#instagram`) sits after Founder on
  the hub and after Works on `/aidil/`; also a hero link on `/aidil/`, a footer icon and a "Learn" nav link.
- QR code = static SVG path in [InstagramQr.jsx](src/components/ui/InstagramQr.jsx) (always dark-on-light);
  regenerate it only if the handle changes. No Instagram embed script — too heavy.

## 3D orbit (hub hero)
- [src/components/three/MystOrbit.jsx](src/components/three/MystOrbit.jsx) (React wrapper, DOM
  labels, static fallback) lazy-imports
  [createOrbitScene.js](src/components/three/createOrbitScene.js) (plain three.js, no R3F)
  after first paint → separate ~130KB-gzip chunk that never blocks the page.
- Myst-Core = the core sphere. AI apps (`poweredByCore`) orbit the inner ring, others the
  outer ring. **Live apps (`status: 'live'`) get a beam + travelling request "packets"**;
  apps in development show only their planet. Overlapping labels are nudged apart
  automatically (the label nearer the camera keeps its spot).
  Planets wear a procedural globe texture (continents/ice caps/clouds drawn on a canvas in
  the app's brand colour, seeded by `id` so it's stable) — no image files involved. Colors follow `products.js`
  and the light/dark theme (reads the `--warm-*` CSS vars).
- three.js starts downloading on mount; the scene is built on idle (capped at 400ms). Until then a
  static CSS preview (`fallbackLayout()` in MystOrbit.jsx) mirrors the scene's first frame — same
  rings/tilts/start angles — so the swap is a cross-fade. If you change ring radius/tilt/camera in
  createOrbitScene.js, retune `FRAMING` there too.
- Pauses off-screen / in hidden tabs; `prefers-reduced-motion` → static, render-on-demand.
  No WebGL → the static CSS fallback stays. Keep it light: no textures/GLB unless
  compressed and small.

## CV (Download CV)
- Built from the same data files — [src/components/cv/CvDocument.jsx](src/components/cv/CvDocument.jsx).
- "Download CV" buttons dispatch a `window` event `open-cv`; [CvModal.jsx](src/components/cv/CvModal.jsx)
  listens, shows an A4 overlay, and `window.print()` → "Save as PDF".
- Print CSS in [src/index.css](src/index.css): hides `#root`, shows only `#cv-overlay`/`#cv-print`.
  (Don't revert to `visibility:hidden` — it caused many blank pages.)
- Hand-written bits in `CvDocument.jsx` (not from data): the `profile` paragraph,
  `skillGroups` (AI Engineering first), and `contacts`. Website there: `myst-tech.com/aidil`.
- Sections from data: Experience, Education, Products (live apps from products.js),
  Selected Projects (`projectsData.slice(0, 8)`), Publications, Achievements.
- CvModal is mounted on both pages (hub "Unduh CV" works too).

## Marquees (the moving text strips)
- Hero (first): **roles** with Feather icons — text identity. In [HeroSoft.jsx](src/components/sections/HeroSoft.jsx).
- Skills (second): **brand logos + names** via `react-icons/si` (bundled, no CDN), shown with
  React Bits **ScrollVelocity** (follows scroll speed/direction, drag, pauses on hover/off-screen) —
  the only strip using it; the others stay on the zero-JS CSS `Marquee`.
  In [SkillsSoft.jsx](src/components/sections/SkillsSoft.jsx). Add tech by adding a
  `{ name, Icon, color }` entry (verify the `Si*` icon exists in `react-icons/si`).
- Component: [src/components/ui/Marquee.jsx](src/components/ui/Marquee.jsx) (accepts strings or JSX nodes).

## React Bits components ([src/components/reactbits/](src/components/reactbits/))
- Copied from [reactbits.dev](https://reactbits.dev) (JS + Tailwind variant, MIT + Commons Clause).
  Files stay close to upstream; local edits are marked `[myst]`. They import `motion/react`,
  which [vite.config.js](vite.config.js) aliases to our `framer-motion` (v12) — don't install `motion`.
- Add another one: `curl` `https://raw.githubusercontent.com/DavidHDev/react-bits/main/src/tailwind/<Category>/<Name>/<Name>.jsx`
  (categories: `TextAnimations`, `Animations`, `Components`, `Backgrounds`), drop `'use client'`,
  add the header comment. Skip ones needing gsap/ogl/three-fiber unless lazy-loaded (performance rules).
- In use: `ClickSpark` (page-wide, via [MystSparks.jsx](src/components/ui/MystSparks.jsx)), `BlurText`
  (hero headlines, `as="span"`), `ShinyText` (hero badges), `RotatingText` (hub audiences),
  `Magnet` (primary hero CTAs), `DecryptedText` ("Myst-Core" heading), `SpotlightCard`
  (`theme="warm"`; app cards glow in the app's `color`, Skills cards via `as={motion.button}`),
  `ScrollVelocity` (Skills tools strip; `[myst]` tweak pauses it off-screen).
  `GooeyNav` (desktop nav in [NavbarSoft.jsx](src/components/layout/NavbarSoft.jsx), driven by the
  scroll-spy; `[myst]` tweak: `activeIndex={-1}` = nothing lit while the hero is in view; mounted only
  ≥768px because it uses WebGL), `SplitFlapText` (Myst-Core "operating rules" board in CoreHub —
  keywords live in `principles[].key`, ≤7 letters).
- Mobile menu = full-screen staggered panel (StaggeredMenu-style) written with framer-motion in
  NavbarSoft — React Bits' own StaggeredMenu needs gsap, so it isn't copied.
- Avoid the "icon in a rounded square + title + text" card grid — it reads as an AI template.
  Prefer editorial rows/boards like the Myst-Core rules.
- Colours parsed on a canvas (ShinyText, ClickSpark) can't take `rgb(var(--…))` — use
  [useWarmColor](src/components/ui/useWarmColor.js)`('warm-muted')`, which follows the light/dark toggle.
- Text animations keep their state; give them `key={lang}` so they re-run on EN/ID switch.

## Animation conventions
- Framer Motion everywhere. Prefer `whileInView` + transforms (`scaleX`, `x/y`, `scale`)
  over animating layout props. **Don't animate `width` %** — it stalls on iOS Safari
  (skill bars use static width + animated `scaleX` for this reason).
- Always respect `useReducedMotion()` / `prefers-reduced-motion` (global rule in index.css).
- Helpers: [Counter.jsx](src/components/ui/Counter.jsx) (count-up), [Marquee.jsx](src/components/ui/Marquee.jsx).

## Company video (`#video`)
- Source: a 75 s, 77 MB film (not in the repo). Committed versions, made with ffmpeg (commands in
  [src/data/video.js](src/data/video.js)): `public/video/myst-tech-1080.webm` (VP9, ~13 MB, desktop
  ≥1024px via `<source media>`) and `myst-tech-720.mp4` (H.264, ~8 MB, phones / old iOS). Poster =
  `public/video/poster.jpg`. **`preload="none"`** — nothing but the poster loads until play is pressed;
  never autoplay it.
- The `<video>` is always mounted so `play()` runs inside the click (iOS allows sound only then).
  Anywhere else: `playVideoAt(seconds)` (hero "Tonton profil" button, service stills) scrolls to
  `#video` and plays from there. Chapters in `companyVideo.chapters` (seconds).
- The dark panel (fixed warm black `#16100D`, both themes) opens with a scroll-linked
  **circle wipe** (`clipPath: circle()`), echoing the film's transitions.
- The hero orbit's **dust ring** (createOrbitScene.js, "Dust ring around Myst-Core") also comes
  from the film: ~2000 seeded particles swirl in on load and settle into a tilted ring.

## Performance rules
- Keep assets light. The original heavy assets (`public/frames/` 20MB scroll-canvas +
  `myst-tech.mp4` 18MB) were **deleted** — do not reintroduce that pattern; it lagged mobile.
- Lazy-load project images (already done). Compress before committing.

## Commands
```bash
npm install
npm run dev      # local dev (Vite, http://localhost:5173)
npm run build    # production build (use to verify changes compile)
npm run deploy   # build + publish to GitHub Pages
```
Always run `npm run build` after changes to confirm everything compiles.
