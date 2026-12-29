import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GiftCards from "@/components/GiftCards";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.gifts);

export default function GiftsPage() {
  return (
    <>
      <PageHero
        img="/assets/web/merch.jpg"
        alt="TimeOut Tavern gift cards and merch"
        eyebrow="Give the gift of TimeOut"
        title="Gift Cards"
        lead="Perfect for birthdays, holidays, or anytime someone deserves a night out at the tavern."
      />
      <GiftCards />
    </>
  );
}
