import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ROUTES, STORE } from "@/data/content";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.thankYou);

export default function ThankYouPage() {
  return (
    <div className="thank-you-page">
      <PageHero
        className="thank-you-hero"
        img={STORE.interiorMural}
        alt="Inside TimeOut Tavern in La Crescent"
        title="Thank You"
      />

      <section className="thank-you-section">
        <div className="wrap">
          <h2 className="display thank-you-title">Thanks for contacting us!</h2>
          <p className="thank-you-lead">We&apos;ll get back to you shortly.</p>
          <div className="thank-you-actions">
            <Link className="btn btn-navy" href={ROUTES.home}>
              Home
            </Link>
            <Link className="btn btn-outline" href={ROUTES.menu}>
              Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
