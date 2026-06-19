import RevealFrame from "@/components/RevealFrame";
import { selectedWorks } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-title">Stills</h1>
        <p className="hero-sub">
          Hassan Badawy — a quiet study of light, form, and stillness.
        </p>
      </section>

      <section className="works" aria-label="Selected works">
        <div className="section-head">
          <h2>Selected Works</h2>
          <p>A curated set. Nothing more than what matters.</p>
        </div>

        <div className="grid">
          {selectedWorks.map((work) => (
            <RevealFrame
              key={work.src}
              src={work.src}
              alt={work.alt}
              caption={work.caption}
              className={work.layout}
            />
          ))}
        </div>
      </section>
    </>
  );
}
