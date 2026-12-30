import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark" aria-hidden="true">A</span>
            <span className="brand-name">Aabha <span>Trust</span></span>
          </Link>
          <p className="footer-note">
            Building a more compassionate future through meaningful,
            accountable action.
          </p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Explore</span>
          <Link href="/about">About us</Link>
          <Link href="/work">Our work</Link>
          <Link href="/transparency">Transparency</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Get involved</span>
          <Link href="/donate">Donate</Link>
          <Link href="/partner">Partner with us</Link>
          <Link href="/volunteer">Volunteer</Link>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Information</span>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/donation-policy">Donation policy</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Aabha Trust. All rights reserved.</span>
        <span>Compassion · Commitment · Accountability</span>
      </div>
    </footer>
  );
}
