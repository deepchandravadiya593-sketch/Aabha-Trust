import type { Metadata } from "next";

export const metadata: Metadata = { title: "Donate" };

export default function DonatePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Support our mission</span>
          <h1>Your contribution matters.</h1>
        </div>
      </section>
      <section className="page-body">
        <div className="container">
          <div className="notice-panel">
            <h2>Official donation details are being configured.</h2>
            <p>The Trust’s verified UPI QR code, beneficiary name and payment instructions must be supplied and confirmed by an authorised representative before donations can be accepted through this website.</p>
            <div className="donation-note">Please do not transfer money to any QR code or UPI ID claiming to represent Aabha Trust unless you have independently confirmed the details through the Trust’s official communication channels.</div>
            <p>When enabled, this page will support manual QR payment submissions. Uploading a payment screenshot will not confirm a donation. Every transaction will be checked against actual bank or UPI records by an authorised verifier.</p>
          </div>
        </div>
      </section>
    </>
  );
}
