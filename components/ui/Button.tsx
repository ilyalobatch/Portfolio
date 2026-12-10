import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ui } from "@/content/site";
import type { CallToAction } from "@/content/types";
import { hrefFor } from "@/lib/anchors";
import { cn } from "@/lib/css";
import { Icon } from "./icon/Icon";
import type { IconName } from "./icon/icons";
import styles from "./Button.module.css";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  icon?: IconName;
  iconAt?: "start" | "end";
  primary?: boolean;
  /** Opens in a new tab, with an arrow and a screen-reader note. */
  external?: boolean;
  className?: string;
}

/** A real <button> (form submit, actions) in the same style as <ButtonLink>. */
export function Button({
  primary,
  className,
  type = "button",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) {
  return <button type={type} className={cn(styles.button, primary && styles.primary, className)} {...rest} />;
}

/** A link styled as a button: dark by default, violet when primary. */
export function ButtonLink({ href, children, icon, iconAt = "start", primary, external, className }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cn(styles.button, primary && styles.primary, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icon && iconAt === "start" && <Icon name={icon} />}
      {children}
      {icon && iconAt === "end" && <Icon name={icon} />}
      {external && (
        <>
          <Icon name="arrow-up-right" />
          <span className="sr-only">({ui.newTab})</span>
        </>
      )}
    </a>
  );
}

/** A call to action from the content: an in-page section or an external URL. */
export function ActionLink({ action, className }: { action: CallToAction; className?: string }) {
  const external = "url" in action.to;
  return (
    <ButtonLink
      href={"url" in action.to ? action.to.url : hrefFor(action.to)}
      icon={action.icon}
      iconAt={action.iconAt}
      primary={action.primary}
      external={external}
      className={className}
    >
      {action.label}
    </ButtonLink>
  );
}
