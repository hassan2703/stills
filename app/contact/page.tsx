import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Hassan Badawy for commissions, prints, or collaborations.",
};

export default function ContactPage() {
  return (
    <section className="contact">
      <h1>Contact</h1>
      <p className="contact-lead">For commissions, prints, or collaborations.</p>

      <ul className="contact-list">
        <li>
          <span className="label">Email</span>
          <a href="mailto:hassanayman98@hotmail.com">hassanayman98@hotmail.com</a>
        </li>
        <li>
          <span className="label">Instagram</span>
          <a
            href="https://instagram.com/hassanbadawy__"
            target="_blank"
            rel="noopener noreferrer"
          >
            @hassanbadawy__
          </a>
        </li>
        <li>
          <span className="label">Studio</span>
          <span>Cairo, EG</span>
        </li>
      </ul>

      <InquiryForm />
    </section>
  );
}
