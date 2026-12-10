# Portfolio — rules for coding sessions

> New session? If `HANDOFF.md` exists in this folder, read it first: it holds the current state and next steps.
> This file is the standing rules.

## What this is

Illia Lobach's personal portfolio. Next.js 16 (App Router) + React 19 + TypeScript, styled with CSS Modules, built as a
static export (`output: "export"`) into `out/` and deployed on Netlify (`netlify.toml`). The design is the approved
"Particle story" prototype (`prototypes/story.html`, not deployed): the legacy look (Poppins, deep navy, violet,
green → pink) with one three.js particle field that takes a different shape for each section.

```bash
npm ci              # node_modules must be installed on the machine that builds (native binaries per OS)
npm run dev         # http://localhost:3000
npm run check       # lint + typecheck + format check + build: must pass before any commit
npm run lint        # ESLint (eslint-config-next)
npm run typecheck   # tsc --noEmit
npm run format      # Prettier, printWidth 120
npm run images      # rebuild the portrait and project screenshot files after changing a source in assets/
```

If the build fails with a missing `*.darwin-arm64.node` (or similar), `node_modules` or `.next` came from another
OS: run `npm ci` and delete `.next`.

## Structure

```
app/                 layout (fonts, metadata, chrome), page (sections in sectionOrder), og.png, icons, manifest…
content/             every text, link and list, typed (types.ts); index.ts re-exports all of it
components/
  layout/            Nav (+ NavLinks, the client part), ScrollProgress, Footer, SkipLink
  sections/<name>/   one folder per section: Hero, Overview, Stack, Experience, Projects, Education, Contact
  ui/                shared building blocks: Chapter, Panel, SectionHeading, ButtonLink, IconTile, ResponsiveImage,
                     icon/ (sprite + <Icon>), tech/ (logos, chips), timeline/, toast/
  motion/            anim()/intro() props, SplitWords, MotionObserver (the one client observer)
  particles/         ParticleField (client loader) + engine/ (three.js, plain TypeScript)
lib/                 helpers: anchors, period, stats, images (+ images.config.json), seo, fonts, theme, css
styles/              tokens.css (design tokens), base.css (reset), motion.css (entrance system)
public/              logos/, projects/ (screenshots + logos), education/, images/ (portrait)
assets/              image sources for `npm run images` (not deployed)
```

## Code rules

- **Server components by default.** `"use client"` only for an interactive leaf (today: NavLinks, ContactForm,
  CopyEmailLink, Toaster, MotionObserver, ParticleField). Keep them small, pass serializable props, and import content
  in them from the one module they need (`@/content/contact`), never the barrel.
- **Nothing hardcoded in components.** Copy, links and lists come from `content/`; section ids from `sections`;
  in-page links from `lib/anchors.ts`; numbers are derived (`lib/stats.ts`). Tool names are typed (`TechName`), so a
  tool without a logo in `content/tech.ts` fails the type check.
- **Styling:** a CSS Module beside each component, using the tokens in `styles/tokens.css` (no Tailwind). Inline
  styles only for CSS custom properties (`cssVars()`).
- Named exports for components; Next.js special files use default exports.

## Content rules

- All text lives in `content/`, including site settings (`site`: URL, title, description, keywords).
- Facts only, public only: Projects lists real, live products with their screenshot, logo and link. No customer names,
  internal apps, architecture or infrastructure details, internal numbers, or commit stats.
- The experience timeline names the employer and client projects (owner's call, Dec 2026); education names the
  institutions.
- Positioning matches the LinkedIn headline: "Full-Stack Engineer · React, Next.js & TypeScript · .NET & Node.js ·
  AI agents, MCP & integrations · E-commerce".

## Design and motion

- Dark, interactive and fast: one particle field; everything else uses subtle motion.
- The load sequence (nav, hero) is CSS only: `intro(type, delay)` → `data-intro` keyframes, so it plays before
  hydration and without JS. Scroll entrances: `anim(type)` → `data-anim`; the single client `MotionObserver` hides
  only what starts below the fold and reveals it on scroll, so content stays visible without JS.
- Timeline rails and the top progress bar use CSS scroll-driven animations (`@supports`), no JS; unsupported browsers
  get a fully drawn rail.
- Respect `prefers-reduced-motion` everywhere (styles/motion.css, the particle engine, CSS animations).
- Poppins is self-hosted with `next/font/local` from `@fontsource/poppins` (works offline; no font host in the CSP).
  Don't add `next/font/google`.

## Particles

- `components/particles/ParticleField.tsx` renders the fixed canvas and loads `engine/` with a dynamic `import()`
  after `load`, on the first interaction (or 3.5 s without one), at an idle moment, so three.js is a separate chunk
  and its startup never competes with loading (it used to push CI's Lighthouse blocking time over budget). It skips
  data saver and slow or missing WebGL 2.
- One shape per section (`data-chapter` on each `<Chapter>` picks it): orbit rings (hero), globe, layers, staircase
  (a step per role), browser windows (one per project), graduation cap, paper plane. Counts come from the content.
- The hero rings follow the `[data-orbit]` element and its CSS `--R1`; the inner ring uses `ORBIT_INNER_RATIO`
  (`components/sections/hero/orbit.ts`), shared with the CSS.
- Phones (≤ 760px, `PHONE_MAX_WIDTH`): every chapter but the hero starts with an empty stage (`data-particle-stage`,
  rendered by `<Chapter>`, 230px) and `engine/stage.ts` fits that chapter's shape into it every frame, so no shape sits
  behind text; the hero's orbit moves above its text. The stages are reserved in CSS (no layout shift) and collapse
  under `html.no-particles` when the field can't run.
- Hovering `[data-particle-role]` / `[data-particle-project]` lights that step / window.
- Rendering pauses in hidden tabs; resolution drops to 1× if the first seconds run below 45 fps. No allocations in
  the frame loop.

## Images

- Static export can't resize images at request time, so don't use `next/image` for photos. `npm run images` writes
  AVIF/WebP sizes (listed in `lib/images.config.json`) for the portrait (`public/images/`) and the project screenshots
  (`public/projects/`), plus `assets/portrait-480.jpg` for the share image. `<ResponsiveImage>` serves them. Commit
  the generated files.

## SEO

- Metadata in `app/layout.tsx`; JSON-LD (`ProfilePage` + `Person`) built in `lib/seo.ts` from `content/`.
- `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts`; favicons are `app/icon.svg`, `app/icon.png` and
  `app/apple-icon.png` (static files, so they export with their extensions).
- The share image is a route handler named `app/og.png/route.tsx`, not `opengraph-image.tsx`: that would export a
  file without an extension, which Netlify would serve without an image content type.
- The site URL comes from `NEXT_PUBLIC_SITE_URL` (default `https://illia-lobach.netlify.app`). Change that one
  variable when moving to a custom domain.

## Headers and caching

- `netlify.toml` sets a year-long immutable cache on `/_next/static/*`, a day on the image folders, and security
  headers on every page, including a Content-Security-Policy. Anything that loads from a new origin (scripts, fetch,
  fonts, workers, wasm) needs its origin added to the CSP, or it will be blocked in production but not in `npm run dev`.

## Tests

- `npm test` (Vitest, `tests/`) covers the helpers in `lib/` (periods, anchors, text, css) and checks the content is
  consistent: every tool has a logo file, every project has its logo and screenshot, role/project links and
  milestones point at real entries, derived numbers and the JSON-LD are right. `npm run check` runs them.
- Add a test when you add a helper or a new kind of content rule.

## CI

- `.github/workflows/ci.yml` runs lint, typecheck, format check, tests, build and Lighthouse CI on pushes and PRs.
- `.github/dependabot.yml` opens weekly dependency PRs (minor and patch grouped; TypeScript and ESLint majors skipped).
- `lighthouserc.json` holds the budget (mobile): performance ≥ 0.9, accessibility/best practices/SEO ≥ 0.95,
  LCP ≤ 2.5 s, CLS ≤ 0.1. Reports go to `.lighthouseci/` (gitignored), never to public storage.

## Contact form

EmailJS, keys from `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
(`.env.local` locally, Netlify environment variables in production). Template params: `from_name`, `from_email`,
`to_name`, `to_email`, `message`. The library loads only when the form is sent. Without keys the form tells visitors
to email directly. A hidden `company` field is a honeypot: if it's filled, the form reports success and sends nothing.

## Git

- `master` is the live site: Netlify builds and deploys every push to it (since 11 Dec 2026; the old Vite site is in
  `master`'s history before `f857d3f`).
- Work on a branch (`redesign/nextjs` or a new one) and merge into `master` when it's ready. Don't push, merge or
  deploy without asking.
- Pushing needs the GitHub account that owns the repo (`ilyalobatch`).
- The GitHub repo (`ilyalobatch/Portfolio`) is **public**: never commit secrets, `.env*` files or private client details.
