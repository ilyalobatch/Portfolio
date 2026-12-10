import { LogoRow } from "@/components/ui/tech/TechLogo";
import { TimelineItem, TimelinePoints } from "@/components/ui/timeline/TimelineItem";
import { experienceCopy, projectById, type Role } from "@/content";
import { hrefFor } from "@/lib/anchors";
import { isOngoing } from "@/lib/period";
import { ClientChips } from "./ClientChips";
import { projectLogoSrc } from "@/lib/images";
import styles from "./RoleItem.module.css";

interface RoleItemProps {
  role: Role;
  /** The role's step on the particle staircase (the oldest role is 0); hovering the row lights it. */
  step: number;
}

/** One role: the company's logo on the rail (or the role's icon), then what I did, for whom and with what. */
export function RoleItem({ role, step }: RoleItemProps) {
  const org = role.org ? projectById(role.org) : undefined;
  return (
    <TimelineItem
      period={role.period}
      node={org ? { logo: projectLogoSrc(org) } : { icon: role.icon }}
      title={role.title}
      badge={isOngoing(role.period) && <span className={styles.now}>{experienceCopy.now}</span>}
      className={styles.role}
      data-particle-role={step}
    >
      <p className={styles.context}>
        {role.org && org && (
          <>
            <a href={hrefFor({ project: role.org })}>{org.name}</a> ·{" "}
          </>
        )}
        {role.context}
      </p>
      <TimelinePoints items={role.points} />
      {role.clients && <ClientChips projects={role.clients} />}
      {role.tags.length > 0 && <LogoRow names={role.tags} size={18} className={styles.tags} />}
    </TimelineItem>
  );
}
