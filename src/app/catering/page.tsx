import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PhoneIcon from "@/components/PhoneIcon";
import { CATERING_ITEMS, CATERING_STEPS, ROUTES } from "@/data/content";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.catering);

export default function CateringPage() {
  return (
    <div className="ev-page">
      <PageHero
        img="/assets/web/broasted-tray.jpg"
        alt="Large group catering order"
        eyebrow="Large group orders"
        title="Large Group Take Out"
        lead="Feeding the office, the team or the whole family? We handle large group take out orders ready for pickup."
        actions={
          <Link className="btn btn-green" href="/contact?inq=Catering">
            Start a take out inquiry
          </Link>
        }
      />

      <section className="ev-section ev-section-cream">
        <div className="wrap">
          <div className="ev-head">
            <div className="eyebrow">Crowd favorites</div>
            <h2 className="display ev-title">What we send out</h2>
            <p className="ev-lead">
              Broasted chicken, pizzas, and boneless or traditional wings in large group orders,
              packed up and ready for pickup.
            </p>
          </div>
          <div className="ev-grid ev-grid-3">
            {CATERING_ITEMS.map((item) => (
              <article key={item.title} className="ev-card">
                <div className="ev-card-media">
                  <img src={item.img} alt={item.title} loading="lazy" />
                </div>
                <div className="ev-card-body">
                  <h3 className="display ev-card-title">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-section ev-section-navy">
        <div className="wrap">
          <div className="ev-head">
            <div className="eyebrow ev-eyebrow-lime">How it works</div>
            <h2 className="display ev-title">Three easy steps</h2>
          </div>
          <div className="ev-steps">
            {CATERING_STEPS.map((step) => (
              <div key={step.n}>
                <div className="display ev-step-n">{step.n}</div>
                <div className="ev-step-t">{step.t}</div>
                <p className="ev-step-d">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-section ev-section-white">
        <div className="wrap ev-split">
          <div className="ev-media">
            <img src="/assets/wings-feature.jpg" alt="Signature wings for group orders" loading="lazy" />
          </div>
          <div className="ev-split-copy">
            <div className="eyebrow">Need a full spread?</div>
            <h2 className="display ev-title">Mix favorites for your group</h2>
            <p className="ev-lead">
              Build a large order from the full menu, or ask us to put together a mix of wings,
              rolls, flatbreads and sides that fits your headcount.
            </p>
            <div className="ev-actions">
              <Link className="btn btn-navy" href={ROUTES.menu}>
                Browse the menu
              </Link>
              <Link className="btn btn-outline" href="/contact?inq=Catering">
                Ask about catering
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="ev-cta-band">
        <img
          className="ev-cta-band-media"
          src="/assets/hero-flatbread.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
        <div className="ev-cta-band-shade" />
        <div className="wrap ev-cta-band-inner">
          <div>
            <h2 className="display ev-cta-band-title">Start a large group take out order</h2>
            <p>
              Tell us your date, headcount and what you are craving. We will follow up to plan the
              pickup.
            </p>
            <div className="ev-cta-actions">
              <Link className="btn btn-green" href="/contact?inq=Catering">
                Send an inquiry
              </Link>
              <a className="btn btn-ghost" href="tel:5078954239">
                <PhoneIcon className="btn-icon" />
                507-895-4239
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
