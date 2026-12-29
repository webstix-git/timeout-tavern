"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import SiteBreadcrumb from "@/components/SiteBreadcrumb";
import { MENU, ORDER_URL, ROUTES, type MenuSection } from "@/data/content";

const MENU_DOWNLOADS = [
  { href: "/assets/TimeOut-Tavern-Menu-Front.jpg", name: "TimeOut-Tavern-Menu-Front.jpg" },
  { href: "/assets/TimeOut-Tavern-Menu-Back.jpg", name: "TimeOut-Tavern-Menu-Back.jpg" },
];

export type MenuViewHero = {
  eyebrow: string;
  title: string;
  lead: string;
  img: string;
};

export type MenuViewProps = {
  sections?: MenuSection[];
  hero?: MenuViewHero;
  links?: { href: string; label: string }[];
};

function menuSectionId(title: string) {
  return `menu-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
}

function sectionMatches(section: MenuSection, q: string) {
  if (!q) return true;
  const hay = [
    section.title,
    section.tag || "",
    section.note || "",
    section.foot || "",
    ...section.items.flatMap((it) => [it.n, it.p, it.d, it.s, it.x || "", it.alt || ""]),
    ...(section.extras || []).flatMap((ex) => [ex.label, ...ex.list]),
    ...(section.qty || []).flatMap((w) => [w.n, w.boneless, w.traditional, "boneless", "traditional"]),
    ...(section.sauces || []).map((s) => s.n),
    ...(section.rubs || []),
    ...(section.dips || []),
    section.dipsNote || "",
    section.wings ? "wings" : "",
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

function MenuSectionCard({ section }: { section: MenuSection }) {
  const id = menuSectionId(section.title);
  const isFeature = Boolean(section.feature);
  const isWings = Boolean(section.wings);
  const isSauces = section.title === "Sauces & Dressings";
  const isBroasted = section.title === "Broasted Chicken";
  const isSides = section.title === "Sides";
  const isBurgers = section.title === "Burgers";
  const useBanner = isWings || Boolean(section.boxed);
  const sauceList = isSauces ? (section.extras || []).flatMap((ex) => ex.list) : [];

  return (
    <section
      id={id}
      className={`menu-card${isFeature ? " menu-card-feature" : ""}${isWings ? " menu-card-wings" : ""}${useBanner ? " menu-card-bannered" : ""}${isSauces ? " menu-card-sauces" : ""}${isBroasted ? " menu-card-broasted" : ""}${isSides ? " menu-card-sides" : ""}${isBurgers ? " menu-card-burgers" : ""}`}
    >
      {isSides ? (
        <div className="menu-sides-head">
          <div className="menu-card-banner menu-sides-banner">
            <h2 className="display menu-card-banner-title">{section.title}</h2>
          </div>
        </div>
      ) : useBanner ? (
        <div className="menu-card-banner">
          <h2 className="display menu-card-banner-title">{section.title}</h2>
        </div>
      ) : null}

      <div className="menu-card-body">
        {!useBanner ? (
          <>
            <div className="menu-card-head">
              <h2 className="display menu-card-title">{section.title}</h2>
              {section.tag ? <span className="menu-card-tag">{section.tag}</span> : null}
            </div>
            {section.img ? (
              <div className="menu-card-strip">
                <img src={section.img} alt={`${section.title} at TimeOut Tavern`} loading="lazy" decoding="async" />
              </div>
            ) : null}
            {section.note ? <div className="menu-card-note">{section.note}</div> : null}
          </>
        ) : (
          <>
            {section.img ? (
              <div className="menu-card-strip">
                <img src={section.img} alt={`${section.title} at TimeOut Tavern`} loading="lazy" decoding="async" />
              </div>
            ) : null}
            {section.tag ? (
              <div className={`menu-card-banner-tag${isSauces ? " menu-sauces-tag" : ""}`}>
                {section.tag}
              </div>
            ) : null}
            {section.note
              ? section.note.split("\n").map((line, i) => (
                  <div
                    key={`${section.title}-note-${i}`}
                    className={
                      isSauces
                        ? "menu-sauces-note"
                        : i === 0
                          ? "menu-card-banner-note"
                          : "menu-card-banner-note-accent"
                    }
                  >
                    {line}
                  </div>
                ))
              : null}
          </>
        )}

        {isSauces ? (
          <div className="menu-sauces-list">
            {(() => {
              const mid = Math.ceil(sauceList.length / 2);
              const cols = [sauceList.slice(0, mid), sauceList.slice(mid)];
              return cols.map((col, colIndex) => (
                <div key={`sauce-col-${colIndex}`} className="menu-sauces-col">
                  {col.map((item) => (
                    <div key={item} className="menu-sauces-item">
                      {item}
                    </div>
                  ))}
                </div>
              ));
            })()}
          </div>
        ) : null}

        {section.wings ? (
          <div className="menu-wings">
            <div className="menu-wings-grid">
              <div className="menu-wings-col">
                <div>
                  <div className="menu-wings-heading">
                    <span className="display menu-wings-label">sauces</span>
                    <span className="menu-wings-heading-note">5 WINGS : 1 SAUCE</span>
                  </div>
                  <div className="menu-wings-sauces">
                    {(section.sauces || []).map((sauce) => (
                      <div key={sauce.n} className="menu-wings-sauce">
                        {sauce.n}
                        {sauce.award ? (
                          <span className="menu-wings-award">Award-Winning</span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="menu-wings-heading">
                    <span className="display menu-wings-label">dry rubs</span>
                  </div>
                  <div className="menu-wings-rubs">
                    {(section.rubs || []).map((rub) => (
                      <div key={rub}>{rub}</div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="menu-wings-col">
                <div>
                  <div className="menu-wings-heading">
                    <span className="display menu-wings-label">quantity</span>
                  </div>
                  <div className="menu-wings-qty">
                    {(section.qty || []).map((w) => (
                      <div key={w.n} className="menu-wings-qty-card">
                        <span className="display menu-wings-qty-n">{w.n}</span>
                        <div className="menu-wings-qty-prices">
                          <span>
                            <span>Boneless</span>
                            <span>{w.boneless}</span>
                          </span>
                          <span>
                            <span>Traditional</span>
                            <span>{w.traditional}</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="menu-wings-heading">
                    <span className="display menu-wings-label">dipping sauce</span>
                  </div>
                  <div className="menu-wings-dips">
                    {(section.dips || []).map((dip) => (
                      <div key={dip}>{dip}</div>
                    ))}
                  </div>
                  {section.dipsNote ? (
                    <div className="menu-wings-dips-note">{section.dipsNote}</div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {!section.wings && section.title === "BYO Pizza" ? (
          <div className="menu-pizza">
            <div className="menu-pizza-sizes">
              {(() => {
                const groups: { label: string; items: typeof section.items }[] = [];
                section.items.forEach((it) => {
                  const label = it.s || "";
                  const last = groups[groups.length - 1];
                  if (!last || last.label !== label) groups.push({ label, items: [it] });
                  else last.items.push(it);
                });
                return groups.map((group) => (
                  <div key={group.label} className="menu-pizza-group">
                    {group.label ? (
                      <div className="display menu-wings-label menu-pizza-group-label">{group.label}</div>
                    ) : null}
                    {group.items.map((it) => (
                      <div key={`${it.n}-${it.p}`} className="menu-card-item">
                        <div className="menu-card-item-name">
                          <span>{it.n}</span>
                          {it.p ? <span className="menu-card-item-price"> | {it.p}</span> : null}
                        </div>
                        {it.x ? <div className="menu-card-item-extra">{it.x}</div> : null}
                      </div>
                    ))}
                  </div>
                ));
              })()}
            </div>
            <div className="menu-pizza-toppings">
              {(section.extras || []).map((ex) => (
                <div key={ex.label || ex.list.join(",")}>
                  {ex.label ? (
                    <div className="display menu-wings-label menu-pizza-group-label">{ex.label}</div>
                  ) : null}
                  <div className="menu-pizza-topping-list">
                    {ex.list.map((chip) => (
                      <div key={chip}>{chip}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {!section.wings && section.title !== "BYO Pizza" && section.items.length > 0 ? (
          <div className={`menu-card-items${isBroasted ? " menu-broasted-items" : ""}`}>
            {section.items.map((it) => (
              <div
                key={`${section.title}-${it.n}-${it.p}`}
                className={`menu-card-item${isBroasted ? " menu-broasted-item" : ""}`}
              >
                <div
                  className={`menu-card-item-name${it.p?.includes("CUP") || it.p?.includes("BOWL") ? " menu-card-item-name-split" : ""}${isBroasted ? " menu-broasted-name" : ""}`}
                >
                  <span className={isBroasted ? "menu-broasted-qty" : undefined}>{it.n}</span>
                  {it.p ? (
                    <span className="menu-card-item-price">
                      {it.p.includes("CUP") || it.p.includes("BOWL") ? it.p : ` | ${it.p}`}
                    </span>
                  ) : null}
                </div>
                {it.alt ? <div className="menu-card-item-alt">{it.alt}</div> : null}
                {it.s ? <div className="menu-card-item-sub">{it.s}</div> : null}
                {it.d ? <div className="menu-card-item-desc">{it.d}</div> : null}
                {it.x ? <div className="menu-card-item-extra">{it.x}</div> : null}
              </div>
            ))}
          </div>
        ) : null}

        {!isSauces && !section.wings && section.title !== "BYO Pizza" && (section.extras || []).length > 0 ? (
          <div
            className={`menu-card-extras${(section.extras || []).length > 1 ? " menu-card-extras-split" : ""}`}
          >
            {(section.extras || []).map((ex) => (
              <div key={ex.label || ex.list.join(",")} className="menu-card-extra">
                {ex.label ? (
                  <div className={`menu-card-extra-label${isSides ? "" : " display"}`}>
                    {ex.label}
                  </div>
                ) : null}
                <div className="menu-card-extra-list">
                  {ex.list.map((item) => (
                    <div key={item} className="menu-card-extra-item">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {!isWings && section.foot ? (
          <div className="menu-card-foot">{section.foot}</div>
        ) : null}
      </div>

      {isWings && section.foot ? (
        <div className="menu-card-foot menu-card-foot-wings">{section.foot}</div>
      ) : null}
    </section>
  );
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function CategoryArrow({
  direction,
  disabled,
  onClick,
}: {
  direction: -1 | 1;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="menu-mobile-arrow"
      aria-label={direction < 0 ? "Previous categories" : "Next categories"}
      disabled={disabled}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d={
            direction < 0
              ? "M14.707 5.293a1 1 0 0 0-1.414 0l-6 6a1 1 0 0 0 0 1.414l6 6a1 1 0 1 0 1.414-1.414L9.414 12l5.293-5.293a1 1 0 0 0 0-1.414Z"
              : "M9.293 5.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 1 1-1.414-1.414L14.586 12 9.293 6.707a1 1 0 0 1 0-1.414Z"
          }
        />
      </svg>
    </button>
  );
}

const DEFAULT_HERO: MenuViewHero = {
  eyebrow: "Served daily from 11 AM",
  title: "Lunch/Dinner Menu",
  lead:
    "Award-winning wings, char-grilled burgers, flatbreads, homemade rolls and soup. Same menu for lunch and dinner. Dine in, carry out or order online.",
  img: "/assets/web/burger.jpg",
};

export default function MenuView({ sections, hero, links }: MenuViewProps = {}) {
  const searchParams = useSearchParams();
  const source = sections?.length ? sections : MENU;
  const pageHero = hero || DEFAULT_HERO;
  const [activeId, setActiveId] = useState(menuSectionId(source[0]?.title || ""));
  const [query, setQuery] = useState("");
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const chipBarRef = useRef<HTMLDivElement>(null);
  const sideNavRef = useRef<HTMLDivElement>(null);
  const lockedRef = useRef(false);
  const unlockTimer = useRef<number | undefined>(undefined);

  const navItems = useMemo(
    () => source.map((m) => ({ title: m.title, id: menuSectionId(m.title), g: m.g })),
    [source],
  );

  const visibleSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return source.filter((section) => sectionMatches(section, q));
  }, [query, source]);

  const visibleIds = useMemo(
    () => new Set(visibleSections.map((s) => menuSectionId(s.title))),
    [visibleSections],
  );

  const releaseLockSoon = useCallback((delay: number) => {
    window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => {
      lockedRef.current = false;
    }, delay);
  }, []);

  const goToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      lockedRef.current = true;
      releaseLockSoon(400);
      setActiveId(id);
      el.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    },
    [releaseLockSoon],
  );

  useEffect(() => () => window.clearTimeout(unlockTimer.current), []);

  useEffect(() => {
    const nodes = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!nodes.length) return;

    let frame = 0;
    const sync = () => {
      frame = 0;
      if (lockedRef.current) return;
      const offset = parseFloat(getComputedStyle(nodes[0]).scrollMarginTop) || 0;
      const line = offset + 40;
      let current = nodes[0].id;
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= line) current = node.id;
        else break;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (lockedRef.current) {
        releaseLockSoon(150);
        return;
      }
      if (!frame) frame = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [navItems, visibleSections, releaseLockSoon]);

  const syncArrows = useCallback(() => {
    const bar = chipBarRef.current;
    if (!bar) return;
    setCanPrev(bar.scrollLeft > 2);
    setCanNext(bar.scrollLeft + bar.clientWidth < bar.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const bar = chipBarRef.current;
    if (!bar) return;
    syncArrows();
    const ro = new ResizeObserver(syncArrows);
    ro.observe(bar);
    bar.addEventListener("scroll", syncArrows, { passive: true });
    return () => {
      ro.disconnect();
      bar.removeEventListener("scroll", syncArrows);
    };
  }, [syncArrows, visibleSections]);

  useEffect(() => {
    const bar = chipBarRef.current;
    const centerChip = () => {
      const chip = bar?.querySelector<HTMLElement>(".menu-mobile-chip.is-active");
      if (bar && chip && bar.clientWidth) {
        bar.scrollTo({
          left: chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2,
          behavior: scrollBehavior(),
        });
      }
    };
    centerChip();
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      centerChip();
    };
    window.addEventListener("resize", onResize);

    const side = sideNavRef.current;
    const link = side?.querySelector<HTMLElement>(".menu-side-nav-link.is-active");
    if (side && link && side.clientHeight && side.scrollHeight > side.clientHeight) {
      const sideBox = side.getBoundingClientRect();
      const linkBox = link.getBoundingClientRect();
      if (linkBox.top < sideBox.top + 16 || linkBox.bottom > sideBox.bottom - 16) {
        side.scrollTo({
          top: side.scrollTop + linkBox.top - sideBox.top - (side.clientHeight - linkBox.height) / 2,
          behavior: scrollBehavior(),
        });
      }
    }
    return () => window.removeEventListener("resize", onResize);
  }, [activeId, visibleSections]);

  useEffect(() => {
    const cat = searchParams.get("cat");
    if (!cat || cat === "all") return;
    const first = source.find((m) => m.g === cat);
    if (!first) return;
    const id = menuSectionId(first.title);
    requestAnimationFrame(() => goToSection(id));
  }, [searchParams, source, goToSection]);

  function scrollToSection(id: string) {
    if (!document.getElementById(id)) return;
    goToSection(id);
    window.history.replaceState(null, "", `#${id}`);
  }

  function stepCategories(direction: -1 | 1) {
    const bar = chipBarRef.current;
    if (!bar) return;
    const starts = Array.from(bar.querySelectorAll<HTMLElement>(".menu-mobile-chip")).map(
      (chip) => chip.offsetLeft,
    );
    const left = bar.scrollLeft;
    const goal = left + direction * bar.clientWidth * 0.75;
    const candidates = starts.filter((x) => (direction > 0 ? x > left + 1 : x < left - 1));
    const target = candidates.length
      ? candidates.reduce((best, x) => (Math.abs(x - goal) < Math.abs(best - goal) ? x : best))
      : goal;
    bar.scrollTo({ left: target, behavior: scrollBehavior() });
  }

  function downloadMenu() {
    MENU_DOWNLOADS.forEach((file, index) => {
      window.setTimeout(() => {
        const link = document.createElement("a");
        link.href = file.href;
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }, index * 250);
    });
  }

  return (
    <>
      <section className="page-hero about-hero menu-hero">
        <img
          src={pageHero.img}
          alt={`${pageHero.title} at TimeOut Tavern`}
          className="page-hero-media"
          fetchPriority="high"
          decoding="async"
        />
        <div className="page-hero-overlay" />
        <div className="wrap page-hero-copy">
          <div className="eyebrow about-hero-eyebrow">{pageHero.eyebrow}</div>
          <h1 className="display page-hero-title">{pageHero.title}</h1>
          <p className="page-hero-lead">{pageHero.lead}</p>
          {links?.length ? (
            <div className="menu-hero-links">
              {links.map((link) => (
                <Link key={link.href} className="btn btn-ghost" href={link.href}>
                  {link.label}
                </Link>
              ))}
              <a className="btn btn-green" href={ORDER_URL} target="_blank" rel="noreferrer">
                Order online
              </a>
            </div>
          ) : null}
        </div>
      </section>

      <SiteBreadcrumb />

      <nav className="menu-mobile-nav" aria-label="Menu sections">
        <div className="wrap menu-mobile-nav-bar">
          <CategoryArrow direction={-1} disabled={!canPrev} onClick={() => stepCategories(-1)} />
          <div ref={chipBarRef} className="menu-mobile-nav-inner">
            {navItems
              .filter((item) => visibleIds.has(item.id))
              .map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`menu-mobile-chip${activeId === item.id ? " is-active" : ""}`}
                  aria-current={activeId === item.id ? "true" : undefined}
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.title}
                </button>
              ))}
          </div>
          <CategoryArrow direction={1} disabled={!canNext} onClick={() => stepCategories(1)} />
        </div>
      </nav>

      <section className="menu-body">
        <div className="wrap menu-body-toolbar menu-body-toolbar-mobile">
          <label className="menu-search">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the menu…"
              aria-label="Search the menu"
            />
            {query ? (
              <button type="button" className="menu-search-clear" onClick={() => setQuery("")}>
                Clear
              </button>
            ) : null}
            <span className="menu-search-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path
                  fill="currentColor"
                  d="M10.5 3a7.5 7.5 0 0 1 5.927 12.134l3.72 3.72a1 1 0 0 1-1.414 1.414l-3.72-3.72A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z"
                />
              </svg>
            </span>
          </label>
          <button type="button" className="btn btn-outline" onClick={downloadMenu}>
            <svg className="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                fill="currentColor"
                d="M12 3a1 1 0 0 1 1 1v9.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L11 13.586V4a1 1 0 0 1 1-1Zm-7 14a1 1 0 0 1 1 1v1h12v-1a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z"
              />
            </svg>
            Download menu
          </button>
        </div>

        <div className="wrap menu-layout">
          <aside className="menu-side-nav" aria-label="Menu categories">
            <div ref={sideNavRef} className="menu-side-nav-inner">
              <div className="menu-side-nav-label">Categories</div>
              <label className="menu-search menu-side-search">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search menu…"
                  aria-label="Search the menu"
                />
                {query ? (
                  <button type="button" className="menu-search-clear" onClick={() => setQuery("")}>
                    Clear
                  </button>
                ) : null}
                <span className="menu-search-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" focusable="false">
                    <path
                      fill="currentColor"
                      d="M10.5 3a7.5 7.5 0 0 1 5.927 12.134l3.72 3.72a1 1 0 0 1-1.414 1.414l-3.72-3.72A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z"
                    />
                  </svg>
                </span>
              </label>
              <nav className="menu-side-nav-list">
                {navItems
                  .filter((item) => visibleIds.has(item.id))
                  .map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`menu-side-nav-link${activeId === item.id ? " is-active" : ""}`}
                      onClick={() => scrollToSection(item.id)}
                    >
                      <span>{item.title}</span>
                      {activeId === item.id ? (
                        <svg
                          className="menu-side-nav-arrow"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path
                            fill="currentColor"
                            d="M9.293 5.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 1 1-1.414-1.414L14.586 12 9.293 6.707a1 1 0 0 1 0-1.414Z"
                          />
                        </svg>
                      ) : null}
                    </button>
                  ))}
              </nav>
              <button type="button" className="btn btn-outline menu-side-download" onClick={downloadMenu}>
                <svg className="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    fill="currentColor"
                    d="M12 3a1 1 0 0 1 1 1v9.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L11 13.586V4a1 1 0 0 1 1-1Zm-7 14a1 1 0 0 1 1 1v1h12v-1a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z"
                  />
                </svg>
                Download menu
              </button>
              <a
                className="btn btn-green menu-side-order"
                href={ORDER_URL}
                target="_blank"
                rel="noreferrer"
              >
                Order online
              </a>
            </div>
          </aside>

          <div className="menu-main">
            {visibleSections.length === 0 ? (
              <div className="menu-empty">
                <div className="display menu-empty-title">Nothing matches “{query}”</div>
                <p>
                  Try another word, or{" "}
                  <button type="button" className="menu-empty-clear" onClick={() => setQuery("")}>
                    see the full menu
                  </button>
                  .
                </p>
              </div>
            ) : (
              visibleSections.map((section) => (
                <MenuSectionCard key={section.title} section={section} />
              ))
            )}

            <div className="menu-closing">
              <div className="display menu-closing-title">Ask about our current specials!</div>
              <div className="menu-closing-note">Ask your server about our dessert options</div>
              <Link href={ROUTES.drinks} className="menu-closing-drinks">
                <span className="menu-closing-drinks-media" aria-hidden="true">
                  <img src="/assets/web/bloody-bar.jpg" alt="Weekend Bloody Mary bar" loading="lazy" decoding="async" />
                </span>
                <span className="menu-closing-drinks-copy">
                  <span className="menu-closing-drinks-eyebrow">From the bar</span>
                  <span className="display menu-closing-drinks-title">Cocktails &amp; Spirits</span>
                  <span className="menu-closing-drinks-lead">
                    Bloody Marys, craft taps, margaritas, bourbon, and dirty sodas.
                  </span>
                </span>
                <span className="menu-closing-drinks-action">View drinks →</span>
              </Link>
              <div className="menu-closing-memorial">
                • This menu is in honor &amp; loving memory of Hayden Beach •
              </div>
              <p className="menu-closing-legal">
                Prices do not include sales tax. Unfortunately, we do not accept checks. Consuming
                raw or undercooked meat, poultry, seafood, shellfish, or eggs may increase your risk
                of foodborne illness.
              </p>
            </div>
          </div>
        </div>

      </section>
    </>
  );
}
