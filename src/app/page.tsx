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
  WHY_TAVERN,
} from "@/data/content";
import { HOME_FAQS } from "@/data/faqs";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <img src={HERO.burger} alt="" />
        <div className="shade" />
        <div className="wrap content">
          <div className="badge">Local bar &amp; grill · Est. 2014</div>
          <h1 className="display">
            Come for the food.
            <br />
            Stay for the atmosphere.
          </h1>
          <p>
            Sports on every TV, award-winning wings, signature cocktails and a seat for everyone in
            La Crescent, Minnesota.
          </p>
          <div className="actions">
            <Link className="btn btn-green" href="/contact">
              Contact Us
            </Link>
            <Link className="btn btn-ghost" href="/menu">
              View the Menu
            </Link>
          </div>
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
              <span className="why-tavern-title-line">Stay for the night.</span>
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
                (507) 895-4239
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
                  <img src={item.img} alt={item.alt} loading="lazy" />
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
            <Link className="btn btn-navy" href="/our-story">
              Our Story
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

      <section id="getschmittfaced" className="section schmittfaced">
        <div className="wrap">
          <h2 className="display schmittfaced-title">#getschmittfaced</h2>
          <div className="schmittfaced-grid">
            {GALLERY.map((src) => (
              <img key={src} src={src} alt="" />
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
