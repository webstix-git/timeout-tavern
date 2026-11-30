import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import PageHero from "@/components/PageHero";
import {
  FACEBOOK_URL,
  HAPPY_HOUR,
  MAPS_URL,
  ORDER_URL,
  ROUTES,
  SPECIALS,
  STORE,
} from "@/data/content";
import {
  EXPERIENCE_ITEMS,
  GATHER_ITEMS,
  OFFER_ITEMS,
  SERVICE_INDEX_FAQS,
  SERVICE_INDEX_META,
  VISIT_FACTS,
} from "@/data/serviceIndex";

export const metadata: Metadata = {
  title: "Service Index",
  description:
    "Menus, drinks, happy hour, private events, catering, sports, and how to visit Schmitty’s TimeOut Tavern in La Crescent, MN. Open every day at 11 AM.",
  robots: { index: true, follow: true },
};

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BarOrPub",
        "@id": "https://www.schmittystimeout.com/#tavern",
        name: SERVICE_INDEX_META.businessName,
        alternateName: [...SERVICE_INDEX_META.alsoKnownAs],
        description:
          "Local bar & grill in La Crescent, MN with sports on every TV, award-winning wings, signature cocktails, private dining, and catering pickup. Open every day at 11 AM. Est. 2014.",
        url: "https://www.schmittystimeout.com/",
        telephone: "+1-507-895-4239",
        email: SERVICE_INDEX_META.email,
        foundingDate: SERVICE_INDEX_META.established,
        address: {
          "@type": "PostalAddress",
          streetAddress: "444 N Chestnut St.",
          addressLocality: SERVICE_INDEX_META.city,
          addressRegion: SERVICE_INDEX_META.region,
          postalCode: SERVICE_INDEX_META.postalCode,
          addressCountry: SERVICE_INDEX_META.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 43.83421498,
          longitude: -91.30192886,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "11:00",
        },
        menu: "https://www.schmittystimeout.com/menu",
        sameAs: [FACEBOOK_URL, "https://www.instagram.com/schmitty_timeout"],
        potentialAction: {
          "@type": "OrderAction",
          target: ORDER_URL,
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://www.schmittystimeout.com/service-index",
        url: "https://www.schmittystimeout.com/service-index",
        name: "Service Index | TimeOut Tavern",
        about: { "@id": "https://www.schmittystimeout.com/#tavern" },
      },
      {
        "@type": "FAQPage",
        mainEntity: SERVICE_INDEX_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

function plainDashes(text: string) {
  return text.replace(/[–—]/g, "-");
}

function RowArrow() {
  return (
    <svg className="air-row-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ListRow({
  label,
  value,
  href,
  external,
}: {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const body = (
    <>
      <span className="air-visit-label">{label}</span>
      <span className="air-visit-value">{value}</span>
      {href ? <RowArrow /> : null}
    </>
  );

  if (!href) {
    return <div className="air-visit-item">{body}</div>;
  }

  const isInternal = href.startsWith("/") && !external;
  if (isInternal) {
    return (
      <Link className="air-visit-item air-visit-item--link" href={href}>
        {body}
      </Link>
    );
  }

  return (
    <a
      className="air-visit-item air-visit-item--link"
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {body}
    </a>
  );
}

function SectionBlock({
  title,
  note,
  children,
}: {
  title: string;
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="air-simple-block">
      <div className="air-simple-head">
        <h2 className="air-simple-title">{title}</h2>
        {note ? <div className="air-simple-note">{note}</div> : null}
      </div>
      <div className="air-visit-grid">{children}</div>
    </div>
  );
}

export default function ServiceIndexPage() {
  const faqs = SERVICE_INDEX_FAQS.map((item) => ({
    ...item,
    q: plainDashes(item.q),
    a: plainDashes(item.a),
    parts: item.parts?.map((part) =>
      part.type === "text" ? { ...part, value: plainDashes(part.value) } : part,
    ),
  }));

  return (
    <div className="util-page air-page air-page--simple">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }}
      />

      <PageHero
        img={STORE.exterior}
        alt="Schmitty’s TimeOut Tavern in La Crescent, MN"
        eyebrow="Service Index"
        title="What we offer"
        lead="A simple guide to menus, specials, gatherings, and visiting TimeOut Tavern."
      />

      <section className="air-simple section">
        <div className="wrap air-simple-wrap">
          <SectionBlock title="The essentials">
            {VISIT_FACTS.map((fact) => (
              <ListRow
                key={fact.label}
                label={fact.label}
                value={fact.value}
                href={fact.label === "Location" ? MAPS_URL : fact.href}
                external={fact.label === "Location" || fact.external}
              />
            ))}
          </SectionBlock>

          <SectionBlock title="Food, drinks & gifts">
            {OFFER_ITEMS.map((item) => (
              <ListRow
                key={item.title}
                label={item.title}
                value={item.text}
                href={item.href}
              />
            ))}
          </SectionBlock>

          <SectionBlock
            title="Happy hour & daily deals"
            note={
              <>
                {plainDashes(HAPPY_HOUR.when)}. {plainDashes(HAPPY_HOUR.text)}{" "}
                <Link href={ROUTES.specials}>Full specials calendar</Link>
              </>
            }
          >
            {SPECIALS.map((day) => (
              <ListRow
                key={day.day}
                label={day.day}
                value={`${day.title}: ${day.items
                  .slice(0, 3)
                  .map((item) => plainDashes(item.t))
                  .join(" · ")}`}
                href={ROUTES.specials}
              />
            ))}
          </SectionBlock>

          <SectionBlock title="Gather & celebrate">
            {GATHER_ITEMS.map((item) => (
              <ListRow
                key={item.title}
                label={item.title}
                value={item.text}
                href={item.href}
              />
            ))}
          </SectionBlock>

          <SectionBlock title="The TimeOut experience">
            {EXPERIENCE_ITEMS.map((item) => (
              <ListRow key={item.title} label={item.title} value={item.text} />
            ))}
            <ListRow
              label="About us"
              value="Who we are and why locals keep coming back."
              href={ROUTES.aboutus}
            />
            <ListRow
              label="Our story"
              value="The story behind Schmitty's TimeOut Tavern."
              href={ROUTES.about}
            />
          </SectionBlock>
        </div>
      </section>

      <FaqSection
        items={faqs}
        title="Common questions"
        id="service-index-faqs"
        align="stack"
        alwaysOpen
        titleOnly
      />

      <section className="air-simple-cta">
        <div className="wrap">
          <div className="air-simple-cta-box">
            <div className="air-simple-cta-copy">
              <h2 className="air-simple-title">Ready to visit?</h2>
              <p>
                Open every day at 11 AM. Questions about menus, events, or catering? We&apos;re happy
                to help.
              </p>
            </div>
            <div className="air-simple-cta-actions">
              <Link className="btn btn-green" href={ROUTES.contact}>
                Contact us
              </Link>
              <a className="btn btn-ghost" href={`tel:${SERVICE_INDEX_META.phoneTel}`}>
                Call {SERVICE_INDEX_META.phoneDisplay}
              </a>
              <a className="btn btn-ghost" href={ORDER_URL} target="_blank" rel="noreferrer">
                Order Online
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
