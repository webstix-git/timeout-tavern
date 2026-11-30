import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ROUTES, STORE } from "@/data/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Schmitty’s TimeOut Tavern collects, uses, and protects the information you share when you visit or contact us.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="util-page">
      <PageHero
        img={STORE.exterior}
        alt="TimeOut Tavern storefront in La Crescent"
        eyebrow="Your privacy"
        title="Privacy Policy"
        lead="What we collect, why, and how we handle it."
      />

      <section className="prose-page section">
        <div className="wrap">
          <div className="prose">
            <p className="prose-updated">Last updated: November 2026</p>
            <p>
              This policy explains how Schmitty&apos;s TimeOut Tavern (&quot;we,&quot; &quot;our,&quot; or
              &quot;us&quot;) handles the information you provide when you visit our website, call us,
              email us, or send a message through our contact form. We keep this straightforward
              because our business is straightforward: we serve food and drinks in La Crescent, and
              we only collect what we need to do that well.
            </p>

            <h2>Information we collect</h2>
            <p>
              When you contact us by phone, email, or our online form, you may share details such as
              your name, phone number, email address, preferred service (events, catering, general),
              event or pickup dates, headcount, and a message. We collect this so we can respond,
              plan your visit or order, and follow up if needed.
            </p>
            <p>
              Like most websites, basic technical information (such as your browser type and general
              usage) may be logged by our hosting provider for security and performance. We do not
              sell this information.
            </p>

            <h2>How we use your information</h2>
            <ul>
              <li>To respond to your call, email, or contact form message.</li>
              <li>To plan private events, catering, or large group orders.</li>
              <li>To follow up about a reservation, inquiry, or question you have asked.</li>
              <li>To keep our website and operations secure.</li>
            </ul>

            <h2>How we share information</h2>
            <p>
              We do not sell or rent your personal information. We only share it when it is necessary
              to provide the service you requested (for example, online ordering through our ordering
              partner) or when required by law.
            </p>

            <h2>Online ordering</h2>
            <p>
              Online orders are processed through Toast. Payment and order details handled on that
              platform are subject to Toast&apos;s own privacy practices in addition to this policy.
            </p>

            <h2>Data retention</h2>
            <p>
              We keep contact and inquiry records only as long as needed for our business and legal
              purposes, then dispose of them responsibly.
            </p>

            <h2>Your choices</h2>
            <p>
              You can ask us what information we have about you, request that we correct it, or ask
              us to delete it where we are able to. To make a request,{" "}
              <Link href={ROUTES.contact}>contact us</Link>.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about this policy? Email{" "}
              <a href="mailto:hailey@schmittystimeout.com">hailey@schmittystimeout.com</a> or call{" "}
              <a href="tel:5078954239">(507) 895-4239</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
