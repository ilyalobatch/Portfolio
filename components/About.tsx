import Section from "./Section";
import Reveal from "./Reveal";
import { about, highlights, stack } from "@/lib/content";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Building whole products, end to end">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={100} className="grid grid-cols-2 gap-3 self-start">
          {highlights.map((h) => (
            <div key={h.label} className="rounded-xl border border-line bg-panel p-5">
              <p className="text-lg font-semibold text-white sm:text-xl">{h.value}</p>
              <p className="mt-1 text-sm text-muted">{h.label}</p>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <h3 className="text-sm font-medium uppercase tracking-wider text-soft">Stack</h3>
        <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((s) => (
            <div key={s.group}>
              <p className="font-mono text-xs text-accent-soft">{s.group}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <li key={i} className="rounded-md border border-line bg-panel px-2.5 py-1 text-sm text-soft">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
