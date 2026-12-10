import Section from "./Section";
import Reveal from "./Reveal";
import { education, experience, type TimelineItem } from "@/lib/content";

function List({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative space-y-8 border-l border-line pl-6">
      {items.map((it, i) => (
        <li key={it.title + it.period}>
          {/* Outside <Reveal>: its transform would make the dot position against the block, not the line. */}
          <span className="absolute -left-[5px] mt-2 size-2.5 rounded-full border-2 border-ink bg-accent" aria-hidden />
          <Reveal delay={i * 50}>
            <p className="font-mono text-xs text-muted">{it.period}</p>
            <h4 className="mt-1 font-semibold text-white">{it.title}</h4>
            <p className="text-sm text-accent-soft">{it.context}</p>
            {it.points && (
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {it.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export default function Timeline() {
  return (
    <Section id="experience" eyebrow="Path" title="Experience & education">
      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="mb-6 text-sm font-medium uppercase tracking-wider text-soft">Experience</h3>
          <List items={experience} />
        </div>
        <div>
          <h3 className="mb-6 text-sm font-medium uppercase tracking-wider text-soft">Education</h3>
          <List items={education} />
        </div>
      </div>
    </Section>
  );
}
