"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import PhoneIcon from "@/components/PhoneIcon";
import { ORDER_URL, WEEKLY_SPECIALS } from "@/data/content";

function todayKey() {
  const dow = new Date().getDay();
  return (WEEKLY_SPECIALS.find((d) => d.dows.includes(dow)) ?? WEEKLY_SPECIALS[0]).key;
}

function hasTimeText(text: string) {
  return /\b(\d{1,2}(?::\d{2})?\s?(AM|PM)|after\s+\d|before\s+\d|\d{1,2}\s?[–-]\s?\d{1,2}|\d{1,2}\s*(?:[-–]|to)\s*close)\b/i.test(
    text
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm.75 3.5h-1.5v5.2l4.1 2.4.75-1.3-3.35-1.95V7.5z"
      />
    </svg>
  );
}

function TimeText({ text, className }: { text: string; className?: string }) {
  if (!hasTimeText(text)) {
    return <span className={className}>{text}</span>;
  }
  return (
    <span className={`weekly-time${className ? ` ${className}` : ""}`}>
      <ClockIcon className="weekly-time-icon" />
      <span>{text}</span>
    </span>
  );
}

function DealBig({ text }: { text: string }) {
  if (hasTimeText(text)) {
    return <TimeText text={text} />;
  }
  return <>{text}</>;
}

export default function WeeklySpecials() {
  const tk = useMemo(() => todayKey(), []);
  const [sel, setSel] = useState<string | null>(null);
  const sk = sel ?? tk;
  const todayIndex = WEEKLY_SPECIALS.findIndex((d) => d.key === tk);
  const cur = WEEKLY_SPECIALS.find((d) => d.key === sk) ?? WEEKLY_SPECIALS[0];
  const isToday = sk === tk;
  const ahead =
    (WEEKLY_SPECIALS.findIndex((d) => d.key === sk) - todayIndex + WEEKLY_SPECIALS.length) %
    WEEKLY_SPECIALS.length;

  const badge = isToday ? "Today's offer" : ahead === 1 ? "Tomorrow" : "Coming up";
  const kicker = isToday
    ? "Today's deals"
    : `Every ${cur.day === "Sat & Sun" ? "weekend" : cur.day}`;

  return (
    <section className="weekly-specials">
      <div className="wrap">
        <div className="weekly-specials-top">
          <div className="weekly-specials-head">
            <div className="eyebrow">Specials every day of the week</div>
            <h2 className="display weekly-specials-title">
              Happy hour &amp; daily deals
            </h2>
          </div>
          <div className="weekly-tabs" role="tablist" aria-label="Days of the week">
            {WEEKLY_SPECIALS.map((d) => {
              const active = d.key === sk;
              const isTodayTab = d.key === tk;
              return (
                <button
                  key={d.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`weekly-tab${active ? " is-active" : ""}`}
                  onClick={() => setSel(d.key)}
                >
                  {d.short}
                  {isTodayTab && !active ? <span className="weekly-tab-dot" /> : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="weekly-feature">
          <div className="weekly-feature-media">
            <img src={cur.img} alt={`${cur.day} special`} decoding="async" />
            <div className="weekly-feature-shade" />
            <div className={`weekly-feature-badge${isToday ? " is-today" : ""}`}>
              <span className="weekly-feature-badge-dot" />
              {badge}
            </div>
            <div className="display weekly-feature-day">{cur.day}</div>
          </div>

          <div className="weekly-feature-panel">
            <div>
              <div className="weekly-feature-kicker">{kicker}</div>
              <div className="display weekly-feature-headline">{cur.headline}</div>
            </div>

            <div className="weekly-feature-deals">
              {cur.deals.map((deal) => (
                <div key={`${deal.big}-${deal.label}`} className="weekly-feature-deal">
                  <div
                    className={`display weekly-feature-big${
                      hasTimeText(deal.big) ? " is-time" : deal.big.length > 6 ? " is-long" : ""
                    }`}
                  >
                    <DealBig text={deal.big} />
                  </div>
                  <div className="weekly-feature-copy">
                    <div className="weekly-feature-label">{deal.label}</div>
                    {deal.note ? (
                      <div className="weekly-feature-note">
                        <TimeText text={deal.note} />
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            <div className="weekly-feature-actions">
              {isToday ? (
                <a className="btn weekly-feature-order" href={ORDER_URL} target="_blank" rel="noreferrer">
                  Order today&apos;s deal
                </a>
              ) : (
                <button type="button" className="btn weekly-feature-order" onClick={() => setSel(null)}>
                  Back to today&apos;s deal
                </button>
              )}
              <a className="btn weekly-feature-call" href="tel:5078954239">
                <PhoneIcon className="btn-icon" />
                Call 507-895-4239
              </a>
            </div>

            <div className="weekly-feature-foot">
              Dine-in, carry-out &amp; online ordering ·{" "}
              <TimeText text="Open every day at 11 AM" />
            </div>
          </div>
        </div>

        <div className="weekly-rest-head">
          <div className="display weekly-rest-title">This week</div>
          <Link href="/specials" className="weekly-rest-link">
            All weekly specials →
          </Link>
        </div>

        <div className="weekly-rest-grid">
          {WEEKLY_SPECIALS.map((d) => {
            const active = d.key === sk;
            const isTodayCard = d.key === tk;
            return (
              <button
                key={d.key}
                type="button"
                className={`weekly-rest-card${active ? " is-active" : ""}`}
                onClick={() => setSel(d.key)}
                aria-label={d.day}
              >
                <img src={d.img} alt={`${d.day} specials`} loading="lazy" decoding="async" />
                <span className="weekly-rest-shade" />
                {isTodayCard ? <span className="weekly-rest-today">Today</span> : null}
                <span className="display weekly-rest-day">{d.short}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
