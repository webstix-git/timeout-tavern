import Link from "next/link";
import PageHero from "@/components/PageHero";
import { EVENT_TYPES, EVENTS_PATHS, ORDER_URL } from "@/data/content";

export default function EventsPage() {
  return (
    <div className="ev-page">
      <PageHero
        img="/assets/web/store/dining-room.jpg"
        alt="Back dining room ready for private parties and gatherings"
        eyebrow="Private events"
        title="Parties & gatherings"
        lead="Book the back dining room for birthdays, showers, team parties and corporate gatherings. Fit for any size party, big or small."
        actions={
          <Link className="btn btn-green" href="/contact?inq=Private%20Event">
            Inquire about an event
          </Link>
        }
      />

      <section className="ev-section ev-section-cream">
        <div className="wrap">
          <div className="ev-head">
            <div className="eyebrow">What we host</div>
            <h2 className="display ev-title">Built for groups</h2>
            <p className="ev-lead">
              From birthday parties to game-day crowds, we make room for every kind of gathering.
            </p>
          </div>
          <div className="ev-grid ev-grid-4">
            {EVENT_TYPES.map((item) => (
              <article key={item.title} className="ev-card ev-card-compact">
                <div className="ev-card-media">
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    style={item.imgPosition ? { objectPosition: item.imgPosition } : undefined}
                  />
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
            <div className="eyebrow">Ways to gather</div>
            <h2 className="display ev-title ev-title-single">Dine in, host, or take it to go</h2>
            <p className="ev-lead">
              Pick the setup that fits your group. We will help with the room, the menu, or a large
              pickup order.
            </p>
          </div>
          <div className="ev-grid ev-grid-3">
            {EVENTS_PATHS.map((item) => (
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
              <h2 className="display ev-cta-title">Ready to plan?</h2>
              <p>
                Tell us the date, headcount and what you need. We will follow up to lock in the back
                dining room and menu.
              </p>
            </div>
            <div className="ev-cta-actions">
              <Link className="btn btn-green" href="/contact?inq=Private%20Event">
                Contact us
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
