import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { CtaBand, InnerPage, PageIntro } from "@/components/InnerPage";
import { faqs, moreFaqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about our services, the free homepage preview, pricing, ownership and how we work.",
  alternates: { canonical: "/faq" },
};

const all = [...faqs, ...moreFaqs];

// FAQPage structured data so Google can show these answers in search results.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: all.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <InnerPage current="/faq" skyStop={7}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageIntro
        label="Good questions"
        title={
          <>
            Before you <em>write.</em>
          </>
        }
        lead="Straight answers about what we do, how the free preview works and what it is like to work with us."
      />
      <section className="stop">
        <div className="faq-wide">
          <Faq items={all} />
        </div>
      </section>
      <CtaBand />
    </InnerPage>
  );
}
