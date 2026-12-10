import Section from "./Section";
import Reveal from "./Reveal";
import { projects, type Project } from "@/lib/content";

function Card({ p, large = false }: { p: Project; large?: boolean }) {
  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border border-line bg-panel p-6 transition hover:-translate-y-0.5 hover:border-accent/50 ${
        large ? "sm:p-8" : ""
      }`}
    >
      <p className="font-mono text-xs text-accent-soft">{p.category}</p>
      <h3 className={`mt-2 font-semibold text-white ${large ? "text-2xl" : "text-lg"}`}>{p.title}</h3>
      <p className="mt-3 text-muted">{p.summary}</p>
      <ul className="mt-4 space-y-2 text-sm text-soft">
        {p.points.map((pt) => (
          <li key={pt} className="flex gap-2">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-auto flex flex-wrap gap-2 pt-6">
        {p.tech.map((t) => (
          <li key={t} className="rounded-full bg-white/5 px-2.5 py-0.5 font-mono text-xs text-muted">
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="work" eyebrow="Selected work" title="Case studies">
      <p className="-mt-6 mb-10 max-w-2xl text-muted">
        Production work across enterprise platforms, AI tooling and e-commerce. Client names are left out; details
        are available on request.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <Card p={p} large />
          </Reveal>
        ))}
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {rest.map((p, i) => (
          <Reveal key={p.title} delay={i * 60}>
            <Card p={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
