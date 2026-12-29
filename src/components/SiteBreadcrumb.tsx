"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { NAV_GROUPS, NAV_LABELS, ROUTES, type RouteKey } from "@/data/content";
import { SITE_URL } from "@/lib/seo";

type Crumb = { href: string; label: string };

const PATH_TO_KEY = Object.fromEntries(
  (Object.keys(ROUTES) as RouteKey[]).map((key) => [ROUTES[key], key]),
) as Record<string, RouteKey>;

function crumbsFor(pathname: string): Crumb[] | null {
  if (!pathname || pathname === "/" || pathname === "/home-1") return null;

  const key = PATH_TO_KEY[pathname];
  if (!key) {
    return [
      { href: ROUTES.home, label: NAV_LABELS.home },
      { href: pathname, label: pathname.replace(/^\//, "").replace(/-/g, " ") },
    ];
  }

  const crumbs: Crumb[] = [{ href: ROUTES.home, label: NAV_LABELS.home }];
  const group = NAV_GROUPS.find((g) => g.kids.includes(key) || g.key === key);

  if (group && group.kids.length > 0) {
    const parentHref = ROUTES[group.key];
    if (parentHref !== pathname) {
      crumbs.push({ href: parentHref, label: group.label });
    }
  }

  if (key === "thankYou") {
    crumbs.push({ href: ROUTES.contact, label: NAV_LABELS.contact });
  }

  crumbs.push({ href: ROUTES[key], label: NAV_LABELS[key] });
  return crumbs;
}

export default function SiteBreadcrumb() {
  const pathname = usePathname();
  const crumbs = crumbsFor(pathname);

  if (!crumbs || crumbs.length < 2) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: crumb.href === "/" ? SITE_URL : `${SITE_URL}${crumb.href}`,
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav className="site-breadcrumb" aria-label="Breadcrumb">
        <div className="wrap site-breadcrumb-inner">
          <ol className="site-breadcrumb-list">
            {crumbs.map((crumb, index) => {
              const last = index === crumbs.length - 1;
              return (
                <li key={`${crumb.href}-${crumb.label}`} className="site-breadcrumb-item">
                  {last ? (
                    <span aria-current="page">{crumb.label}</span>
                  ) : (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}
