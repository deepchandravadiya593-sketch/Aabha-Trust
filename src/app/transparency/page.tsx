import type { Metadata } from "next";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "Transparency" };

export default function TransparencyPage() {
  return <SectionPage
    eyebrow="Transparency centre"
    title="Trust is built through transparency."
    intro="Every contribution deserves accountability. Our public reporting will be grounded in approved financial records and authorised documents."
    panelTitle="Reports library"
    panelBody="Annual reports, audited financial statements, project utilisation reports and applicable registration documents will be published here once supplied and authorised. Financial totals and allocation charts are intentionally omitted until verified source records are available."
  />;
}
