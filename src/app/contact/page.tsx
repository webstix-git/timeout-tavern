import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import PhoneIcon from "@/components/PhoneIcon";
import { ADDRESS, MAPS_EMBED_URL, MAPS_URL, ORDER_URL, ROUTES, STORE } from "@/data/content";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.contact);

export default function ContactPage() {
  return (
    <div className="contact-page">
      <PageHero
        img={STORE.exterior}
        alt="TimeOut Tavern storefront in La Crescent"
        eyebrow="Visit · call · send a note"
        title="Contact Us"
        lead="Stop by, give us a call, or send a note. Open every day at 11 AM in La Crescent."
        actions={
          <>
            <a className="btn btn-green" href="tel:5078954239">
              <PhoneIcon className="btn-icon" />
              507-895-4239
            </a>
            <a className="btn btn-ghost" href={ORDER_URL} target="_blank" rel="noreferrer">
              Order online
            </a>
            <Link className="btn btn-ghost" href={ROUTES.menu}>
              View menu
            </Link>
          </>
        }
      />

      <section className="contact-section">
        <div className="wrap contact-layout">
          <Suspense fallback={<div className="contact-form-card contact-form-loading">Loading form…</div>}>
            <ContactForm />
          </Suspense>

          <aside className="contact-info">
            <div className="contact-info-card">
              <div className="eyebrow contact-info-eyebrow">Visit us</div>
              <h2 className="display contact-info-title">We&apos;re easy to find</h2>
              <p className="contact-info-lead">
                Dine-in, carry-out, online ordering and catering, every day of the week.
              </p>

              <div className="contact-info-list">
                <a className="contact-info-item" href={MAPS_URL} target="_blank" rel="noreferrer">
                  <span className="contact-info-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 21s-7-5.4-7-11a7 7 0 1 1 14 0c0 5.6-7 11-7 11z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </span>
                  <span className="contact-info-copy">
                    <span className="contact-info-label">Address</span>
                    <span className="contact-info-value">
                      {ADDRESS.street}
                      <br />
                      {ADDRESS.cityLine}
                    </span>
                  </span>
                </a>

                <a className="contact-info-item" href="tel:5078954239">
                  <span className="contact-info-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.9v2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 1h2a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.1 9.9a16 16 0 0 0 6 6l2.2-2.2a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9z" />
                    </svg>
                  </span>
                  <span className="contact-info-copy">
                    <span className="contact-info-label">Phone</span>
                    <span className="contact-info-value">507-895-4239</span>
                  </span>
                </a>

                <div className="contact-info-item">
                  <span className="contact-info-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3.5 2" />
                    </svg>
                  </span>
                  <span className="contact-info-copy">
                    <span className="contact-info-label">Hours</span>
                    <span className="contact-info-value">Mon-Sun, open at 11 AM</span>
                  </span>
                </div>

                <a className="contact-info-item" href="mailto:hailey@schmittystimeout.com">
                  <span className="contact-info-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                  </span>
                  <span className="contact-info-copy">
                    <span className="contact-info-label">Email</span>
                    <span className="contact-info-value">hailey@schmittystimeout.com</span>
                  </span>
                </a>
              </div>

              <div className="contact-info-actions">
                <a className="btn btn-green" href={MAPS_URL} target="_blank" rel="noreferrer">
                  Get directions
                </a>
                <a className="btn btn-ghost" href={ORDER_URL} target="_blank" rel="noreferrer">
                  Order online
                </a>
              </div>
            </div>

            <iframe
              className="contact-map"
              title="Map to TimeOut Tavern"
              src={MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </aside>
        </div>
      </section>
    </div>
  );
}
