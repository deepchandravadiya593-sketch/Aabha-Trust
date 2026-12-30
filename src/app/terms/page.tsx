import type { Metadata } from "next";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "Terms and conditions" };

export default function TermsPage() {
  return <SectionPage
    eyebrow="Website information"
    title="Terms and conditions."
    intro="The terms governing use of this website will be published here."
    panelTitle="Terms are being prepared."
    panelBody="The final terms must be reviewed and approved by the Trust, including website use, intellectual property, acceptable use, disclaimers, dispute handling and governing law. This placeholder is not a binding or complete legal document."
  />;
}
