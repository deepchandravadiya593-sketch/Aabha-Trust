import type { Metadata } from "next";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "Donation policy" };

export default function DonationPolicyPage() {
  return <SectionPage
    eyebrow="Giving responsibly"
    title="Our donation policy."
    intro="Donation instructions and acknowledgement rules will be stated clearly before the donation workflow is enabled."
    panelTitle="Donation policy pending Trust approval."
    panelBody="The final policy must explain accepted donation channels, verification, acknowledgement and receipt eligibility, refunds or mistaken transfers, donor privacy, foreign contribution restrictions where applicable and grievance handling. No tax deduction is promised by this placeholder."
  />;
}
