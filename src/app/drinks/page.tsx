import type { Metadata } from "next";
import DrinksPageView from "@/components/DrinksPageView";
import JsonLd from "@/components/JsonLd";
import { webPageJsonLd } from "@/lib/schema";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.drinks);

export default function DrinksPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: PAGE_SEO.drinks.path,
          name: `${PAGE_SEO.drinks.title} | TimeOut Tavern`,
          description: PAGE_SEO.drinks.description,
        })}
      />
      <DrinksPageView />
    </>
  );
}
