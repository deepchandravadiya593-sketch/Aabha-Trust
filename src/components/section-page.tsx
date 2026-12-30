import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type SectionPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  panelTitle: string;
  panelBody: string;
  action?: { href: string; label: string };
};

export function SectionPage({
  eyebrow, title, intro, panelTitle, panelBody, action
}: SectionPageProps) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
        </div>
      </section>
      <section className="page-body">
        <div className="container">
          <div className="section-heading" style={{ marginBottom: 42 }}>
            <p>{intro}</p>
          </div>
          <div className="notice-panel">
            <h2>{panelTitle}</h2>
            <p>{panelBody}</p>
            {action && (
              <Link href={action.href} className="text-link">
                {action.label} <ArrowUpRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
