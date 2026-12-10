import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/css";
import styles from "./Panel.module.css";

type PanelProps<T extends ElementType> = {
  /** The element to render (div by default). */
  as?: T;
  /** A faint violet border instead of the green → pink one. */
  soft?: boolean;
  /** Standard inner padding. */
  padded?: boolean;
} & ComponentPropsWithoutRef<T>;

/** A frosted glass card with a gradient hairline border. */
export function Panel<T extends ElementType = "div">({ as, soft, padded, className, ...rest }: PanelProps<T>) {
  const Tag: ElementType = as ?? "div";
  return <Tag className={cn(styles.panel, soft && styles.soft, padded && styles.padded, className)} {...rest} />;
}
