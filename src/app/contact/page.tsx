import type { Metadata } from "next";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <SectionPage
    eyebrow="Contact"
    title="We would be glad to hear from you."
    intro="For questions, collaboration ideas or information about the Trust, please use verified official contact details."
    panelTitle="Official contact details pending verification."
    panelBody="The Trust’s registered address, official email address, telephone number and verified social media links will be published after they are supplied and confirmed. A public contact form will be enabled with server-side validation and spam protection in a later implementation phase."
  />;
}
