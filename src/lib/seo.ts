import type { Metadata } from "next";

export const SITE_URL = "https://www.schmittystimeout.com";
export const SITE_NAME = "TimeOut Tavern";
export const SITE_LEGAL_NAME = "Schmitty's TimeOut Tavern";
export const OG_IMAGE = "/assets/og/og-default.jpg";
export const OG_IMAGE_ALT = "TimeOut Tavern storefront in La Crescent, Minnesota";

export const HOME_TITLE = "TimeOut Tavern | Bar & Grill in La Crescent, MN";
export const HOME_DESCRIPTION =
  "Local bar and grill in La Crescent, Minnesota. Award-winning wings, craft beer, signature cocktails, and sports on every TV. Open every day at 11 AM.";

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  index?: boolean;
};

export function absoluteUrl(path: string) {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  index = true,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}

export const PAGE_SEO = {
  home: {
    path: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  about: {
    path: "/about",
    title: "About Us",
    description:
      "Learn about TimeOut Tavern in La Crescent, MN. Sports on every TV, patio seating, volleyball, craft beer, and a welcoming bar and grill for every group.",
  },
  ourStory: {
    path: "/our-story",
    title: "Our Story",
    description:
      "The story of Schmitty's TimeOut Tavern in La Crescent, MN. Serving locals since 2014 with homemade sauces, Minnesota sports, and a family atmosphere.",
  },
  menu: {
    path: "/menu",
    title: "Lunch & Dinner Menu",
    description:
      "View the TimeOut Tavern menu in La Crescent, MN. Wings, burgers, flatbreads, homemade rolls, broasted chicken, salads, and more, served daily from 11 AM.",
  },
  drinks: {
    path: "/drinks",
    title: "Cocktails & Spirits",
    description:
      "Explore drinks at TimeOut Tavern in La Crescent, MN. Craft taps, margaritas, Old Fashioneds, bourbon, dirty sodas, and a weekend Bloody Mary bar.",
  },
  specials: {
    path: "/specials",
    title: "Happy Hour & Daily Specials",
    description:
      "See happy hour and daily specials at TimeOut Tavern in La Crescent, MN. Weekday deals from 4 to 6 PM plus Burger Monday, Taco Tuesday, Wing Wednesday, and more.",
  },
  backroom: {
    path: "/private-backroom-party",
    title: "Private Backroom Party",
    description:
      "Book the private backroom at TimeOut Tavern in La Crescent, MN for birthdays, showers, team parties, and corporate gatherings of any size.",
  },
  dining: {
    path: "/dining",
    title: "Private Dining Rooms",
    description:
      "Reserve the back dining room at TimeOut Tavern in La Crescent, MN for birthdays, showers, team meals, and family gatherings with the full tavern menu.",
  },
  catering: {
    path: "/catering",
    title: "Large Group Take Out",
    description:
      "Order large group take out from TimeOut Tavern in La Crescent, MN. Wings, broasted chicken, pizzas, and shareable trays packed for pickup.",
  },
  contact: {
    path: "/contact",
    title: "Contact Us",
    description:
      "Contact TimeOut Tavern at 444 N Chestnut St., La Crescent, MN. Call 507-895-4239, send a note, or get directions. Open every day at 11 AM.",
  },
  gifts: {
    path: "/gifts",
    title: "Gift Cards",
    description:
      "Buy TimeOut Tavern gift cards for birthdays, holidays, or a night out in La Crescent, MN. Good for food and drinks, dine-in or carry-out.",
  },
  faq: {
    path: "/faq",
    title: "FAQs",
    description:
      "Answers about TimeOut Tavern in La Crescent, MN: hours, location, online ordering, happy hour, private events, catering, and gift cards.",
  },
  reviews: {
    path: "/reviews",
    title: "Google Reviews",
    description:
      "Read Google reviews from guests at TimeOut Tavern in La Crescent, MN, including notes on food, service, wings, and atmosphere.",
  },
  sitemap: {
    path: "/sitemap",
    title: "Sitemap",
    description:
      "Browse every page on the TimeOut Tavern website, including menus, gatherings, about, reviews, FAQs, and contact.",
  },
  serviceIndex: {
    path: "/service-index",
    title: "Service Index",
    description:
      "Menus, drinks, happy hour, private events, catering, sports, and how to visit Schmitty's TimeOut Tavern in La Crescent, MN. Open every day at 11 AM.",
  },
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "How Schmitty's TimeOut Tavern collects, uses, and protects the information you share when you visit or contact us.",
  },
  aiPolicy: {
    path: "/ai-policy",
    title: "AI Policy",
    description:
      "How Schmitty's TimeOut Tavern uses, and does not use, artificial intelligence on our website and in our operations.",
  },
  thankYou: {
    path: "/thank-you",
    title: "Thank You",
    description: "Thanks for reaching out to TimeOut Tavern. We will get back to you soon.",
    index: false,
  },
  home1: {
    path: "/home-1",
    title: "Homepage Draft",
    description: "Internal homepage draft for TimeOut Tavern.",
    index: false,
  },
} as const satisfies Record<string, PageSeo>;

export const INDEXABLE_PATHS = (Object.values(PAGE_SEO) as PageSeo[])
  .filter((page) => page.index !== false)
  .map((page) => page.path);
