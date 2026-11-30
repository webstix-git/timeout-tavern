import { NAV_LABELS, ROUTES } from "@/data/content";

export type IndexLink = {
  label: string;
  href: string;
  blurb?: string;
};

export type IndexGroup = {
  title: string;
  links: IndexLink[];
};

/** Main site pages only — used by Sitemap and 404 (no policies/tools). */
export const SITEMAP_GROUPS: IndexGroup[] = [
  {
    title: "Pages",
    links: [
      { label: NAV_LABELS.home, href: ROUTES.home },
      { label: NAV_LABELS.aboutus, href: ROUTES.aboutus },
      { label: NAV_LABELS.about, href: ROUTES.about },
      { label: NAV_LABELS.contact, href: ROUTES.contact },
      { label: NAV_LABELS.gifts, href: ROUTES.gifts },
      { label: NAV_LABELS.faq, href: ROUTES.faq },
      { label: NAV_LABELS.reviews, href: ROUTES.reviews },
    ],
  },
  {
    title: "Eat & drink",
    links: [
      { label: NAV_LABELS.menu, href: ROUTES.menu },
      { label: NAV_LABELS.lunch, href: ROUTES.lunch },
      { label: NAV_LABELS.dinner, href: ROUTES.dinner },
      { label: NAV_LABELS.drinks, href: ROUTES.drinks },
      { label: NAV_LABELS.specials, href: ROUTES.specials },
    ],
  },
  {
    title: "Gatherings",
    links: [
      { label: NAV_LABELS.events, href: ROUTES.events },
      { label: NAV_LABELS.dining, href: ROUTES.dining },
      { label: NAV_LABELS.corporate, href: ROUTES.corporate },
      { label: NAV_LABELS.catering, href: ROUTES.catering },
    ],
  },
];

/** Alias for 404 so that page never pulls policy/tool links. */
export const NOT_FOUND_GROUPS = SITEMAP_GROUPS;

export const SERVICE_INDEX_GROUPS: IndexGroup[] = [
  {
    title: "Eat & drink",
    links: [
      {
        label: NAV_LABELS.menu,
        href: ROUTES.menu,
        blurb: "The full food menu, from wings and flatbreads to burgers and broasted chicken.",
      },
      {
        label: NAV_LABELS.lunch,
        href: ROUTES.lunch,
        blurb: "Lunch favorites ready for dine-in or carry-out.",
      },
      {
        label: NAV_LABELS.dinner,
        href: ROUTES.dinner,
        blurb: "Dinner plates, specials and tavern staples after 11 AM every day.",
      },
      {
        label: NAV_LABELS.drinks,
        href: ROUTES.drinks,
        blurb: "Craft taps, cocktails, margaritas, dirty sodas and more.",
      },
      {
        label: NAV_LABELS.specials,
        href: ROUTES.specials,
        blurb: "Happy hour deals and the weekly specials calendar.",
      },
    ],
  },
  {
    title: "Gatherings",
    links: [
      {
        label: NAV_LABELS.events,
        href: ROUTES.events,
        blurb: "Birthdays, showers, team parties and private gatherings.",
      },
      {
        label: NAV_LABELS.dining,
        href: ROUTES.dining,
        blurb: "Book the back dining room for a private meal.",
      },
      {
        label: NAV_LABELS.corporate,
        href: ROUTES.corporate,
        blurb: "Team lunches, client dinners and after-work gatherings.",
      },
      {
        label: NAV_LABELS.catering,
        href: ROUTES.catering,
        blurb: "Large group pickup orders and catering for the office or family.",
      },
    ],
  },
  {
    title: "Visit & give",
    links: [
      {
        label: NAV_LABELS.aboutus,
        href: ROUTES.aboutus,
        blurb: "Who we are, what we offer and why locals keep coming back.",
      },
      {
        label: NAV_LABELS.about,
        href: ROUTES.about,
        blurb: "The story behind Schmitty's TimeOut Tavern.",
      },
      {
        label: NAV_LABELS.gifts,
        href: ROUTES.gifts,
        blurb: "Gift cards for birthdays, holidays or a night out.",
      },
      {
        label: NAV_LABELS.contact,
        href: ROUTES.contact,
        blurb: "Call, email or send a note. Open every day at 11 AM.",
      },
      {
        label: NAV_LABELS.reviews,
        href: ROUTES.reviews,
        blurb: "Real Google reviews from guests who dined with us.",
      },
    ],
  },
];
