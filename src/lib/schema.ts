import {
  ADDRESS,
  FACEBOOK_URL,
  ORDER_URL,
} from "@/data/content";
import { HOME_DESCRIPTION, SITE_LEGAL_NAME, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";

export const BUSINESS_ID = `${SITE_URL}/#tavern`;

export function restaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["BarOrPub", "Restaurant"],
        "@id": BUSINESS_ID,
        name: SITE_LEGAL_NAME,
        alternateName: [SITE_NAME, "Schmitty's TimeOut"],
        description: HOME_DESCRIPTION,
        url: SITE_URL,
        telephone: "507-895-4239",
        email: "hailey@schmittystimeout.com",
        image: `${SITE_URL}/assets/og/og-default.jpg`,
        logo: `${SITE_URL}/assets/logo-circle.png`,
        foundingDate: "2014",
        servesCuisine: ["American", "Bar food", "Wings"],
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: ADDRESS.street,
          addressLocality: "La Crescent",
          addressRegion: "MN",
          postalCode: "55947",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 43.83421498,
          longitude: -91.30192886,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "11:00",
        },
        menu: `${SITE_URL}/menu`,
        acceptsReservations: false,
        sameAs: [FACEBOOK_URL, "https://www.instagram.com/schmitty_timeout"],
        potentialAction: {
          "@type": "OrderAction",
          target: ORDER_URL,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: HOME_DESCRIPTION,
        publisher: { "@id": BUSINESS_ID },
        inLanguage: "en-US",
      },
    ],
  };
}

export function webPageJsonLd({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": BUSINESS_ID },
    inLanguage: "en-US",
  };
}

export function menuJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITE_URL}/menu#menu`,
    name: "TimeOut Tavern Lunch and Dinner Menu",
    url: `${SITE_URL}/menu`,
    inLanguage: "en-US",
    hasMenuSection: [
      "Starters",
      "Rolls",
      "Signature Wings",
      "Favorites",
      "Flatbreads",
      "Burgers",
      "Sandwiches",
      "Wraps",
      "Salads",
      "Broasted Chicken",
      "Kids",
      "Sides",
    ].map((name) => ({
      "@type": "MenuSection",
      name,
    })),
  };
}
