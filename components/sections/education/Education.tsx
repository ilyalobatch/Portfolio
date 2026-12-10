import { anim } from "@/components/motion/anim";
import { Chapter } from "@/components/ui/Chapter";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "@/components/ui/timeline/Timeline";
import { education, educationCopy } from "@/content";
import { EducationItem } from "./EducationItem";
import { EducationStats } from "./EducationStats";

/** Education: a summary row, then the programmes on a timeline, newest first. The panel sits on the right. */
export function Education() {
  return (
    <Chapter section="education" layout="right" width="wide">
      <Panel padded {...anim("from-right")}>
        <SectionHeading section="education" compact />
        <EducationStats />
        <Timeline label={educationCopy.list}>
          {education.map((entry) => (
            <EducationItem key={entry.title} entry={entry} />
          ))}
        </Timeline>
      </Panel>
    </Chapter>
  );
}
