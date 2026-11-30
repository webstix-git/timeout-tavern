import { ADDRESS, NAV_LABELS, ORDER_URL, ROUTES } from "@/data/content";
import { FAQ_PAGE_ITEMS, type FaqItem } from "@/data/faqs";

/** Business facts for the Service Index (and JSON-LD). Site-sourced only. */
export const SERVICE_INDEX_META = {
  businessName: "Schmitty’s TimeOut Tavern",
  alsoKnownAs: ["TimeOut Tavern", "Schmitty's TimeOut"],
  businessType: "Local bar & grill / sports tavern",
  established: "2014",
  location: ADDRESS.line,
  city: "La Crescent",
  region: "MN",
  postalCode: "55947",
  country: "US",
  phoneDisplay: "(507) 895-4239",
  phoneTel: "5078954239",
  email: "hailey@schmittystimeout.com",
  hoursSummary: "Open every day at 11 AM",
  orderOnline: ORDER_URL,
} as const;

export type VisitFact = {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

export const VISIT_FACTS: VisitFact[] = [
  {
    label: "Location",
    value: ADDRESS.line,
    href: undefined, // filled in page with MAPS_URL
  },
  {
    label: "Phone",
    value: SERVICE_INDEX_META.phoneDisplay,
    href: `tel:${SERVICE_INDEX_META.phoneTel}`,
  },
  {
    label: "Email",
    value: SERVICE_INDEX_META.email,
    href: `mailto:${SERVICE_INDEX_META.email}`,
  },
  {
    label: "Hours",
    value: SERVICE_INDEX_META.hoursSummary,
  },
  {
    label: "Dining",
    value: "Dine-in & carry-out",
  },
  {
    label: "Order online",
    value: "Pickup through Toast",
    href: ORDER_URL,
    external: true,
  },
];

export type OfferItem = {
  title: string;
  text: string;
  href: string;
  cta: string;
  img: string;
  alt: string;
};

/** Featured offerings: concise, customer-facing. */
export const OFFER_ITEMS: OfferItem[] = [
  {
    title: "Menus",
    text: "Wings, flatbreads, burgers, homemade rolls, broasted chicken, salads, and a kids menu. Lunch and dinner from 11 AM.",
    href: ROUTES.menu,
    cta: "View the menu",
    img: "/assets/wings-feature.jpg",
    alt: "Award-winning wings at TimeOut Tavern",
  },
  {
    title: "Drinks & bar",
    text: "About 10 craft taps, margaritas, Old Fashioneds, dirty sodas, and a weekend Bloody Mary bar Saturdays and Sundays 11 AM-2 PM.",
    href: ROUTES.drinks,
    cta: "Explore drinks",
    img: "/assets/web/margs.jpg",
    alt: "Margaritas at the bar",
  },
  {
    title: "Happy hour & specials",
    text: "Monday-Friday 4-6 PM happy hour, plus daily deals like Burger Monday, Taco Tuesday, and Wing Wednesday.",
    href: ROUTES.specials,
    cta: "See this week’s deals",
    img: "/assets/web/burger.jpg",
    alt: "Burger Monday special",
  },
  {
    title: "Gift cards",
    text: "Good for food and drinks, dine-in or carry-out. Buy online or pick one up at the bar after 11 AM.",
    href: ROUTES.gifts,
    cta: "Gift cards",
    img: "/assets/web/bloody-bar.jpg",
    alt: "TimeOut Tavern drinks",
  },
];

export type GatherItem = {
  title: string;
  text: string;
  href: string;
  cta: string;
  img: string;
  alt: string;
};

export const GATHER_ITEMS: GatherItem[] = [
  {
    title: "Private events",
    text: "Birthdays, showers, anniversaries, graduations, and team parties. Fit for big or small.",
    href: ROUTES.events,
    cta: "Plan an event",
    img: "/assets/web/store/dining-room.jpg",
    alt: "Private dining room at TimeOut Tavern",
  },
  {
    title: "Back dining room",
    text: "A room of your own for the gathering. Share your date and headcount and we’ll help lock it in.",
    href: ROUTES.dining,
    cta: "See the room",
    img: "/assets/web/store/interior-mural.jpg",
    alt: "TimeOut Tavern interior",
  },
  {
    title: "Corporate gatherings",
    text: "Team lunches, after-work get-togethers, and client dinners. Work hard, take a TimeOut.",
    href: ROUTES.corporate,
    cta: "Plan corporate",
    img: "/assets/web/razmataz.jpg",
    alt: "Cocktails for a corporate gathering",
  },
  {
    title: "Catering pickup",
    text: "Large-group orders of wings, flatbreads, broasted chicken, salads, tacos, and nachos, ready to pick up.",
    href: ROUTES.catering,
    cta: "View catering",
    img: "/assets/web/broasted-tray.jpg",
    alt: "Broasted chicken catering tray",
  },
];

export type ExperienceItem = {
  title: string;
  text: string;
  img: string;
  alt: string;
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    title: "Sports on every TV",
    text: "A staple for Minnesota sports, with Barstool Bingo during Vikings games.",
    img: "/assets/web/store/interior-mural.jpg",
    alt: "Sports tavern atmosphere",
  },
  {
    title: "Patio & rooftop",
    text: "Outdoor seating when the weather cooperates, including the patio and rooftop patio.",
    img: "/assets/hero-patio.jpg",
    alt: "TimeOut Tavern patio",
  },
  {
    title: "Sand volleyball",
    text: "Leagues every weeknight during the summer.",
    img: "/assets/web/lifestyle/busch-apple-volleyball.jpg",
    alt: "Sand volleyball at TimeOut Tavern",
  },
  {
    title: "Bingo & meat raffles",
    text: "Seasonal fun in the fall and winter.",
    img: "/assets/web/store/dining-room.jpg",
    alt: "TimeOut dining room for gatherings",
  },
  {
    title: "Family friendly",
    text: "Kids menu, Spring Grove Sodas, and room for the whole crew.",
    img: "/assets/web/store/exterior.jpg",
    alt: "TimeOut Tavern exterior in La Crescent",
  },
  {
    title: "Craft taps & cocktails",
    text: "Rotating Minnesota-area beers, margaritas, bourbon, and patio pours.",
    img: "/assets/web/blueberry-beer.jpg",
    alt: "Craft beer pour",
  },
];

/** Customer FAQs for this page, from site FAQ content. */
export const SERVICE_INDEX_FAQS: FaqItem[] = FAQ_PAGE_ITEMS;

export const OFFER_QUICK_LINKS = [
  { label: NAV_LABELS.menu, href: ROUTES.menu },
  { label: NAV_LABELS.lunch, href: ROUTES.lunch },
  { label: NAV_LABELS.dinner, href: ROUTES.dinner },
  { label: NAV_LABELS.drinks, href: ROUTES.drinks },
  { label: NAV_LABELS.specials, href: ROUTES.specials },
  { label: NAV_LABELS.events, href: ROUTES.events },
  { label: NAV_LABELS.dining, href: ROUTES.dining },
  { label: NAV_LABELS.corporate, href: ROUTES.corporate },
  { label: NAV_LABELS.catering, href: ROUTES.catering },
  { label: NAV_LABELS.gifts, href: ROUTES.gifts },
  { label: NAV_LABELS.contact, href: ROUTES.contact },
  { label: NAV_LABELS.faq, href: ROUTES.faq },
] as const;
