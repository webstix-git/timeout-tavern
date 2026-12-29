"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import PhoneIcon from "@/components/PhoneIcon";
import SiteBreadcrumb from "@/components/SiteBreadcrumb";
import {
  ADDRESS,
  DRINKS,
  MAPS_URL,
  ORDER_URL,
  ROUTES,
  WEEKLY_SPECIALS,
  type WeeklyDeal,
} from "@/data/content";

const BLOODY_GARNISH = [
  "Beef sticks",
  "Cheese",
  "Pickles",
  "Olives",
  "Asparagus",
  "Peppers",
  "Bacon",
];

const DRINK_DEAL_LABELS = [
  "mules",
  "canned cocktails",
  "seltzers",
  "margaritas",
  "corona",
  "modelo",
  "tap beers",
  "wine",
  "bomb shots",
  "rum doubles",
  "busch light",
  "silos",
  "fireball",
  "bloody mary",
  "screwdrivers",
  "screw-ups",
];

function isDrinkDeal(deal: WeeklyDeal) {
  const hay = `${deal.label} ${deal.note ?? ""}`.toLowerCase();
  return DRINK_DEAL_LABELS.some((k) => hay.includes(k));
}

const CARD_META: Record<string, { dow?: number; alt: string }> = {
  "Local Craft Beer": { dow: 3, alt: "Craft beer on the patio rail" },
  Margaritas: { dow: 2, alt: "Margaritas with tequila bottles" },
  "Bourbon & Old Fashioneds": { alt: "Bourbon bottles behind the bar" },
  "Martinis & Mules": { dow: 1, alt: "Razmataz martini" },
  "Canned Cocktails & Seltzers": { dow: 1, alt: "Canned cocktails and seltzers" },
};

export default function DrinksPageView() {
  const bloody = DRINKS.find((d) => d.title === "Bloody Mary Bar")!;
  const dirtySodas = DRINKS.find((d) => d.title === "Dirty Sodas")!;
  const cans = DRINKS.find((d) => d.title === "Canned Cocktails & Seltzers");
  const cards = DRINKS.filter(
    (d) => d.title !== "Bloody Mary Bar" && d.title !== "Dirty Sodas",
  );

  const weekDrink = useMemo(
    () =>
      WEEKLY_SPECIALS.map((day) => ({
        ...day,
        deals: day.deals.filter(isDrinkDeal),
      })),
    [],
  );

  const [dow, setDow] = useState(1);

  useEffect(() => {
    setDow(new Date().getDay());
  }, []);

  const springGroveNote = cans?.text.includes("Spring Grove")
    ? "Spring Grove Sodas for the kids and designated drivers."
    : null;

  return (
    <div className="drinks-page">
      <section className="drinks-hero2">
        <img
          className="drinks-hero2-media"
          src="/assets/web/bloody-bar.jpg"
          alt="Weekend Bloody Mary bar at TimeOut Tavern"
          fetchPriority="high"
          decoding="async"
        />
        <div className="drinks-hero2-shade" />
        <div className="wrap drinks-hero2-inner">
          <div className="drinks-hero2-copy">
            <div className="eyebrow drinks-hero2-eyebrow">From the bar</div>
            <h1 className="display drinks-hero2-title">Cocktails &amp; Spirits</h1>
            <p className="drinks-hero2-lead">
              Weekend Bloody Marys, 10 rotating craft taps, margaritas, bourbon, Old Fashioneds
              and dirty sodas.
            </p>
            <div className="drinks-hero-actions">
              <a className="btn btn-green" href={ORDER_URL} target="_blank" rel="noreferrer">
                Order online
              </a>
              <a className="btn btn-ghost drinks-hero-ghost" href="#drink-deals">
                Weekly drink deals
              </a>
              <Link className="btn btn-ghost drinks-hero-ghost" href={ROUTES.menu}>
                View menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteBreadcrumb />

      <section className="drinks-bloody">
        <div className="wrap">
          <div className="drinks-bloody-card">
            <div className="drinks-bloody-media" aria-hidden="true">
              <div className="drinks-bloody-collage">
                <img src="/assets/web/bloody-purple.jpg" alt="Purple Bloody Mary at TimeOut Tavern" loading="lazy" decoding="async" />
                <div className="drinks-bloody-stack">
                  <img src="/assets/web/bloody-blue.jpg" alt="Blue Bloody Mary at TimeOut Tavern" loading="lazy" decoding="async" />
                  <img src="/assets/web/bloody-pickle.jpg" alt="Bloody Mary with pickle garnish" loading="lazy" decoding="async" />
                </div>
              </div>
            </div>
            <div className="drinks-bloody-copy">
              <div className="eyebrow drinks-bloody-eyebrow">{bloody.eyebrow}</div>
              <h2 className="display drinks-bloody-title">{bloody.title}</h2>
              <p className="drinks-bloody-lead">Build your own on the weekends.</p>
              <div className="drinks-garnish" aria-label="On the bar">
                {BLOODY_GARNISH.map((g) => (
                  <span key={g}>{g}</span>
                ))}
              </div>
              <div className="drinks-bloody-extra">
                Also on weekends: $5 Double Screwdrivers &amp; Screw-Ups
              </div>
              <a
                className="btn btn-green drinks-card-order"
                href={ORDER_URL}
                target="_blank"
                rel="noreferrer"
              >
                Order Online
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="drinks-pouring">
        <div className="wrap">
          <div className="eyebrow">What&apos;s pouring</div>
          <h2 className="display drinks-section-title">A full bar for game day &amp; patio night</h2>
          <div className="drinks-cards">
            {cards.map((drink) => {
              const meta = CARD_META[drink.title];
              const on = meta?.dow !== undefined && meta.dow === dow;
              const dealLabel = drink.deal
                ? on
                  ? `Today: ${drink.deal.replace(/ every .+$/i, "")}`
                  : drink.deal
                : null;

              return (
                <article key={drink.title} className="drinks-card">
                  <div className="drinks-card-media">
                    <img src={drink.img} alt={meta?.alt ?? drink.title} loading="lazy" />
                    <span className="drinks-card-eyebrow">{drink.eyebrow}</span>
                  </div>
                  <div className="drinks-card-body">
                    <h3 className="display drinks-card-title">{drink.title}</h3>
                    <p>{drink.text}</p>
                    {dealLabel ? (
                      <div className={`drinks-card-deal${on ? " is-today" : ""}`}>
                        {dealLabel}
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="drinks-sodas2">
        <div className="wrap">
          <div className="drinks-sodas2-card">
            <div className="drinks-sodas2-media">
              <img
                src={dirtySodas.img}
                alt="Dirty soda menu board with two dirty sodas"
                loading="lazy"
              />
            </div>
            <div className="drinks-sodas2-copy">
              <div className="eyebrow drinks-sodas2-eyebrow">{dirtySodas.eyebrow}</div>
              <h2 className="display drinks-sodas2-title">{dirtySodas.title}</h2>
              <p className="drinks-sodas2-lead">{dirtySodas.text}</p>
              <div className="drinks-sodas2-list">
                {dirtySodas.list.map((item) => (
                  <div key={item.n} className="drinks-sodas2-row">
                    <div className="drinks-sodas2-name">{item.n}</div>
                    <div className="drinks-sodas2-desc">{item.d}</div>
                  </div>
                ))}
              </div>
              {springGroveNote ? (
                <div className="drinks-sodas2-note">{springGroveNote}</div>
              ) : null}
              <a
                className="btn btn-green drinks-card-order drinks-card-order--on-dark"
                href={ORDER_URL}
                target="_blank"
                rel="noreferrer"
              >
                Order Online
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="drinks-deals" id="drink-deals">
        <div className="wrap">
          <div className="drinks-deals-head">
            <div>
              <div className="eyebrow">Happy hour &amp; daily deals</div>
              <h2 className="display drinks-section-title">Drink deals all week</h2>
            </div>
            <Link className="drinks-deals-link" href={ROUTES.specials}>
              Food specials too →
            </Link>
          </div>
          <div className="drinks-week">
            {weekDrink.map((w) => {
              const on = w.dows.includes(dow);
              return (
                <div key={w.key} className={`drinks-week-row${on ? " is-today" : ""}`}>
                  <div className="drinks-week-day">
                    <span className="display">{w.day}</span>
                    {on ? <span className="drinks-week-today">Today</span> : null}
                  </div>
                  <div className="drinks-week-pills">
                    {w.deals.map((d) => (
                      <span key={`${w.key}-${d.big}-${d.label}`} className="drinks-week-pill">
                        <span className="display drinks-week-big">{d.big}</span>
                        {d.label}
                        {d.note ? <span className="drinks-week-note">{d.note}</span> : null}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="drinks-visit">
        <div className="wrap">
          <div className="drinks-visit-card">
            <div>
              <div className="display drinks-visit-title">Open every day at 11 AM</div>
              <div className="drinks-visit-sub">{ADDRESS.line}</div>
            </div>
            <div className="drinks-visit-actions">
              <a
                className="btn drinks-visit-dir"
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
              </a>
              <a className="btn drinks-visit-phone" href="tel:5078954239">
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
