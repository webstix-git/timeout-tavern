import type { Metadata } from "next";
import IndexGroups from "@/components/IndexGroups";
import PageHero from "@/components/PageHero";
import { STORE } from "@/data/content";
import { SITEMAP_GROUPS } from "@/data/siteIndex";

export const metadata: Metadata = {
  title: "Sitemap",
  description:
    "A full list of every page on the TimeOut Tavern website — menus, gatherings, about, contact, and more.",
};

export default function SitemapPage() {
  return (
    <div className="util-page">
      <PageHero
        img={STORE.exteriorAngle}
        alt="TimeOut Tavern exterior"
        eyebrow="Find your way"
        title="Sitemap"
        lead="Every page on the site, grouped and ready to browse."
      />

      <section className="index-page section">
        <div className="wrap index-groups-simple">
          <IndexGroups groups={SITEMAP_GROUPS} variant="simple" />
        </div>
      </section>
    </div>
  );
}
