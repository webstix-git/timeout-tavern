import type { Metadata } from "next";
import Link from "next/link";
import BarDrinks from "@/components/BarDrinks";
import EventsCatering from "@/components/EventsCatering";
import FaqSection from "@/components/FaqSection";
import GoogleReviews from "@/components/GoogleReviews";
import PhoneIcon from "@/components/PhoneIcon";
import SignatureDishes from "@/components/SignatureDishes";
import TavernExperience from "@/components/TavernExperience";
import WelcomeMedia from "@/components/WelcomeMedia";
import WeeklySpecials from "@/components/WeeklySpecials";
import {
  GALLERY,
  HERO,
  MAPS_URL,
  ORDER_URL,
  ROUTES,
  WHY_TAVERN,
} from "@/data/content";
import { HOME_FAQS } from "@/data/faqs";
import { GOOGLE_REVIEWS } from "@/data/reviews";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...PAGE_SEO.home,
  absoluteTitle: true,
});

const GALLERY_ALTS = [
  "Guests enjoying food and drinks at TimeOut Tavern",
  "Game-day crowd inside TimeOut Tavern",
  "Patio gathering at TimeOut Tavern",
  "Friends at the bar at TimeOut Tavern",
  "Sports night atmosphere at TimeOut Tavern",
  "Weekend crowd at TimeOut Tavern",
];

function HeroGoogleMark() {
  return (
    <svg className="hero-google-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function RatingStars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`rating-stars ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="rating-star">
            <span className="rating-star-base">★</span>
            <span className="rating-star-fill" style={{ width: `${fill * 100}%` }}>
              ★
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function HomePage() {
  const rating = GOOGLE_REVIEWS.rating;

  return (
    <>
      <section className="hero">
        <img
          src={HERO.burger}
          alt="Char-grilled burger at TimeOut Tavern in La Crescent"
          fetchPriority="high"
          decoding="async"
        />
        <div className="shade" />
        <div className="wrap content">
          <div className="badge">Local bar &amp; grill · Est. 2014</div>
          <h1 className="display">
            Come for the food.
            <br />
            Stay for the atmosphere.
          </h1>
          <p>
            Sports on every TV, award-winning wings, specialty cocktails and a seat for everyone in
            La Crescent, Minnesota.
          </p>
          <div className="actions">
            <a className="btn btn-green" href={ORDER_URL} target="_blank" rel="noreferrer">
              Order Online
            </a>
            <Link className="btn btn-ghost" href={ROUTES.menu}>
              View Menu
            </Link>
            <a className="btn btn-ghost" href="tel:5078954239">
              <PhoneIcon className="btn-icon" />
              507-895-4239
            </a>
          </div>
          <Link
            className="hero-google-badge"
            href={ROUTES.reviews}
            aria-label={`${rating.toFixed(1)} Google rating from ${GOOGLE_REVIEWS.count} reviews`}
          >
            <span className="hero-google-icon" aria-hidden="true">
              <HeroGoogleMark />
            </span>
            <span className="hero-google-copy">
              <span className="hero-google-label">Google Rating</span>
              <span className="hero-google-row">
                <span className="hero-google-score">{rating.toFixed(1)}</span>
                <RatingStars rating={rating} className="hero-google-stars" />
              </span>
            </span>
          </Link>
        </div>
      </section>

      {/* Today's Specials strip kept in CSS (.specials-strip) for later reuse */}

      <WeeklySpecials />

      <SignatureDishes />

      <section className="why-tavern">
        <div className="wrap why-tavern-grid">
          <div className="why-tavern-copy">
            <div className="eyebrow">Why locals keep coming back</div>
            <h2 className="display why-tavern-title">
              <span className="why-tavern-title-line">Come for the food.</span>
              <span className="why-tavern-title-group">
                <span className="why-tavern-title-line">Stay for the</span>{" "}
                <span className="why-tavern-title-line">atmosphere.</span>
              </span>
            </h2>
            <p className="why-tavern-lead">
              Homemade sauces, sports on every TV, and a seat waiting. Open every day since 2014.
            </p>
            <div className="why-tavern-actions">
              <a className="btn btn-navy" href={MAPS_URL} target="_blank" rel="noreferrer">
                Get directions
              </a>
              <a className="btn why-tavern-call" href="tel:5078954239">
                <PhoneIcon className="btn-icon" />
                507-895-4239
              </a>
            </div>
          </div>
          <div className="why-tavern-list">
            {WHY_TAVERN.map((item) => (
              <article key={item.title} className="why-tavern-row">
                <div className="why-tavern-row-copy">
                  <h3 className="display why-tavern-point-title">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <div className="why-tavern-thumb">
                  <img src={item.img} alt={item.alt} loading="lazy" decoding="async" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TavernExperience />

      <BarDrinks />

      <section className="welcome-split">
        <div className="welcome-split-copy">
          <div className="eyebrow">Welcome to the Tavern</div>
          <h2 className="display welcome-split-title">A local bar &amp; grill fit for everyone</h2>
          <p className="welcome-split-lead">
            We have sports playing on all of our TVs, a full menu with a wide array of options. Great
            for big groups and date night. Grab a seat at the bar or a table in the dining room to
            enjoy our signature cocktails or a craft tap beer. We strive to be welcoming, fun, and
            entertaining for everyone.
          </p>
          <div className="welcome-split-actions">
            <Link className="btn btn-navy" href={ROUTES.about}>
              Our Story
            </Link>
            <Link className="btn btn-outline" href={ROUTES.aboutus}>
              About Us
            </Link>
            <Link className="btn btn-outline" href={ROUTES.menu}>
              View Menu
            </Link>
          </div>
        </div>
        <div className="welcome-split-media">
          <WelcomeMedia />
        </div>
      </section>

      <EventsCatering />

      <GoogleReviews />

      <FaqSection
        items={HOME_FAQS}
        eyebrow="Questions"
        title="FAQs"
        lead="Quick answers before you call, order or book a gathering."
        align="center"
        alwaysOpen
      />
      <div className="wrap faq-more-wrap">
        <Link className="faq-more-link" href={ROUTES.faq}>
          See all FAQs
        </Link>
      </div>

      <section id="getschmittfaced" className="section schmittfaced">
        <div className="wrap">
          <h2 className="display schmittfaced-title">#getschmittfaced</h2>
          <div className="schmittfaced-grid">
            {GALLERY.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={GALLERY_ALTS[index] ?? "TimeOut Tavern atmosphere"}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
          <div className="schmittfaced-follow">
            <a
              href="https://www.instagram.com/schmitty_timeout"
              target="_blank"
              rel="noreferrer"
            >
              Follow @schmitty_timeout →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
