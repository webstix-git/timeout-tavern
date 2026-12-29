import type { Metadata } from "next";
import Link from "next/link";
import PhoneIcon from "@/components/PhoneIcon";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";
import SignatureDishes from "@/components/SignatureDishes";
import TavernExperience from "@/components/TavernExperience";
import WeeklySpecials from "@/components/WeeklySpecials";
import {
  DRINKS,
  HERO,
  IMAGES,
  MAPS_EMBED_URL,
  ORDER_URL,
} from "@/data/content";

const QUICK_ACTIONS: {
  label: string;
  href: string;
  note: string;
  external?: boolean;
}[] = [
  { label: "View Menu", href: "/menu", note: "Food & drinks" },
  { label: "Order Online", href: ORDER_URL, note: "Pickup ready", external: true },
  { label: "Today's Specials", href: "/specials", note: "Daily deals" },
  { label: "Plan an Event", href: "/private-backroom-party", note: "Parties & groups" },
];

const LIFESTYLE = {
  volleyballCrew: "/assets/web/lifestyle/getschmittfaced-volleyball.jpg",
  patio: "/assets/web/lifestyle/patio-titos.jpg",
  patioDrink: "/assets/web/lifestyle/patio-drink.jpg",
  beerTokens: "/assets/web/lifestyle/beer-tokens.jpg",
  peachVolleyball: "/assets/web/lifestyle/busch-peach-volleyball.jpg",
  appleVolleyball: "/assets/web/lifestyle/busch-apple-volleyball.jpg",
} as const;

export const metadata: Metadata = pageMetadata(PAGE_SEO.home1);

const DRINK_SHOWCASE = [
  {
    eyebrow: "Cold & ready",
    title: "Craft Beer & Favorites",
    text: "Rotating taps plus cold cans and bottles for the patio and the game.",
    img: LIFESTYLE.beerTokens,
  },
  {
    eyebrow: "Patio pours",
    title: "Cocktails Outside",
    text: "Signature cocktails and refreshing pours when the weather cooperates.",
    img: LIFESTYLE.patioDrink,
  },
  {
    eyebrow: "Summer leagues",
    title: "Volleyball Season",
    text: "Grab a cold one and catch the action on the sand court.",
    img: LIFESTYLE.appleVolleyball,
  },
  {
    eyebrow: DRINKS[0].eyebrow,
    title: DRINKS[0].title,
    text: DRINKS[0].text,
    img: DRINKS[0].img,
  },
];

const EVENT_SERVICES = [
  {
    title: "Private Backroom Party",
    text: "Birthdays, gatherings, showers and team celebrations.",
    href: "/private-backroom-party",
    img: "/assets/web/pizza.jpg",
  },
  {
    title: "Private Dining",
    text: "Reserve the back dining room for groups and special occasions.",
    href: "/dining",
    img: "/assets/web/steak-salad.jpg",
  },
  {
    title: "Catering & Large Orders",
    text: "Bring Time Out favorites to the office, the team or the party.",
    href: "/catering",
    img: "/assets/web/tatonka-flatbread.jpg",
  },
] as const;

const AWARDS = [
  { title: "Wingfest Winners", text: "Tatonka & Parmaracha sauces" },
  { title: "Best of the Best Bar/Grill", text: "Voted by Visit Bluff Country" },
  { title: "12 Years Local", text: "Serving La Crescent since 2014" },
  { title: "Community Support", text: "Local teams, donations & sponsorships" },
] as const;

export default function HomeOnePage() {
  return (
    <div className="home1">
      {/* 01: Hero */}
      <section className="home1-hero">
        <img
          src={HERO.burger}
          alt="Char-grilled burger at TimeOut Tavern"
          fetchPriority="high"
          decoding="async"
        />
        <div className="home1-hero-shade" />
        <div className="wrap home1-hero-content">
          <div className="home1-hero-badge">La Crescent, MN · Open daily at 11 AM</div>
          <h1 className="display home1-hero-title">
            Good food.
            <br />
            Great drinks.
            <br />
            Game on.
          </h1>
          <p className="home1-hero-text">
            Your local spot for award-winning wings, great drinks, game-day action and good times.
            Whether you&apos;re grabbing a bite, catching the game or gathering with friends,
            there&apos;s always a reason to call Time Out Tavern.
          </p>
          <div className="home1-hero-actions">
            <a className="btn btn-green" href={ORDER_URL} target="_blank" rel="noreferrer">
              Order Online
            </a>
            <Link className="btn btn-ghost" href="/menu">
              View Our Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 02 - Quick actions */}
      <section className="home1-actions">
        <div className="wrap home1-actions-grid">
          {QUICK_ACTIONS.map((action) =>
            "external" in action && action.external ? (
              <a
                key={action.label}
                className="home1-action"
                href={action.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="home1-action-label">{action.label}</span>
                <span className="home1-action-note">{action.note}</span>
              </a>
            ) : (
              <Link key={action.label} className="home1-action" href={action.href}>
                <span className="home1-action-label">{action.label}</span>
                <span className="home1-action-note">{action.note}</span>
              </Link>
            )
          )}
        </div>
      </section>

      {/* 03 - Weekly specials */}
      <WeeklySpecials />

      {/* 04 - Signature dishes */}
      <SignatureDishes />

      {/* 05 - Tavern experience */}
      <TavernExperience />

      {/* 06 - Drinks & bar */}
      <section className="home1-drinks">
        <div className="wrap">
          <div className="home1-drinks-head">
            <div className="home1-drinks-eyebrow">The bar</div>
            <h2 className="display home1-drinks-title">Pour something good.</h2>
            <p className="home1-drinks-lead">
              From local craft beers and quality bourbons to refreshing margaritas, signature
              cocktails and our weekend Bloody Mary bar, we&apos;ve got a drink for every occasion.
            </p>
            <Link className="btn btn-green" href="/drinks">
              Explore Drinks
            </Link>
          </div>
          <div className="home1-drinks-grid">
            {DRINK_SHOWCASE.map((drink) => (
              <article key={drink.title} className="home1-drink-card">
                <img src={drink.img} alt={drink.title} />
                <div className="home1-drink-copy">
                  <div className="home1-drink-eyebrow">{drink.eyebrow}</div>
                  <div className="display home1-drink-title">{drink.title}</div>
                  <p>{drink.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bloody Mary + patio duo */}
      <section className="experience-panels home1-panels">
        <div className="wrap experience-panels-grid">
          <article className="experience-panel">
            <img src={IMAGES.bloodyBar} alt="Weekend Bloody Mary bar" />
            <div className="experience-panel-shade" />
            <div className="experience-panel-copy">
              <div className="experience-panel-eyebrow">Saturdays &amp; Sundays · 11 AM–2 PM</div>
              <h2 className="display experience-panel-title">Bloody Mary Bar</h2>
              <p className="experience-panel-text">
                Build it your way with beef sticks, cheese, pickles, olives, asparagus, peppers and
                bacon.
              </p>
              <Link className="btn btn-ghost experience-panel-btn" href="/drinks">
                Cocktails &amp; Spirits
              </Link>
            </div>
          </article>
          <article className="experience-panel">
            <img src={LIFESTYLE.volleyballCrew} alt="Friends at the patio overlooking sand volleyball" />
            <div className="experience-panel-shade" />
            <div className="experience-panel-copy">
              <div className="experience-panel-eyebrow">Patio · rooftop · sand volleyball</div>
              <h2 className="display experience-panel-title">Take it outside</h2>
              <p className="experience-panel-text">
                Volleyball leagues every weeknight in summer. Barstool Bingo during Viking games,
                bingo and a meat raffle in fall and winter.
              </p>
              <Link className="btn btn-ghost experience-panel-btn" href="/private-backroom-party">
                Events &amp; leagues
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 07 - Online ordering */}
      <section className="home1-order">
        <img src={HERO.flatbread} alt="Flatbread at TimeOut Tavern" loading="lazy" decoding="async" />
        <div className="home1-order-shade" />
        <div className="wrap home1-order-content">
          <div className="eyebrow" style={{ color: "var(--lime)" }}>
            Online ordering
          </div>
          <h2 className="display home1-order-title">Craving Time Out?</h2>
          <p>
            Your favorites are just a few clicks away. Order online and enjoy Time Out Tavern
            wherever you are.
          </p>
          <a className="btn btn-green" href={ORDER_URL} target="_blank" rel="noreferrer">
            Order Online
          </a>
        </div>
      </section>

      {/* 08 - Events & catering */}
      <section className="home1-section">
        <div className="wrap">
          <div className="home1-section-head home1-section-head-wide">
            <div className="eyebrow">Groups &amp; gatherings</div>
            <h2 className="display home1-heading">Bring your crew. We&apos;ll handle the good times.</h2>
            <p className="home1-lead">
              Planning a celebration, gathering with friends, hosting a team event or organizing a
              business get-together? Time Out Tavern has space and food options to help make your
              event easy and enjoyable.
            </p>
          </div>
          <div className="home1-events-grid">
            {EVENT_SERVICES.map((service) => (
              <Link key={service.title} href={service.href} className="home1-event-card">
                <img src={service.img} alt={service.title} />
                <div className="home1-event-body">
                  <div className="display home1-event-title">{service.title}</div>
                  <p>{service.text}</p>
                  <span className="home1-event-link">Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="home1-section-cta">
            <Link className="btn btn-navy" href="/private-backroom-party">
              Plan Your Event
            </Link>
          </div>
        </div>
      </section>

      {/* 09 - Awards & community */}
      <section className="home1-awards">
        <div className="wrap">
          <div className="home1-section-head">
            <div className="eyebrow" style={{ color: "var(--lime)" }}>
              Local favorites
            </div>
            <h2 className="display home1-awards-title">Local favorites. Made with pride.</h2>
            <p className="home1-awards-lead">
              For over 12 years, Time Out Tavern has been part of the local community, supporting
              teams, families and businesses while creating a place where everyone is welcome.
            </p>
          </div>
          <div className="home1-awards-grid">
            {AWARDS.map((award) => (
              <div key={award.title} className="home1-award">
                <div className="display home1-award-title">{award.title}</div>
                <p>{award.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 - About */}
      <section className="home1-about">
        <div className="wrap home1-about-grid">
          <div>
            <div className="eyebrow">About Time Out Tavern</div>
            <h2 className="display home1-heading">Your local tavern. Your place to unwind.</h2>
            <p className="home1-lead">
              Time Out Tavern is a local bar and grill where great food, good drinks and a welcoming
              atmosphere come together. Whether you&apos;re stopping in for lunch, catching the game,
              enjoying dinner with friends or celebrating with a group, we want every visit to feel
              like time well spent.
            </p>
            <p className="home1-lead">
              We&apos;re proud to serve our community and welcome locals, visitors, sports fans and
              everyone in between.
            </p>
            <Link className="btn btn-navy" href="/our-story" style={{ marginTop: 28 }}>
              Get to Know Us
            </Link>
          </div>
          <div className="home1-about-media">
            <img src={IMAGES.logoCircle} alt="TimeOut Tavern" className="home1-about-logo" />
            <img src={LIFESTYLE.patio} alt="Time Out Tavern patio" />
          </div>
        </div>
      </section>

      {/* 11 - Location */}
      <section className="home1-visit">
        <div className="wrap home1-visit-grid">
          <div>
            <div className="eyebrow">Visit us</div>
            <h2 className="display home1-heading">Come on in. Your seat is waiting.</h2>
            <div className="home1-visit-details">
              <div>
                <div className="home1-visit-label">Address</div>
                <a
                  href="https://maps.google.com/?q=444+N+Chestnut+St,+La+Crescent,+MN+55947"
                  target="_blank"
                  rel="noreferrer"
                >
                  444 N Chestnut St.
                  <br />
                  La Crescent, MN 55947
                </a>
              </div>
              <div>
                <div className="home1-visit-label">Phone</div>
                <a href="tel:5078954239" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <PhoneIcon className="btn-icon" />
                  507-895-4239
                </a>
              </div>
              <div>
                <div className="home1-visit-label">Hours</div>
                <p>Open daily at 11 AM</p>
              </div>
            </div>
            <div className="home1-visit-actions">
              <a
                className="btn btn-navy"
                href="https://maps.google.com/?q=444+N+Chestnut+St,+La+Crescent,+MN+55947"
                target="_blank"
                rel="noreferrer"
              >
                Get Directions
              </a>
              <a className="btn house-signatures-menu" href="tel:5078954239">
                <PhoneIcon className="btn-icon" />
                Call Us
              </a>
              <Link className="btn house-signatures-menu" href="/menu">
                View Menu
              </Link>
            </div>
          </div>
          <div className="home1-map">
            <iframe
              title="Time Out Tavern map"
              src={MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
