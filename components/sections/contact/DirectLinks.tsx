import { useId } from "react";
import { anim } from "@/components/motion/anim";
import { Icon } from "@/components/ui/icon/Icon";
import { IconTile } from "@/components/ui/IconTile";
import { directLinks, profile, ui } from "@/content";
import type { ContactChannel } from "@/content/types";
import { cn } from "@/lib/css";
import { CopyEmailLink } from "./CopyEmailLink";
import styles from "./DirectLinks.module.css";

/** The last part of a profile URL: https://t.me/ilya_lobatch → ilya_lobatch. */
const handleOf = (url: string) => new URL(url).pathname.split("/").filter(Boolean).pop() ?? "";

// The line under each channel's name.
const captions: Record<ContactChannel["kind"], string> = {
  email: profile.links.email,
  linkedin: profile.name,
  telegram: `@${handleOf(profile.links.telegram)}`,
};

/** The channel's icon tile, name and caption: the part of a row that the email and link rows share. */
function ChannelInfo({ channel }: { channel: ContactChannel }) {
  return (
    <>
      <IconTile icon={channel.icon} size="sm" className={styles.tile} />
      <span className={styles.text}>
        <span className={styles.name}>{channel.label}</span>
        <span className={styles.caption}>{captions[channel.kind]}</span>
      </span>
    </>
  );
}

/** A profile link that opens in a new tab. */
function ExternalChannel({ channel, href }: { channel: ContactChannel; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn(styles.row, styles[channel.kind])} data-lift>
      <ChannelInfo channel={channel} />
      <span className={styles.action}>
        <span className={styles.actionText}>{channel.action}</span>
        <Icon name={directLinks.icons.open} />
      </span>
      <span className="sr-only">({ui.newTab})</span>
    </a>
  );
}

/** "Or reach me directly": email (copies the address), LinkedIn and Telegram, each in its brand colour. */
export function DirectLinks() {
  const labelId = useId();
  return (
    <div className={styles.direct}>
      <p id={labelId} className={styles.label} {...anim("fade-up")}>
        {directLinks.label}
      </p>
      <ul className={styles.list} aria-labelledby={labelId}>
        {directLinks.channels.map((channel) => (
          <li key={channel.kind} {...anim("from-left", 70)}>
            {channel.kind === "email" ? (
              <CopyEmailLink email={profile.links.email} action={channel.action}>
                <ChannelInfo channel={channel} />
              </CopyEmailLink>
            ) : (
              <ExternalChannel channel={channel} href={profile.links[channel.kind]} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
