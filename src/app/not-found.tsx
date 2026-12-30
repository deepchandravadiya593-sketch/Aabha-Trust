import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-body">
      <div className="container">
        <span className="eyebrow" style={{ color: "var(--gold)" }}>404 · Page not found</span>
        <h1 style={{ font: "400 clamp(42px,6vw,68px)/1.1 var(--font-display), Georgia, serif", color: "var(--forest)", maxWidth: 650 }}>This page seems to have wandered.</h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>The page you are looking for may have moved or may not exist.</p>
        <Link href="/" className="button button-dark">Return home</Link>
      </div>
    </section>
  );
}
