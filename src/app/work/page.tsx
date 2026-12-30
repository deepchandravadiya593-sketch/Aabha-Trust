import type { Metadata } from "next";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "Our work" };

export default function WorkPage() {
  return <SectionPage
    eyebrow="Our work"
    title="Turning purpose into action."
    intro="Discover the projects, initiatives and progress made possible through collective effort."
    panelTitle="Verified project stories will appear here."
    panelBody="Project categories, locations, dates, photographs, beneficiary counts, expenditure and outcomes will be added from Trust-approved records. No projects or impact statistics are displayed until verified."
    action={{ href: "/partner", label: "Explore partnership" }}
  />;
}
