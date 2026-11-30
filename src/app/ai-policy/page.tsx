import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ROUTES, STORE } from "@/data/content";

export const metadata: Metadata = {
  title: "AI Policy",
  description:
    "How Schmitty’s TimeOut Tavern uses (and doesn’t use) artificial intelligence on our website and in our operations.",
};

export default function AiPolicyPage() {
  return (
    <div className="util-page">
      <PageHero
        img={STORE.interiorMural}
        alt="TimeOut Tavern interior"
        eyebrow="Transparency"
        title="AI Policy"
        lead="Where technology helps, and where a real person always stays in charge."
      />

      <section className="prose-page section">
        <div className="wrap">
          <div className="prose">
            <p className="prose-updated">Last updated: November 2026</p>
            <p>
              We believe in being straight with our guests, and that includes how we use technology.
              This page explains where artificial intelligence does and does not play a part at
              Schmitty&apos;s TimeOut Tavern.
            </p>

            <h2>A real person answers</h2>
            <p>
              When you call us or send a message, a real member of our team follows up — not a bot
              and not an automated agent designed to keep you waiting. Questions about the menu,
              events, catering, or a night out deserve a human who knows the tavern.
            </p>

            <h2>How we may use AI tools</h2>
            <p>
              Behind the scenes, we may use ordinary software and AI-assisted tools to help with
              things like drafting website content, organizing information, or improving how we
              present menus and specials online. These tools support our team; they never replace the
              judgment of the people running the restaurant.
            </p>

            <h2>Accuracy of our website content</h2>
            <ul>
              <li>
                Our menus, hours, specials, event details, and contact information are reviewed by
                our team for accuracy.
              </li>
              <li>
                Where AI tools assist in drafting content, a person checks it before it goes live so
                it reflects how we actually operate.
              </li>
              <li>
                If you ever spot something on this site that seems off, please{" "}
                <Link href={ROUTES.contact}>let us know</Link> and we will correct it.
              </li>
            </ul>

            <h2>Your information</h2>
            <p>
              We do not feed your personal contact details into AI tools for marketing or resale.
              For the full picture of how we handle your data, see our{" "}
              <Link href={ROUTES.privacy}>Privacy Policy</Link>.
            </p>

            <h2>Questions</h2>
            <p>
              Want to know more about how we work? Email{" "}
              <a href="mailto:hailey@schmittystimeout.com">hailey@schmittystimeout.com</a> or call{" "}
              <a href="tel:5078954239">(507) 895-4239</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
