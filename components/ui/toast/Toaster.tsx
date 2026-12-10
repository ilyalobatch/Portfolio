"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/css";
import { Icon } from "../icon/Icon";
import { TOAST_EVENT, type ToastDetail } from "./toast";
import styles from "./Toaster.module.css";

const VISIBLE_MS = 2800;

/**
 * Shows the messages sent with toast(), bottom-right, for a few seconds. Mount it once (the root layout does).
 * The status region is always in the page, so screen readers announce each message as it appears.
 */
export function Toaster() {
  const [current, setCurrent] = useState<{ id: number; message: string } | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let id = 0;
    let hideTimer = 0;
    const show = ({ detail }: CustomEvent<ToastDetail>) => {
      id += 1;
      setCurrent({ id, message: detail.message });
      setVisible(true);
      clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setVisible(false), VISIBLE_MS);
    };
    window.addEventListener(TOAST_EVENT, show);
    return () => {
      window.removeEventListener(TOAST_EVENT, show);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className={styles.region} role="status" aria-live="polite" aria-atomic="true">
      {/* The text stays while the toast slides out; hidden, it is out of the accessibility tree. */}
      <p className={cn(styles.toast, visible && styles.visible)}>
        <Icon name="check-circle" className={styles.icon} />
        {/* A new key per toast, so a repeated message is announced again. */}
        {current && <span key={current.id}>{current.message}</span>}
      </p>
    </div>
  );
}
