import { Fragment } from "react";
import { anim } from "@/components/motion/anim";
import { Chapter } from "@/components/ui/Chapter";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "@/components/ui/timeline/Timeline";
import { TimelineMilestone } from "@/components/ui/timeline/TimelineMilestone";
import { experienceCopy, milestones, roles } from "@/content";
import { RoleItem } from "./RoleItem";

/**
 * Work experience: the roles on a timeline, newest first, with the turning points between them. The panel sits on the
 * right, beside the particle staircase (a step per role).
 */
export function Experience() {
  return (
    <Chapter section="work" layout="right" width="wide">
      <Panel padded {...anim("from-right")}>
        <SectionHeading section="work" compact />
        <Timeline label={experienceCopy.list}>
          {roles.map((role, i) => {
            const milestone = milestones.find((m) => m.after === role.title);
            return (
              <Fragment key={`${role.title} ${role.period}`}>
                {/* The staircase counts its steps from the oldest role. */}
                <RoleItem role={role} step={roles.length - 1 - i} />
                {milestone && <TimelineMilestone year={milestone.year} title={milestone.title} text={milestone.text} />}
              </Fragment>
            );
          })}
        </Timeline>
      </Panel>
    </Chapter>
  );
}
