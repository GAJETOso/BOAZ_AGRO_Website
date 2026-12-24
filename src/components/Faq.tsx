import Reveal from "./Reveal";
import { faqs } from "../data/faqs";

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq">
      <div className="faq-inner">
        <Reveal>
          <div className="section-label">
            <span>FAQ</span>
          </div>
          <h2 className="section-title">
            Frequently Asked <em>Questions</em>
          </h2>
        </Reveal>
        <Reveal className="faq-list">
          {faqs.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
