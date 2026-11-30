import Link from "next/link";
import PageHero from "@/components/PageHero";
import { CORPORATE_PATHS, CORPORATE_TYPES, ORDER_URL } from "@/data/content";

export default function CorporatePage() {
  return (
    <div className="ev-page">
      <PageHero
        img="/assets/web/chef-salad.jpg"
        alt="Corporate lunch and gatherings"
        eyebrow="Team lunches · client dinners · after-work"
        title="Corporate Events"
        lead="Bring the office to TimeOut. We host team gatherings in the back dining room and handle large group orders for the workplace."
        actions={
          <Link className="btn btn-green" href="/contact?inq=Corporate%20Event">
            Plan a corporate event
          </Link>
        }
      />

      <section className="ev-section ev-section-cream">
        <div className="wrap">
          <div className="ev-head">
            <div className="eyebrow">How we can host you</div>
            <h2 className="display ev-title ev-title-single">Work hard, take a TimeOut</h2>
            <p className="ev-lead">
              From midday team lunches to after-work drinks, we make it easy to gather the office.
            </p>
          </div>
          <div className="ev-grid ev-grid-4">
            {CORPORATE_TYPES.map((item) => (
              <article key={item.title} className="ev-card ev-card-compact">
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

      <section className="ev-section ev-section-white">
        <div className="wrap">
          <div className="ev-head">
            <div className="eyebrow">Dine in or pick up</div>
            <h2 className="display ev-title ev-title-single">A setup for every office plan</h2>
            <p className="ev-lead">
              Use the back dining room for client dinners and team parties, or place a large group
              order for the office.
            </p>
          </div>
          <div className="ev-grid ev-grid-3">
            {CORPORATE_PATHS.map((item) => (
              <article key={item.title} className="ev-card">
                <div className="ev-card-media">
                  <img src={item.img} alt={item.title} loading="lazy" />
                </div>
                <div className="ev-card-body">
                  <h3 className="display ev-card-title">{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="ev-card-actions">
                    <Link className="btn btn-navy" href={item.href}>
                      {item.cta}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-section ev-section-cream">
        <div className="wrap">
          <div className="ev-cta ev-cta-navy">
            <div>
              <h2 className="display ev-cta-title">Tell us about your group</h2>
              <p>
                Share your date, headcount and whether you would like to dine in or pick up. We will
                follow up to plan it.
              </p>
            </div>
            <div className="ev-cta-actions">
              <Link className="btn btn-green" href="/contact?inq=Corporate%20Event">
                Send an inquiry
              </Link>
              <a className="btn btn-ghost" href={ORDER_URL} target="_blank" rel="noreferrer">
                Order online
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
