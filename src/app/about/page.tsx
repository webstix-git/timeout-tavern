import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ADDRESS, AMENITIES, MAPS_URL, ORDER_URL, ROUTES, STORE } from "@/data/content";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.about);

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        img={STORE.exteriorAngle}
        alt="TimeOut Tavern building exterior"
        eyebrow="Local bar & grill · La Crescent, MN"
        title="About Us"
        lead="A local bar and grill fit for everyone. Sports on every TV, a full menu with a wide array of options, and a welcoming spot for big groups and date night."
      />

      <section className="section about-intro">
        <div className="wrap about-intro-grid">
          <div>
            <div className="eyebrow">Who we are</div>
            <h2 className="display about-section-title">
              Welcoming, fun &amp; entertaining for everyone
            </h2>
            <p className="about-lead">
              Grab a seat at the bar or a table in the dining room for signature cocktails or a craft
              tap beer. We offer casual dining with sports every day, outdoor seating on our patio and
              rooftop patio, and a volleyball court outside. Fit for parties big or small, dine-in or
              takeout, with catering and large group ordering when you need it.
            </p>
            <p className="about-lead">
              We strive to be welcoming, fun, and entertaining for everyone who walks through the
              door.
            </p>
            <div className="about-actions">
              <Link className="btn btn-navy" href={ROUTES.about}>
                Our Story
              </Link>
              <Link className="btn btn-outline" href={ROUTES.menu}>
                View menu
              </Link>
              <a className="btn btn-green" href={ORDER_URL} target="_blank" rel="noreferrer">
                Order online
              </a>
            </div>
          </div>
          <div className="about-intro-side">
            <div className="about-intro-media">
              <img
                src={STORE.interiorMural}
                alt="TimeOut Tavern dining room with logo mural"
                loading="lazy"
              />
            </div>
            <div className="about-facts about-facts-compact">
              <div className="about-fact-item">
                <span className="about-fact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3.5 2" />
                  </svg>
                </span>
                <span className="about-fact-copy">
                  <span className="about-fact-label">Hours</span>
                  <span className="about-fact-value">Open every day at 11 AM</span>
                </span>
              </div>

              <a className="about-fact-item" href={MAPS_URL} target="_blank" rel="noreferrer">
                <span className="about-fact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-7-5.4-7-11a7 7 0 1 1 14 0c0 5.6-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <span className="about-fact-copy">
                  <span className="about-fact-label">Location</span>
                  <span className="about-fact-value">
                    {ADDRESS.street}
                    <br />
                    {ADDRESS.cityLine}
                  </span>
                </span>
              </a>

              <a className="about-fact-item" href="tel:5078954239">
                <span className="about-fact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.9v2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 1h2a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.1 9.9a16 16 0 0 0 6 6l2.2-2.2a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9z" />
                  </svg>
                </span>
                <span className="about-fact-copy">
                  <span className="about-fact-label">Call</span>
                  <span className="about-fact-value">507-895-4239</span>
                </span>
              </a>

              <a className="about-fact-item" href="mailto:hailey@schmittystimeout.com">
                <span className="about-fact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </span>
                <span className="about-fact-copy">
                  <span className="about-fact-label">Email</span>
                  <span className="about-fact-value">hailey@schmittystimeout.com</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-amenities">
        <div className="wrap">
          <div className="eyebrow">What you&apos;ll find here</div>
          <h2 className="display about-section-title">Built for game day and get-togethers</h2>
          <div className="about-amenity-grid">
            {AMENITIES.map((item) => (
              <article key={item.title} className="about-amenity">
                <img src={item.img} alt={item.title} loading="lazy" decoding="async" />
                <div className="about-amenity-body">
                  <h3 className="display about-amenity-title">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta-band">
        <img
          className="about-cta-band-media"
          src="/assets/web/patio-wide.jpg"
          alt="TimeOut Tavern patio"
          loading="lazy"
          decoding="async"
        />
        <div className="about-cta-band-shade" />
        <div className="wrap about-cta-inner">
          <div>
            <div className="eyebrow about-cta-eyebrow">Come see us</div>
            <h2 className="display about-cta-title">Pull up a stool or grab a table</h2>
            <p>Open every day at 11 AM · {ADDRESS.line}</p>
          </div>
          <a className="btn btn-green" href={MAPS_URL} target="_blank" rel="noreferrer">
            Get directions
          </a>
        </div>
      </section>
    </>
  );
}
