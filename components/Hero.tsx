import { profile } from "@/lib/content";

// Pre-sized files from `npm run images`. Static export can't resize images at request time,
// so a plain <picture> serves AVIF/WebP directly.
const widths = [256, 384, 512, 640];
const srcSet = (ext: string) => widths.map((w) => `/images/portrait-${w}.${ext} ${w}w`).join(", ");
const sizes = "(min-width: 640px) 256px, 208px";

export default function Hero() {
  return (
    <section id="top" className="glow relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 sm:py-32 md:grid-cols-[1fr_auto]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3 py-1 text-xs text-muted">
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
            {profile.location}
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            {profile.name}
            <span className="mt-2 block bg-gradient-to-r from-accent-soft to-sky-300 bg-clip-text text-transparent">
              {profile.role}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
          <p className="mt-4 font-mono text-sm text-soft/80">{profile.techLine}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-lg bg-accent-strong px-5 py-3 text-sm font-medium text-white transition hover:bg-accent-strong/85"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-line px-5 py-3 text-sm font-medium text-soft transition hover:border-accent/60 hover:text-white"
            >
              Get in touch
            </a>
          </div>
        </div>
        <div className="relative mx-auto md:mx-0">
          <div
            className="absolute -inset-3 rounded-full bg-gradient-to-tr from-accent/40 to-sky-400/20 blur-2xl"
            aria-hidden
          />
          <picture>
            <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
            <img
              src="/images/portrait-512.webp"
              srcSet={srcSet("webp")}
              sizes={sizes}
              alt={`Portrait of ${profile.name}`}
              width={256}
              height={256}
              fetchPriority="high"
              decoding="async"
              className="relative size-52 rounded-full border border-line object-cover sm:size-64"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
