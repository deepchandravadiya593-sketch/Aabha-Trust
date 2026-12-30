import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <span className="eyebrow">Compassion in action</span>
          <h1>Together, we can <em>change lives.</em></h1>
          <p className="hero-copy">
            Creating meaningful impact through compassion, commitment and
            collective action.
          </p>
          <div className="hero-actions">
            <Link href="/donate" className="button" style={{ background: "var(--gold)", color: "var(--forest-deep)" }}>
              Support our mission <ArrowUpRight size={16} />
            </Link>
            <Link href="/work" className="button button-light">
              Discover our work <ArrowDown size={15} />
            </Link>
          </div>
          <div className="hero-aside">
            <strong>Aabha Trust</strong>
            A commitment to people, possibility and a more compassionate tomorrow.
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <div className="section-heading">
            <span className="eyebrow" style={{ color: "var(--gold)" }}>Who we are</span>
            <h2>A mission that goes beyond words.</h2>
            <p>
              Meaningful change begins with people who care — and grows through
              thoughtful action, shared responsibility and lasting commitment.
            </p>
            <Link href="/about" className="text-link">Discover our story <ArrowUpRight size={16} /></Link>
          </div>
          <div className="intro-aside">
            Aabha Trust’s story, leadership, registered details and verified
            organisational information will be published here as the Trust
            provides and approves its official records.
          </div>
        </div>
      </section>

      <section className="values-band">
        <div className="container values-inner">
          <div className="value-item">
            <strong>Compassion</strong>
            <span>People and their dignity at the heart of every effort.</span>
          </div>
          <div className="value-item">
            <strong>Commitment</strong>
            <span>Consistent action guided by purpose and responsibility.</span>
          </div>
          <div className="value-item">
            <strong>Accountability</strong>
            <span>Clear records and openness about how contributions are used.</span>
          </div>
        </div>
      </section>

      <section className="section feature-section">
        <div className="container feature-grid">
          <div className="feature-panel">
            <small>Our promise</small>
            <p>Every contribution deserves care, respect and accountability.</p>
            <small>AABHA TRUST · INDIA</small>
          </div>
          <div className="feature-copy">
            <span className="eyebrow" style={{ color: "var(--gold)" }}>Our work</span>
            <h2>Purpose becomes powerful when we act together.</h2>
            <p>
              Explore the initiatives and projects led by Aabha Trust. Project
              stories, photographs, locations and impact figures will appear
              here only after they have been supplied and verified.
            </p>
            <Link href="/work" className="text-link">Explore our work <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section transparency-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow" style={{ color: "var(--gold)" }}>Transparency centre</span>
            <h2>Trust is built through transparency.</h2>
            <p>
              We believe accountability should be visible. Official reports,
              financial summaries and supporting documents will be published
              once reviewed and authorised by the Trust.
            </p>
          </div>
          <div className="transparency-card">
            <div>
              <h3>Clear records. Responsible stewardship.</h3>
              <p>Financial figures and downloadable reports will be based on approved records — never estimates or invented statistics.</p>
            </div>
            <Link href="/transparency" className="button button-dark">Visit transparency <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">Be part of the change</span>
            <h2>Be the reason someone smiles.</h2>
          </div>
          <Link href="/donate" className="button">Make a donation <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
