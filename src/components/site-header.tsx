import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";

const links = [
  { href: "/about", label: "About us" },
  { href: "/work", label: "Our work" },
  { href: "/transparency", label: "Transparency" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Aabha Trust home">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span className="brand-name">Aabha <span>Trust</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>
        <Link href="/donate" className="button button-dark header-donate">
          Donate <ArrowUpRight size={16} strokeWidth={1.8} />
        </Link>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu"><Menu size={23} /></summary>
          <nav aria-label="Mobile navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>{link.label}</Link>
            ))}
            <Link href="/donate">Make a donation <ArrowUpRight size={16} /></Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
