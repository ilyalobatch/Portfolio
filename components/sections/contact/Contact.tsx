import { anim } from "@/components/motion/anim";
import { Chapter } from "@/components/ui/Chapter";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/content";
import { ContactForm } from "./ContactForm";
import { DirectLinks } from "./DirectLinks";

/** The last chapter: the contact form, then direct links (email, LinkedIn, Telegram). */
export function Contact() {
  return (
    <Chapter section="contact" layout="left">
      <Panel padded {...anim("from-left")}>
        <SectionHeading section="contact" compact />
        <ContactForm recipient={{ name: profile.name, email: profile.links.email }} />
        <DirectLinks />
      </Panel>
    </Chapter>
  );
}
