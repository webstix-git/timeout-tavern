import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { DINING_PATHS, DINING_USES, ORDER_URL, ROUTES, STORE } from "@/data/content";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.dining);

export default function DiningPage() {
  return (
    <div className="ev-page">
      <PageHero
        img={STORE.diningRoom}
        alt="Dining room tables ready for a private gathering"
        eyebrow="The back dining room"
        title="Private Dining Rooms"
        lead="Reserve our back dining room for your group. Fit for any size party, big or small."
        actions={
          <Link className="btn btn-green" href="/contact?inq=Private%20Event">
            Request the room
          </Link>
        }
      />

      <section className="ev-section ev-section-cream">
        <div className="wrap">
          <div className="ev-head">
            <div className="eyebrow">Perfect for</div>
            <h2 className="display ev-title">Celebrate the way you want</h2>
            <p className="ev-lead">
              Bring the family, the team or the whole party. We will help set the table.
            </p>
          </div>
          <div className="ev-grid ev-grid-4">
            {DINING_USES.map((item) => (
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
            <div className="eyebrow">Your own space</div>
            <h2 className="display ev-title ev-title-single">A room for your crowd</h2>
            <p className="ev-lead">
              Pair the back dining room with the full menu, plan a large pickup order, or host a
              private backroom party.
            </p>
          </div>
          <div className="ev-grid ev-grid-3">
            {DINING_PATHS.map((item) => (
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
              <h2 className="display ev-cta-title">Book the back room</h2>
              <p>
                Share your date and headcount. We will follow up to reserve the room and help with the
                menu.
              </p>
            </div>
            <div className="ev-cta-actions">
              <Link className="btn btn-green" href="/contact?inq=Private%20Event">
                Send a request
              </Link>
              <Link className="btn btn-ghost" href={ROUTES.backroomParty}>
                Private backroom party
              </Link>
              <Link className="btn btn-ghost" href={ROUTES.menu}>
                View menu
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
