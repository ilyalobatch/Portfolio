# Illia Lobach — Portfolio

Personal portfolio site. Next.js (App Router) + TypeScript + Tailwind CSS v4, exported as a static site and deployed on Netlify.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Content

All text lives in `lib/content.ts`: profile, about, stack, case studies, experience and education. Edit that file to update the site; components in `components/` only handle layout.

## Contact form

The form sends through EmailJS. Set these environment variables (locally in `.env.local`, on Netlify under **Site settings → Environment variables**):

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

The template receives `from_name`, `from_email`, `to_name`, `to_email` and `message`, the same fields as the previous version. Without the keys, the form tells visitors to email directly.

## Deploy

`netlify.toml` sets the build command (`npm run build`) and publish folder (`out`).
