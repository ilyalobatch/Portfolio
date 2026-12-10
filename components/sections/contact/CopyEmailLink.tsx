"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon/Icon";
import { toast } from "@/components/ui/toast/toast";
import { directLinks } from "@/content/contact";
import { fillIn } from "@/lib/text";
import { cn } from "@/lib/css";
import styles from "./DirectLinks.module.css";

const COPIED_MS = 2200;

interface CopyEmailLinkProps {
  email: string;
  /** The pill's word before copying ("Copy"). */
  action: string;
  /** The row's icon tile, name and caption (server-rendered). */
  children: ReactNode;
}

/**
 * The email row: a click copies the address and turns the pill into a green "Copied" for a moment. It is a mailto:
 * link underneath, which is what opens if the clipboard is refused (or before the page's JavaScript has loaded).
 */
export function CopyEmailLink({ email, action, children }: CopyEmailLinkProps) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copy(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.assign(`mailto:${email}`);
      return;
    }
    setCopied(true);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
    toast(directLinks.copiedToast);
  }

  return (
    <a
      href={`mailto:${email}`}
      aria-label={fillIn(directLinks.copyLabel, { email })}
      onClick={copy}
      className={cn(styles.row, styles.email, copied && styles.copied)}
      data-lift
    >
      {children}
      <span className={styles.action}>
        <span className={styles.actionText}>{copied ? directLinks.copied : action}</span>
        <Icon name={copied ? directLinks.icons.copied : directLinks.icons.copy} />
      </span>
    </a>
  );
}
