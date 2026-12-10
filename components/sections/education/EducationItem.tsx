import { Icon } from "@/components/ui/icon/Icon";
import { TimelineItem, TimelinePoints } from "@/components/ui/timeline/TimelineItem";
import { educationCopy, qualificationLabel, ui, type Education } from "@/content";
import { hrefFor } from "@/lib/anchors";
import { cn } from "@/lib/css";
import { durationLabel } from "@/lib/period";
import styles from "./EducationItem.module.css";
import { crestSrc } from "@/lib/images";

/** One programme: the school's crest on the rail, then the qualification, what it covered and where it led. */
export function EducationItem({ entry }: { entry: Education }) {
  return (
    <TimelineItem
      period={entry.period}
      node={{ logo: crestSrc(entry), color: entry.color }}
      title={entry.title}
      badge={
        <span className={cn(styles.qualification, styles[entry.qualification])}>
          {qualificationLabel[entry.qualification]}
        </span>
      }
      periodLine={false}
      className={styles.entry}
    >
      <p className={styles.school}>
        <a href={entry.url} target="_blank" rel="noopener noreferrer">
          {entry.school}
          <Icon name="arrow-up-right" />
          <span className="sr-only"> ({ui.newTab})</span>
        </a>
      </p>
      <ul className={styles.meta}>
        <li>
          <Icon name="calendar" />
          {entry.period}
        </li>
        <li>
          <Icon name="clock" />
          {durationLabel(entry.period)}
        </li>
        {entry.city && (
          <li>
            <Icon name="map-pin" />
            {entry.city}
          </li>
        )}
      </ul>
      <h4 className={styles.studied}>
        <Icon name="book" />
        {educationCopy.studied}
      </h4>
      <TimelinePoints items={entry.points} className={styles.points} />
      <ul className={styles.topics} aria-label={educationCopy.topics}>
        {entry.topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
      {entry.related && <RelatedLinks related={entry.related} />}
    </TimelineItem>
  );
}

/** Links to the roles and projects on this page that the programme led to or went with. */
function RelatedLinks({ related }: { related: NonNullable<Education["related"]> }) {
  return (
    <div className={styles.related}>
      <b>{related.label}</b>
      {related.items.map((item) => (
        <a key={item.text} href={hrefFor(item.to)}>
          {item.text}
          <Icon name="arrow-right" />
        </a>
      ))}
    </div>
  );
}
