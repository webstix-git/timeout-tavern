import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import PageHero from "@/components/PageHero";
import { ROUTES, STORE } from "@/data/content";
import { FAQ_CATEGORIES, FAQ_PAGE_ITEMS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about TimeOut Tavern in La Crescent, MN: hours, location, online ordering, happy hour, private events, catering, and gift cards.",
};

function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_PAGE_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export default function FaqPage() {
  return (
    <div className="util-page faq-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />

      <PageHero
        img={STORE.interiorMural}
        alt="TimeOut Tavern interior"
        eyebrow="FAQs"
        title="Common questions"
        lead="Hours, ordering, parties, catering, and visiting TimeOut Tavern in La Crescent."
        actions={
          <>
            <Link className="btn btn-green" href={ROUTES.contact}>
              Contact us
            </Link>
            <a className="btn btn-ghost" href="tel:5078954239">
              Call (507) 895-4239
            </a>
          </>
        }
      />

      <div className="faq-page-body">
        {FAQ_CATEGORIES.map((category) => (
          <FaqSection
            key={category.id}
            items={category.items}
            title={category.title}
            lead={category.lead}
            id={category.id}
            align="center"
            alwaysOpen
          />
        ))}
      </div>

      <section className="faq-page-cta">
        <div className="wrap faq-page-cta-inner">
          <div>
            <h2 className="display faq-page-cta-title">Still have a question?</h2>
            <p>
              A real person answers. Call, email, or send a note and we&apos;ll help with menus,
              events, or catering.
            </p>
          </div>
          <div className="faq-page-cta-actions">
            <Link className="btn btn-green" href={ROUTES.contact}>
              Contact us
            </Link>
            <a className="btn btn-ghost" href="tel:5078954239">
              Call (507) 895-4239
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
