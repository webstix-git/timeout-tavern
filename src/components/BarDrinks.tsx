import Link from "next/link";
import { BAR_DRINKS } from "@/data/content";

export default function BarDrinks() {
  return (
    <section className="bar-drinks">
      <div className="wrap">
        <div className="bar-drinks-top">
          <div className="bar-drinks-intro">
            <div className="bar-drinks-eyebrow">Drinks &amp; the bar</div>
            <h2 className="display bar-drinks-title">Pour something good</h2>
            <p className="bar-drinks-lead">
              Craft taps, signature cocktails, quality bourbon and a weekend Bloody Mary bar.
              There&apos;s a pour for every seat in the house.
            </p>
          </div>
        </div>

        <div className="bar-drinks-grid">
          {BAR_DRINKS.map((drink) => (
            <article key={drink.title} className="bar-drinks-tile">
              <img src={drink.img} alt={drink.alt} loading="lazy" />
              <div className="bar-drinks-shade" />
              <div className="bar-drinks-copy">
                <div className="bar-drinks-tile-eyebrow">{drink.eyebrow}</div>
                <h3 className="display bar-drinks-tile-title">{drink.title}</h3>
                <p>{drink.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="bar-drinks-actions">
          <Link className="btn btn-green bar-drinks-cta" href="/drinks">
            Explore drinks
            <svg className="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 12h12M13 6l6 6-6 6"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
