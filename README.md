# Illia Lobach — Portfolio

Personal portfolio site. Next.js (App Router) + TypeScript + Tailwind CSS v4, exported as a static site and deployed on Netlify.

## Run locally

Node 22 or newer (`.nvmrc`).

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
npm run check    # lint, typecheck, format check and build
```

## Content

All text lives in `lib/content.ts`: site settings, profile, about, stack, case studies, experience and education. Edit that file to update the site; components in `components/` only handle layout. Search metadata, structured data, the sitemap and the link-preview image are generated from the same file.

## Portrait

The source photo is `assets/portrait.png`. After replacing it, run `npm run images` to regenerate the AVIF/WebP sizes in `public/images/`, and commit them.

## Environment variables

Set these locally in `.env.local` and on Netlify under **Site settings → Environment variables**:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_SITE_URL=          # optional; defaults to https://ilya-lobach.netlify.app
```

The contact form sends through EmailJS. The template receives `from_name`, `from_email`, `to_name`, `to_email` and `message`. Without the keys, the form tells visitors to email directly.

## Deploy

`netlify.toml` sets the build command (`npm run build`), the publish folder (`out`), cache headers and security headers.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs lint, typecheck, format check, build and Lighthouse CI. The Lighthouse budget is in `lighthouserc.json`.
