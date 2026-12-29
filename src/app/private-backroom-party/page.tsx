import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { EVENT_TYPES, ORDER_URL, ROUTES } from "@/data/content";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.backroom);

export default function PrivateBackroomPartyPage() {
  return (
    <div className="ev-page">
      <PageHero
        img="/assets/web/store/dining-room.jpg"
        alt="Backroom at TimeOut Tavern set up for a private party"
        eyebrow="Private Backroom Party"
        title="Host your party in our backroom"
        lead="Book our private backroom for birthdays, showers, graduations, team celebrations, and get-togethers of any size."
        actions={
          <Link className="btn btn-green" href="/contact?inq=Private%20Backroom%20Party">
            Book the backroom
          </Link>
        }
      />

      <section className="ev-section ev-section-white">
        <div className="wrap ev-split">
          <div className="ev-split-copy">
            <div className="eyebrow">Your private tavern space</div>
            <h2 className="display ev-title">Room for the whole crew</h2>
            <p className="ev-lead">
              Whether you&apos;re celebrating a milestone birthday, hosting a bridal or baby
              shower, or bringing the team together after a big win, our private backroom gives
              your group its own space while keeping the energy of TimeOut Tavern right next door.
            </p>
            <p className="ev-lead">
              Order straight from our full menu of award-winning wings, char-grilled burgers,
              flatbreads, and cold drinks. Or work with our crew to plan platters for the table.
            </p>
          </div>
          <div className="ev-media">
            <img
              src="/assets/web/store/backroom-crowd.jpg"
              alt="Group gathered in the TimeOut Tavern backroom watching games on TV"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="ev-section ev-section-cream">
        <div className="wrap">
          <div className="ev-head">
            <div className="eyebrow">Built for celebrations</div>
            <h2 className="display ev-title">Your own space, full tavern menu</h2>
            <p className="ev-lead">
              Gather your crew in the back dining room with dedicated space, TVs, and easy access
              to our full food and drink menu.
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

      <section className="ev-cta-band">
        <img
          src="/assets/web/lifestyle/schmittfaced-06.jpg"
          alt=""
          aria-hidden="true"
          className="ev-cta-band-media"
          loading="lazy"
          decoding="async"
        />
        <div className="ev-cta-band-shade" />
        <div className="wrap ev-cta-band-inner">
          <div>
            <div className="eyebrow" style={{ color: "var(--lime)" }}>
              Ready to plan?
            </div>
            <h2 className="display ev-cta-band-title">Reserve your date</h2>
            <p>
              Tell us your date, headcount, and food preferences and we&apos;ll help get the
              backroom set up for your group.
            </p>
            <div className="ev-cta-actions">
              <Link className="btn btn-green" href="/contact?inq=Private%20Backroom%20Party">
                Inquire about the backroom
              </Link>
              <Link className="btn btn-ghost" href={ROUTES.dining}>
                Private dining rooms
              </Link>
              <Link className="btn btn-ghost" href={ROUTES.catering}>
                Large group take out
              </Link>
              <a className="btn btn-ghost" href={ORDER_URL} target="_blank" rel="noreferrer">
                Order group food online
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
