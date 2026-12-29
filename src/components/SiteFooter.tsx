"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADDRESS, IMAGES, MAPS_URL, NAV_LABELS, ORDER_URL, ROUTES } from "@/data/content";

const EAT_DRINK = [
  { href: ROUTES.menu, label: NAV_LABELS.menu },
  { href: ROUTES.drinks, label: NAV_LABELS.drinks },
  { href: ROUTES.specials, label: NAV_LABELS.specials },
] as const;

const GATHERINGS = [
  { href: ROUTES.backroomParty, label: "Private Backroom Party" },
  { href: ROUTES.dining, label: "Private Dining Rooms" },
  { href: ROUTES.catering, label: NAV_LABELS.catering },
] as const;

const TAVERN_LINKS = [
  { href: ROUTES.aboutus, label: NAV_LABELS.aboutus },
  { href: ROUTES.about, label: NAV_LABELS.about },
  { href: ROUTES.gifts, label: NAV_LABELS.gifts },
  { href: ROUTES.faq, label: NAV_LABELS.faq },
  { href: ROUTES.reviews, label: NAV_LABELS.reviews },
  { href: ROUTES.contact, label: NAV_LABELS.contact },
] as const;

export default function SiteFooter() {
  const pathname = usePathname();
  const hideCta = pathname === "/menu" || pathname === "/lunch" || pathname === "/dinner";

  return (
    <>
      <footer className="site-footer">
      {!hideCta ? (
        <div className="footer-cta">
          <div className="wrap footer-cta-inner">
            <div className="footer-cta-copy">
              <div className="display footer-cta-title">
                Grab a seat. We&apos;re open at 11 AM.
              </div>
              <p>
                Dine-in, carry-out, online ordering and catering, every day of the week.
              </p>
            </div>
            <div className="footer-cta-actions">
              <a className="btn btn-navy" href={ORDER_URL} target="_blank" rel="noreferrer">
                Order Online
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
              </a>
              <a className="btn footer-cta-outline" href={MAPS_URL} target="_blank" rel="noreferrer">
                Get Directions
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <div className="footer-main">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <img src={IMAGES.logoCircle} alt="TimeOut Tavern · Est. 2014 · La Crescent, MN" />
            </div>
            <p className="footer-brand-text">
              A local bar &amp; grill fit for everyone. Come for the food, stay for the
              atmosphere.
            </p>
            <div className="footer-social">
              <a
                className="footer-social-link"
                href="https://www.instagram.com/schmitty_timeout"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    fill="currentColor"
                    d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zm5.25-3.25a1 1 0 1 1-1 1 1 1 0 0 1 1-1z"
                  />
                </svg>
              </a>
              <a
                className="footer-social-link"
                href="https://www.facebook.com/schmittystimeouttavern"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    fill="currentColor"
                    d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.4V9.85c0-2.37 1.4-3.69 3.56-3.69 1.03 0 2.11.18 2.11.18v2.33h-1.19c-1.17 0-1.54.73-1.54 1.48v1.78h2.62l-.42 2.9h-2.2V22c4.78-.75 8.44-4.91 8.44-9.93z"
                  />
                </svg>
              </a>
            </div>
            <Link className="display footer-hashtag" href="/#getschmittfaced">
              #getschmittfaced
            </Link>
          </div>

          <div className="footer-col footer-visit">
            <div className="footer-label">Visit us</div>
            <a className="footer-visit-item" href={MAPS_URL} target="_blank" rel="noreferrer">
              <svg
                className="footer-visit-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M12 21s-7-5.4-7-11a7 7 0 1 1 14 0c0 5.6-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>
                {ADDRESS.street}
                <br />
                {ADDRESS.cityLine}
              </span>
            </a>
            <div className="footer-visit-item">
              <svg
                className="footer-visit-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3.5 2" />
              </svg>
              <span>Open every day at 11 AM</span>
            </div>
            <a href="tel:5078954239" className="footer-visit-item">
              <svg
                className="footer-visit-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M22 16.9v2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 1h2a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.1 9.9a16 16 0 0 0 6 6l2.2-2.2a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9z" />
              </svg>
              <span>507-895-4239</span>
            </a>
            <a className="footer-visit-item footer-visit-email" href="mailto:hailey@schmittystimeout.com">
              <svg
                className="footer-visit-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              <span>hailey@schmittystimeout.com</span>
            </a>
          </div>

          <div className="footer-link-groups">
            <div className="footer-col">
              <div className="footer-label">Eat &amp; drink</div>
              {EAT_DRINK.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="footer-col">
              <div className="footer-label">Gatherings</div>
              {GATHERINGS.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="footer-col">
              <div className="footer-label">The Tavern</div>
              {TAVERN_LINKS.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="wrap footer-bottom-inner">
          <div className="footer-bottom-copy">
            <span>© 2026 Schmitty&apos;s TimeOut Tavern. All rights reserved.</span>
          </div>
          <nav className="footer-legal" aria-label="Site tools">
            <Link href={ROUTES.sitemap}>Sitemap</Link>
            <Link href={ROUTES.serviceIndex}>{NAV_LABELS.serviceIndex}</Link>
            <Link href={ROUTES.privacy}>Privacy Policy</Link>
            <Link href={ROUTES.aiPolicy}>AI Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
    </>
  );
}
