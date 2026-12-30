import type { Metadata } from "next";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return <SectionPage
    eyebrow="Your information"
    title="Privacy matters."
    intro="We intend to collect and use personal information only where it is necessary to operate the Trust’s services and respond to people."
    panelTitle="Privacy policy pending legal and operational review."
    panelBody="The final policy must describe the Trust’s actual data controller details, purposes and lawful basis, data categories, processors, retention periods, security controls, donor rights, grievance contact and applicable Indian legal requirements. This page is not a final policy and must be reviewed before launch."
  />;
}
