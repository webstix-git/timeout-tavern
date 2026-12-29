"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ADDRESS, EXPERIENCES, FACEBOOK_URL, MAPS_URL, ROUTES } from "@/data/content";

function defaultSeason(): "summer" | "winter" {
  const m = new Date().getMonth();
  return m >= 4 && m <= 8 ? "summer" : "winter";
}

export default function TavernExperience() {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [season, setSeason] = useState<"summer" | "winter">(defaultSeason);
  const [activeVideo, setActiveVideo] = useState<{ src: string; title: string; alt: string } | null>(
    null,
  );
  const dow = useMemo(() => new Date().getDay(), []);

  useEffect(() => {
    if (!activeVideo) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveVideo(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo]);

  const rhythm = useMemo(() => {
    const rows = [
      { when: "Mon–Fri", title: "Daily food & drink specials", d: [1, 2, 3, 4, 5] },
      { when: "Sat & Sun", title: "Bloody Mary bar, 11 AM–2 PM", d: [6, 0] },
      { when: "Game days", title: "Vikings on every TV + Barstool Bingo", d: [] as number[] },
      season === "summer"
        ? { when: "Weeknights", title: "Sand volleyball leagues", d: [1, 2, 3, 4, 5] }
        : { when: "Fall & winter", title: "Bingo & meat raffles", d: [] as number[] },
    ];
    return rows.map((r) => ({
      ...r,
      today: r.d.includes(dow),
    }));
  }, [season, dow]);

  function scroll(dir: number) {
    stripRef.current?.scrollBy({ left: dir * 298, behavior: "smooth" });
  }

  return (
    <section className="tav-exp">
      <div className="tav-exp-bg" aria-hidden="true">
        <img src="/assets/web/experience-patio.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className="tav-exp-bg-shade" />
      </div>
      <div className="wrap tav-exp-top">
        <div className="tav-exp-intro">
          <div className="tav-exp-eyebrow">The Tavern experience</div>
          <h2 className="display tav-exp-title">More than just a place to eat</h2>
          <p className="tav-exp-lead">
            Whether you&apos;re watching your favorite team, meeting friends for drinks, enjoying the
            patio or celebrating something special, Time Out Tavern is where good food and good times
            come together.
          </p>
          <div className="tav-exp-intro-actions">
            <a className="btn btn-green" href={MAPS_URL} target="_blank" rel="noreferrer">
              Get directions
            </a>
            <Link className="btn tav-exp-intro-outline" href={ROUTES.backroomParty}>
              Plan a party
            </Link>
          </div>
        </div>
        <div className="tav-exp-nav">
          <button type="button" className="tav-exp-arrow" aria-label="Previous" onClick={() => scroll(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="tav-exp-arrow" aria-label="Next" onClick={() => scroll(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M9.5 5.5 16 12l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="tav-exp-strip" ref={stripRef}>
        {EXPERIENCES.map((m) => (
          <article key={m.title} className="tav-exp-card">
            {"video" in m && m.video ? (
              <video
                src={m.video}
                aria-label={m.alt}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <img src={m.img} alt={m.alt} loading="lazy" />
            )}
            <div className="tav-exp-card-shade" />
            <div className="tav-exp-card-top">
              <span className="tav-exp-card-when">{m.when}</span>
              {"video" in m && m.video ? (
                <button
                  type="button"
                  className="tav-exp-card-play"
                  aria-label={`Play ${m.title} video`}
                  onClick={() =>
                    setActiveVideo({ src: m.video!, title: m.title, alt: m.alt })
                  }
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path fill="currentColor" d="M8 5.5v13l10.5-6.5L8 5.5z" />
                  </svg>
                </button>
              ) : null}
            </div>
            <div className="tav-exp-card-foot">
              <h3 className="display tav-exp-card-title">{m.title}</h3>
              <p>{m.text}</p>
            </div>
          </article>
        ))}

        <article className="tav-exp-cta-card">
          <div>
            <div className="tav-exp-cta-eyebrow">Your seat is waiting</div>
            <div className="display tav-exp-cta-title">See you at the Tavern</div>
            <p>Open every day at 11 AM. {ADDRESS.line}.</p>
          </div>
          <div className="tav-exp-cta-actions">
            <a className="btn btn-navy" href={MAPS_URL} target="_blank" rel="noreferrer">
              Get directions
            </a>
            <Link className="btn tav-exp-cta-outline" href={ROUTES.backroomParty}>
              Plan a party
            </Link>
          </div>
        </article>
      </div>

      <div className="wrap tav-exp-bottom">
        <div className="tav-exp-rhythm">
          <div className="tav-exp-rhythm-head">
            <div className="tav-exp-panel-eyebrow">Every week at the Tavern</div>
            <div className="tav-exp-season-note">
              {season === "summer" ? "Summer schedule" : "Fall & winter schedule"}
            </div>
          </div>
          <div className="tav-exp-season-tabs">
            <button
              type="button"
              className={`tav-exp-season-tab${season === "summer" ? " is-active" : ""}`}
              onClick={() => {
                setSeason("summer");
                if (stripRef.current) stripRef.current.scrollLeft = 0;
              }}
            >
              Summer
            </button>
            <button
              type="button"
              className={`tav-exp-season-tab${season === "winter" ? " is-active" : ""}`}
              onClick={() => {
                setSeason("winter");
                if (stripRef.current) stripRef.current.scrollLeft = 0;
              }}
            >
              Fall &amp; Winter
            </button>
          </div>
          <div className="tav-exp-rhythm-list">
            {rhythm.map((u) => (
              <div key={`${u.when}-${u.title}`} className="tav-exp-rhythm-row">
                <div className={`display tav-exp-rhythm-when${u.today ? " is-today" : ""}`}>{u.when}</div>
                <div className="tav-exp-rhythm-body">
                  <span className="tav-exp-rhythm-title">{u.title}</span>
                  {u.today ? <span className="tav-exp-today">Today</span> : null}
                </div>
              </div>
            ))}
          </div>
          <a
            className="tav-exp-follow"
            href={FACEBOOK_URL}
            target="_blank"
            rel="noreferrer"
          >
            <span className="tav-exp-follow-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path
                  fill="currentColor"
                  d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.4V9.85c0-2.37 1.4-3.69 3.56-3.69 1.03 0 2.11.18 2.11.18v2.33h-1.19c-1.17 0-1.54.73-1.54 1.48v1.78h2.62l-.42 2.9h-2.2V22c4.78-.75 8.44-4.91 8.44-9.93z"
                />
              </svg>
            </span>
            <span className="tav-exp-follow-text">
              Special events &amp; this week&apos;s lineup are posted on Facebook
            </span>
            <span className="tav-exp-follow-link">
              Follow
              <svg className="tav-exp-follow-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h12M13 6l6 6-6 6"
                />
              </svg>
            </span>
          </a>
        </div>

        <div className="tav-exp-awards">
          <div className="tav-exp-panel-eyebrow">Locals agree</div>
          <div className="tav-exp-awards-list">
            <div>
              <div className="display tav-exp-award-title">Best of the Best Bar/Grill</div>
              <div className="tav-exp-award-note">Voted by Visit Bluff Country</div>
            </div>
            <div className="tav-exp-award-split">
              <div className="display tav-exp-award-title">Wingfest Winners</div>
              <div className="tav-exp-award-note">Tatonka &amp; Parmaracha homemade sauces</div>
            </div>
            <div className="tav-exp-award-split">
              <div className="display tav-exp-award-title">Proudly local since 2014</div>
              <div className="tav-exp-award-note">Serving La Crescent every day at 11 AM</div>
            </div>
          </div>
          <div className="tav-exp-facts">
            {[
              { n: "10", l: "craft taps on rotation" },
              { n: "14", l: "sauces & rubs for wings" },
              { n: "Sports", l: "on every TV" },
            ].map((f) => (
              <div key={f.n + f.l} className="tav-exp-fact">
                <span className="display tav-exp-fact-n">{f.n}</span>
                <span className="tav-exp-fact-l">{f.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap tav-exp-footer-cta">
        <div className="tav-exp-intro-actions">
          <a className="btn btn-green" href={MAPS_URL} target="_blank" rel="noreferrer">
            Get directions
          </a>
          <Link className="btn tav-exp-intro-outline" href={ROUTES.backroomParty}>
            Plan a party
          </Link>
        </div>
      </div>

      {activeVideo && typeof document !== "undefined"
        ? createPortal(
            <div
              className="tav-exp-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={activeVideo.title}
              onClick={() => setActiveVideo(null)}
            >
              <div className="tav-exp-lightbox-inner" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="tav-exp-lightbox-close"
                  aria-label="Close video"
                  onClick={() => setActiveVideo(null)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      d="M6 6l12 12M18 6L6 18"
                    />
                  </svg>
                </button>
                <video
                  src={activeVideo.src}
                  aria-label={activeVideo.alt}
                  controls
                  autoPlay
                  playsInline
                  loop
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
