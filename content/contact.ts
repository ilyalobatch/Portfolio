import type { IconName } from "@/components/ui/icon/icons";
import type { ContactChannel } from "./types";

export type ContactFieldName = "name" | "email" | "message";

/** A field of the contact form. Empty fields show `missing` (or `error`); an invalid email shows `error`. */
export interface ContactField {
  label: string;
  placeholder: string;
  icon: IconName;
  error: string;
  missing?: string;
  type?: "text" | "email";
  autoComplete?: string;
  /** A multi-line field (textarea) this many rows tall. */
  rows?: number;
  maxLength?: number;
}

const fields: Record<ContactFieldName, ContactField> = {
  name: {
    label: "Your Name",
    placeholder: "What's your name?",
    icon: "user",
    error: "Please enter your name.",
    autoComplete: "name",
  },
  email: {
    label: "Your Email",
    placeholder: "What's your email?",
    icon: "mail",
    error: "Please enter a valid email address.",
    missing: "Please enter your email.",
    type: "email",
    autoComplete: "email",
  },
  message: {
    label: "Your Message",
    placeholder: "What do you want to build?",
    icon: "message",
    error: "Please write a message.",
    rows: 4,
    maxLength: 2000,
  },
};

export const contactForm = {
  /** In the order they appear. */
  fields,
  /** Hidden from people and screen readers; bots that fill it in get a success message and nothing is sent. */
  honeypot: { name: "company", label: "Company" },
  /** A line under the button: what the details are used for. */
  privacy: "Your name and email are used only to reply to your message.",
  submit: { idle: "Send", sending: "Sending…", icon: "send" } satisfies {
    idle: string;
    sending: string;
    icon: IconName;
  },
  /** {name} and {email} are filled in when shown (lib/text.ts fillIn). */
  status: {
    sent: "Thanks, {name}! I'll get back to you soon.",
    notConnected: "The form isn't connected yet. Please email me at {email}.",
    failed: "Something went wrong. Please try again or email me at {email}.",
  },
};

export const directLinks = {
  label: "Or reach me directly",
  channels: [
    { kind: "email", label: "Email", icon: "mail", action: "Copy" },
    { kind: "linkedin", label: "LinkedIn", icon: "linkedin", action: "Open" },
    { kind: "telegram", label: "Telegram", icon: "send", action: "Open" },
  ] satisfies readonly ContactChannel[],
  copied: "Copied",
  copiedToast: "Email copied. Talk soon!",
  /** The email row's accessible name ({email} is filled in). */
  copyLabel: "Copy email address {email}",
  /** The action pills' icons. */
  icons: { copy: "copy", copied: "check-circle", open: "arrow-up-right" } satisfies Record<string, IconName>,
};
