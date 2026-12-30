import type { Metadata } from "next";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "Partnerships" };

export default function PartnerPage() {
  return <SectionPage
    eyebrow="Partnerships"
    title="Together, we can create a greater impact."
    intro="We welcome conversations with organisations and individuals interested in responsible, meaningful collaboration."
    panelTitle="Build a partnership with Aabha Trust."
    panelBody="Sponsorship opportunities, partnership proposals and institutional documentation will be published after the Trust supplies and approves its organisational profile and supporting records. No CSR eligibility or tax benefit is implied."
    action={{ href: "/contact", label: "Contact the Trust" }}
  />;
}
