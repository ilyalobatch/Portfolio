# Illia Lobach — Portfolio

Personal portfolio site. Next.js 16 (App Router) + React 19 + TypeScript, styled with CSS Modules, exported as a
static site and deployed on Netlify. One three.js particle field takes a different shape for each section.

## Run locally

Node 22 or newer (`.nvmrc`).

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
npm run check    # lint, typecheck, format check and build
```

## Project layout

```
app/          layout, page, share image, icons, manifest, robots, sitemap
content/      all text, links and lists (typed)
components/   layout/ (nav, footer), sections/<name>/, ui/ (shared blocks), motion/, particles/ (three.js)
lib/          helpers: anchors, periods, stats, images, SEO, fonts, theme
styles/       design tokens, reset, motion
public/       logos, project screenshots, school crests, portrait
assets/       image sources for `npm run images` (not deployed)
```

Components are server components unless they need the browser (nav highlight, motion, particles, contact form,
copy-email, toasts). `CLAUDE.md` has the full set of conventions.

## Content

Every text, link and list lives in `content/`: site settings and section copy (`site.ts`), profile and hero
(`profile.ts`), stack (`stack.ts`), tool logos (`tech.ts`), experience, projects, education and contact. Edit those
files to update the site; components only handle layout. Search metadata, structured data, the sitemap and the
link-preview image are generated from the same data. Numbers such as the project and technology counts are derived
from it, so they never go stale.

## Images

Sources live in `assets/`: the portrait (`assets/portrait.png`) and one home-page screenshot per project
(`assets/projects/<project id>.webp`). After adding or replacing one, run `npm run images` to regenerate the AVIF/WebP
sizes listed in `lib/images.config.json` (into `public/images/` and `public/projects/`), and commit them.

## Environment variables

Set these locally in `.env.local` and on Netlify under **Site settings → Environment variables**:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_SITE_URL=          # optional; defaults to https://illia-lobach.netlify.app
```

The contact form sends through EmailJS, loaded only when a message is sent. The template receives `from_name`,
`from_email`, `to_name`, `to_email` and `message`. Without the keys, the form tells visitors to email directly.

## Deploy

`netlify.toml` sets the build command (`npm run build`), the publish folder (`out`), cache headers and security
headers (including the Content-Security-Policy).

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs lint, typecheck, format check, build and Lighthouse CI. The
Lighthouse budget (mobile) is in `lighthouserc.json`: performance ≥ 0.9, accessibility, best practices and SEO ≥ 0.95,
LCP ≤ 2.5 s, CLS ≤ 0.1.
