"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import PhoneIcon from "@/components/PhoneIcon";
import {
  GIFT_CARDS_URL,
  IMAGES,
  NAV_GROUPS,
  NAV_LABELS,
  ORDER_URL,
  ROUTES,
  type RouteKey,
} from "@/data/content";

function pathMatches(pathname: string, key: RouteKey) {
  const href = ROUTES[key];
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function IconEmail() {
  return (
    <svg className="utility-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"
      />
    </svg>
  );
}

function IconClock() {
  return (
    <svg className="utility-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 11h-4V7h2v4h2v2z"
      />
    </svg>
  );
}

function IconGift() {
  return (
    <svg className="utility-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20 7h-2.2c.1-.3.2-.6.2-1 0-1.7-1.3-3-3-3-1.1 0-2 .5-2.5 1.4C12 3.5 11.1 3 10 3 8.3 3 7 4.3 7 6c0 .4.1.7.2 1H5c-1.1 0-2 .9-2 2v3h19V9c0-1.1-.9-2-2-2zM10 5c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm5 0c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zM3 20c0 1.1.9 2 2 2h6v-8H3v6zm10 2h6c1.1 0 2-.9 2-2v-6h-8v8z"
      />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const panelId = useId();
  const topRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [openNav, setOpenNav] = useState<RouteKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<RouteKey | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
    setOpenNav(null);
  }, [pathname]);

  useEffect(() => {
    const el = topRef.current;
    if (!el) return;

    const syncHeight = () => {
      // Keep page offset based on closed chrome; open drawer shouldn't push content.
      if (el.classList.contains("is-mobile-open")) return;
      const h = Math.ceil(el.getBoundingClientRect().height);
      document.documentElement.style.setProperty("--site-top-h", `${h}px`);
    };

    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    window.addEventListener("resize", syncHeight);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncHeight);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    const desktop = window.matchMedia("(min-width: 1025px)");
    const onResize = () => {
      if (desktop.matches) setMobileOpen(false);
    };

    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const toggle = toggleRef.current;
    closeRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      document.body.style.overflow = prev;
      toggle?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileExpanded(null);
  };

  return (
    <>
      <div ref={topRef} className={`site-top${mobileOpen ? " is-mobile-open" : ""}`}>
        <div className="utility-bar">
          <div className="wrap">
            <div className="utility-left">
              <a className="utility-item utility-item--email" href="mailto:hailey@schmittystimeout.com">
                <IconEmail />
                <span>hailey@schmittystimeout.com</span>
              </a>
              <span className="utility-item utility-item--hours">
                <IconClock />
                <span>Open every day at 11 AM</span>
              </span>
            </div>
            <div className="utility-right">
              <a
                className="utility-item accent"
                href={GIFT_CARDS_URL}
                target="_blank"
                rel="noreferrer"
              >
                <IconGift />
                <span>Gift Cards</span>
              </a>
              <a className="utility-item" href="tel:5078954239">
                <PhoneIcon className="utility-icon" />
                <span>507-895-4239</span>
              </a>
            </div>
          </div>
        </div>

        <header className={`site-header${mobileOpen ? " is-mobile-open" : ""}`}>
          <div className="wrap">
            <Link href="/" className="logo" aria-label="TimeOut Tavern home">
              <img src={IMAGES.logo} alt="TimeOut Tavern, Est. 2014, La Crescent, MN" />
            </Link>

            <nav className="site-nav site-nav-groups site-nav--desktop" aria-label="Primary">
              {NAV_GROUPS.map((g) => {
                const on = pathMatches(pathname, g.key) || g.kids.some((k) => pathMatches(pathname, k));
                const open = g.kids.length > 0 && openNav === g.key;
                return (
                  <div
                    key={g.key}
                    className="nav-group"
                    onMouseEnter={() => setOpenNav(g.key)}
                    onMouseLeave={() => setOpenNav(null)}
                  >
                    <Link href={ROUTES[g.key]} className={on ? "active" : undefined}>
                      <span>{g.label}</span>
                      {g.kids.length > 0 ? <span className="nav-caret" aria-hidden>▾</span> : null}
                    </Link>
                    {open ? (
                      <div className="nav-dropdown-wrap">
                        <div className="nav-dropdown">
                          {g.kids.map((c) => {
                            const childOn = pathMatches(pathname, c);
                            return (
                              <Link
                                key={c}
                                href={ROUTES[c]}
                                className={childOn ? "active" : undefined}
                                onClick={() => setOpenNav(null)}
                              >
                                {NAV_LABELS[c]}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </nav>

            <div className="site-header-actions">
              <a className="btn btn-green site-header-order" href={ORDER_URL} target="_blank" rel="noreferrer">
                Order Online
              </a>
              <button
                ref={toggleRef}
                type="button"
                className="nav-toggle"
                aria-expanded={mobileOpen}
                aria-controls={panelId}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileOpen((v) => !v)}
              >
                <span className="nav-toggle-bars" aria-hidden>
                  <span />
                  <span />
                  <span />
                </span>
              </button>
            </div>
          </div>
        </header>
      </div>

      <button
        type="button"
        className={`mobile-nav-backdrop${mobileOpen ? " is-open" : ""}`}
        aria-label="Close menu"
        tabIndex={-1}
        inert={!mobileOpen}
        onClick={closeMobile}
      />

      <div
        id={panelId}
        className={`mobile-nav-panel${mobileOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal={mobileOpen || undefined}
        aria-label="Menu"
        inert={!mobileOpen}
      >
        <div className="mobile-nav-head">
          <span className="mobile-nav-title">Menu</span>
          <button
            ref={closeRef}
            type="button"
            className="mobile-nav-close"
            aria-label="Close menu"
            onClick={closeMobile}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                fill="currentColor"
                d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4Z"
              />
            </svg>
          </button>
        </div>
        <nav className="mobile-nav" aria-label="Mobile primary">
          {NAV_GROUPS.map((g) => {
            const on = pathMatches(pathname, g.key) || g.kids.some((k) => pathMatches(pathname, k));
            const hasKids = g.kids.length > 0;
            const expanded = hasKids && mobileExpanded === g.key;

            if (!hasKids) {
              return (
                <Link
                  key={g.key}
                  href={ROUTES[g.key]}
                  className={`mobile-nav-link${on ? " active" : ""}`}
                  onClick={closeMobile}
                >
                  {g.label}
                </Link>
              );
            }

            return (
              <div key={g.key} className={`mobile-nav-group${expanded ? " is-open" : ""}`}>
                <div className="mobile-nav-group-row">
                  <Link
                    href={ROUTES[g.key]}
                    className={`mobile-nav-link${on ? " active" : ""}`}
                    onClick={closeMobile}
                  >
                    {g.label}
                  </Link>
                  <button
                    type="button"
                    className="mobile-nav-expand"
                    aria-expanded={expanded}
                    aria-label={`${expanded ? "Collapse" : "Expand"} ${g.label} submenu`}
                    onClick={() => setMobileExpanded(expanded ? null : g.key)}
                  >
                    <span aria-hidden>{expanded ? "−" : "+"}</span>
                  </button>
                </div>
                {expanded ? (
                  <div className="mobile-nav-sub">
                    {g.kids.map((c) => {
                      const childOn = pathMatches(pathname, c);
                      return (
                        <Link
                          key={c}
                          href={ROUTES[c]}
                          className={`mobile-nav-sublink${childOn ? " active" : ""}`}
                          onClick={closeMobile}
                        >
                          {NAV_LABELS[c]}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
          <a
            className="btn btn-green mobile-nav-order"
            href={ORDER_URL}
            target="_blank"
            rel="noreferrer"
            onClick={closeMobile}
          >
            Order Online
          </a>
        </nav>
      </div>
    </>
  );
}
