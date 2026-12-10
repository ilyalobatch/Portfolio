# Portfolio — rules for coding sessions

> New session? If `HANDOFF.md` exists in this folder, read it first: it holds the current state and next steps.
> This file is the standing rules.

## What this is

Illia Lobach's personal portfolio. Next.js 16 (App Router) + TypeScript + Tailwind CSS v4, built as a
static export (`output: "export"`) into `out/` and deployed on Netlify (`netlify.toml`).

```bash
npm ci              # node_modules must be installed on the machine that builds (native binaries per OS)
npm run dev         # http://localhost:3000
npm run check       # lint + typecheck + format check + build: must pass before any commit
npm run lint        # ESLint (eslint-config-next)
npm run typecheck   # tsc --noEmit
npm run format      # Prettier, printWidth 120
npm run images      # regenerate the portrait files after changing assets/portrait.png
```

If the build fails with a missing `*.darwin-arm64.node` (or similar), `node_modules` or `.next` came from another
OS: run `npm ci` and delete `.next`.

## Content rules

- All text lives in `lib/content.ts`, including site settings (`site`: URL, title, description, keywords).
  Components in `components/` only handle layout.
- No company or client names in the hero, About or case studies. Case studies describe the work, not the client.
- The experience timeline describes roles and context without employer names. Education names the institutions.
- Positioning matches the LinkedIn headline: "Full-Stack Engineer · React, Next.js & TypeScript · .NET & Node.js ·
  AI agents, MCP & integrations · E-commerce".

## Design rules

- Dark, clean and fast. Subtle motion only; no Three.js or heavy 3D.
- Reveal-on-scroll: `components/Reveal.tsx` is a server component that only marks blocks; the single client
  `components/RevealObserver.tsx` animates blocks that start below the fold. Content must stay visible without JS.
- Respect `prefers-reduced-motion` (handled in `app/globals.css` and `RevealObserver`).
- System font stack; don't add `next/font/google` (keeps builds working offline).
- Colours are theme tokens in `app/globals.css` (`ink`, `panel`, `line`, `muted`, `soft`, `accent`, `accent-soft`,
  `accent-strong`). Filled buttons use `bg-accent-strong`: white text on `accent` fails WCAG AA contrast.

## Images

- Static export can't resize images at request time, so don't use `next/image` for real photos.
- The portrait source is `assets/portrait.png` (not deployed). `npm run images` writes square AVIF/WebP sizes to
  `public/images/` and `assets/portrait-480.jpg` (used by the share image). Commit the generated files.
- `components/Hero.tsx` serves them with `<picture>` + `srcSet`.

## SEO

- Metadata in `app/layout.tsx`; JSON-LD (`ProfilePage` + `Person`) built in `lib/seo.ts` from `lib/content.ts`.
- `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts`, favicon `public/icon.svg`.
- Share image and iOS icon are route handlers named `app/og.png/route.tsx` and `app/apple-touch-icon.png/route.tsx`,
  not `opengraph-image.tsx` / `apple-icon.tsx`: those export files without an extension, which Netlify would serve
  without an image content type.
- The site URL comes from `NEXT_PUBLIC_SITE_URL` (default `https://ilya-lobach.netlify.app`). Change that one
  variable when moving to a custom domain.

## Headers and caching

- `netlify.toml` sets a year-long immutable cache on `/_next/static/*` and security headers on every page,
  including a Content-Security-Policy. Anything that loads from a new origin (scripts, fetch, fonts, workers, wasm)
  needs its origin added to the CSP, or it will be blocked in production but not in `npm run dev`.

## CI

- `.github/workflows/ci.yml` runs lint, typecheck, format check, build and Lighthouse CI on pushes and PRs.
- `lighthouserc.json` holds the budget (mobile): performance ≥ 0.9, accessibility/best practices/SEO ≥ 0.95,
  LCP ≤ 2.5 s, CLS ≤ 0.1. Reports go to `.lighthouseci/` (gitignored), never to public storage.

## Contact form

EmailJS, keys from `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
(`.env.local` locally, Netlify environment variables in production). Template params: `from_name`, `from_email`,
`to_name`, `to_email`, `message`. Without keys the form tells visitors to email directly. A hidden `company` field
is a honeypot: if it's filled, the form reports success and sends nothing.

## Git

- `master` is the old Vite + Three.js site, still live on Netlify. Don't touch it.
- New work goes on `redesign/nextjs`. Don't push, merge or deploy without asking.
- The GitHub repo (`ilyalobatch/Portfolio`) is **public**: never commit secrets, `.env*` files or private client details.
