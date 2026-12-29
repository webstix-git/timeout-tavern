import type { Metadata } from "next";
import { Suspense } from "react";
import JsonLd from "@/components/JsonLd";
import MenuView from "@/components/MenuView";
import { ROUTES } from "@/data/content";
import { menuJsonLd, webPageJsonLd } from "@/lib/schema";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.menu);

export default function MenuPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: PAGE_SEO.menu.path,
          name: `${PAGE_SEO.menu.title} | TimeOut Tavern`,
          description: PAGE_SEO.menu.description,
        })}
      />
      <JsonLd data={menuJsonLd()} />
      <Suspense fallback={<div className="wrap section">Loading menu…</div>}>
        <MenuView
          links={[
            { href: ROUTES.drinks, label: "Cocktails & Spirits" },
            { href: ROUTES.specials, label: "Happy Hour Specials" },
          ]}
        />
      </Suspense>
    </>
  );
}
