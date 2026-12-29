import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SpecialsDayGrid from "@/components/SpecialsDayGrid";
import {
  HAPPY_HOUR,
  ORDER_URL,
  ROUTES,
  SPECIALS_FLATBREADS,
} from "@/data/content";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.specials);

export default function SpecialsPage() {
  return (
    <div className="hh-page">
      <PageHero
        className="hh-page-hero"
        img="/assets/web/margs.jpg"
        alt="Happy hour drinks at TimeOut Tavern"
        eyebrow={HAPPY_HOUR.when}
        title={HAPPY_HOUR.title}
        lead={HAPPY_HOUR.text}
        actions={
          <>
            <a className="btn btn-green" href={ORDER_URL} target="_blank" rel="noreferrer">
              Order online
            </a>
            <Link className="btn btn-ghost" href={ROUTES.menu}>
              View full menu
            </Link>
          </>
        }
      />

      <section className="hh-days">
        <div className="wrap">
          <div className="hh-days-head">
            <div className="eyebrow">Every day of the week</div>
            <h2 className="display hh-days-title">Daily food &amp; drink specials</h2>
          </div>
          <SpecialsDayGrid />
        </div>
      </section>

      <section className="hh-flatbreads">
        <div className="wrap">
          <div className="hh-flatbreads-head">
            <div className="eyebrow">{SPECIALS_FLATBREADS.eyebrow}</div>
            <h2 className="display hh-flatbreads-title">{SPECIALS_FLATBREADS.title}</h2>
            <p className="hh-flatbreads-lead">
              They come in{" "}
              <span className="hh-flatbreads-highlight">six different topping combinations</span>
              . Perfect for{" "}
              <span className="hh-flatbreads-highlight">sharing or a meal for yourself</span>.
            </p>
          </div>

          <div className="hh-flatbreads-grid">
            {SPECIALS_FLATBREADS.items.map((item) => (
              <article key={item.name} className="hh-flatbread">
                <div className="hh-flatbread-media">
                  <img src={item.img} alt={item.name} loading="lazy" />
                </div>
                <div className="hh-flatbread-body">
                  <h3 className="display hh-flatbread-name">{item.name}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="hh-flatbreads-cta">
            <Link className="btn btn-green" href={`${ROUTES.menu}?cat=flat`}>
              See all flatbreads
            </Link>
            <Link className="btn btn-navy" href={ROUTES.menu}>
              Lunch/Dinner Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
