"use client";

import Script from "next/script";

/** Loads Elfsight only when a Google Reviews widget ID is configured. */
export default function ElfsightLoader() {
  const widgetId = process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_WIDGET_ID;
  if (!widgetId) return null;

  return (
    <Script
      src="https://static.elfsight.com/platform/platform.js"
      strategy="lazyOnload"
      async
    />
  );
}
