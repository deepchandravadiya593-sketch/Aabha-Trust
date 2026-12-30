import type { Metadata } from "next";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "About us" };

export default function AboutPage() {
  return <SectionPage
    eyebrow="About Aabha Trust"
    title="A story shaped by purpose."
    intro="Learn about the people, principles and purpose behind Aabha Trust."
    panelTitle="Our story is being prepared."
    panelBody="The Trust’s founding story, mission, vision, leadership profiles and legal registration information will be published after the authorised details and supporting records are provided. We will not invent names, credentials or registration claims."
  />;
}
