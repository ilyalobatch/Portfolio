import Image from "next/image";
import { profile } from "@/lib/content";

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
          <p className="mt-4 font-mono text-sm text-soft/80">
            React · Next.js · TypeScript · .NET · Node.js · AI agents & MCP · E-commerce
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent/90"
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
          <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-accent/40 to-sky-400/20 blur-2xl" aria-hidden />
          <Image
            src="/my-photo.png"
            alt="Portrait of Illia Lobach"
            width={260}
            height={260}
            priority
            className="relative size-52 rounded-full border border-line object-cover sm:size-64"
          />
        </div>
      </div>
    </section>
  );
}
