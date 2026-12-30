import type { Metadata } from "next";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "Volunteer" };

export default function VolunteerPage() {
  return <SectionPage
    eyebrow="Get involved"
    title="Give your time to a meaningful cause."
    intro="People bring skills, energy and care that can help communities move forward."
    panelTitle="Volunteer applications will open soon."
    panelBody="The Trust’s volunteer opportunities, areas of interest and application process will be published once confirmed by the team. A secure application form will be added with clear privacy information."
    action={{ href: "/contact", label: "Contact the Trust" }}
  />;
}
