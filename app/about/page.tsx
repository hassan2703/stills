import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Hassan Badawy — photographer based in Cairo.",
};

export default function AboutPage() {
  return (
    <section className="about">
      <blockquote className="statement">
        I make pictures that hold still long enough to be felt.
      </blockquote>
      <div className="about-body">
        <p>
          Based in Cairo. Available for editorial, portrait, and commercial work
          — wherever there is good light.
        </p>
        <p>
          My work is a quiet study of light, form, and stillness: still imagery
          stripped to what matters, where shadow, contrast, and negative space do
          the speaking.
        </p>
      </div>
    </section>
  );
}
