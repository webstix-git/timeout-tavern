import { MAPS_URL, ORDER_URL, ROUTES } from "@/data/content";

export type FaqAnswerPart =
  | { type: "text"; value: string }
  | { type: "link"; href: string; label: string; external?: boolean };

export type FaqItem = {
  q: string;
  /** Plain-text answer for search/schema. */
  a: string;
  /** Optional rich answer with links for the UI. */
  parts?: FaqAnswerPart[];
};

export type FaqCategory = {
  id: string;
  title: string;
  lead?: string;
  items: FaqItem[];
};

function plainFromParts(parts: FaqAnswerPart[]): string {
  return parts.map((p) => (p.type === "text" ? p.value : p.label)).join("");
}

function faq(q: string, parts: FaqAnswerPart[]): FaqItem {
  return { q, a: plainFromParts(parts), parts };
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "visit",
    title: "Hours, location & visiting",
    lead: "When we’re open, where to find us, and what to expect when you walk in.",
    items: [
      faq("What are your hours?", [
        {
          type: "text",
          value:
            "We're open every day at 11 AM. Kitchen and bar stay busy into the night - call ",
        },
        { type: "link", href: "tel:5078954239", label: "507-895-4239" },
        { type: "text", value: " if you want to confirm for a late visit." },
      ]),
      faq("Where are you located?", [
        {
          type: "text",
          value:
            "444 N Chestnut St., La Crescent, MN 55947. We're easy to find on the north side of town - grab directions from the ",
        },
        { type: "link", href: ROUTES.contact, label: "Contact" },
        { type: "text", value: " page or " },
        { type: "link", href: MAPS_URL, label: "Google Maps", external: true },
        { type: "text", value: "." },
      ]),
      faq("Is TimeOut family friendly?", [
        {
          type: "text",
          value:
            "Yes. We've got a kids menu, Spring Grove Sodas, sports on the TVs, and room for the whole crew - from date night to big groups. Browse the ",
        },
        { type: "link", href: ROUTES.menu, label: "Menus" },
        { type: "text", value: " for options." },
      ]),
      faq("Do you have outdoor seating or volleyball?", [
        {
          type: "text",
          value:
            "When the weather cooperates, enjoy the patio and rooftop patio. Sand volleyball leagues run on weeknights during the summer. Learn more on ",
        },
        { type: "link", href: ROUTES.aboutus, label: "About Us" },
        { type: "text", value: "." },
      ]),
    ],
  },
  {
    id: "ordering",
    title: "Menus, ordering & specials",
    lead: "Dine-in, carry-out, online pickup, and what’s on special this week.",
    items: [
      faq("Do you take online orders?", [
        { type: "text", value: "Yes. You can " },
        {
          type: "link",
          href: ORDER_URL,
          label: "order online for pickup through Toast",
          external: true,
        },
        {
          type: "text",
          value:
            ", or call the tavern. Large group and catering orders are best started with a quick ",
        },
        { type: "link", href: ROUTES.contact, label: "inquiry" },
        { type: "text", value: " or phone call." },
      ]),
      faq("Do you have happy hour specials?", [
        { type: "text", value: "Yes. Check the " },
        { type: "link", href: ROUTES.specials, label: "Happy Hour Specials" },
        {
          type: "text",
          value:
            " page for the weekly deals - including drink specials and rotating food deals throughout the week.",
        },
      ]),
      faq("Can I buy a gift card?", [
        {
          type: "text",
          value:
            "Yes. Gift cards are available for birthdays, holidays, or anytime someone deserves a night out at the tavern. See the ",
        },
        { type: "link", href: ROUTES.gifts, label: "Gift Cards" },
        { type: "text", value: " page for details." },
      ]),
    ],
  },
  {
    id: "events",
    title: "Events, dining room & catering",
    lead: "Private parties, corporate gatherings, and large-group pickup orders.",
    items: [
      faq("Can I book a private party or the back dining room?", [
        {
          type: "text",
          value:
            "Yes. The back dining room works for birthdays, showers, team parties and corporate gatherings. Send an inquiry through ",
        },
        { type: "link", href: ROUTES.contact, label: "Contact Us" },
        {
          type: "text",
          value: " with your date and headcount, or call us to lock it in. See ",
        },
        { type: "link", href: ROUTES.backroomParty, label: "Private Backroom Party" },
        { type: "text", value: " and " },
        { type: "link", href: ROUTES.dining, label: "Private Dining Rooms" },
        { type: "text", value: " for more." },
      ]),
      faq("Do you offer catering?", [
        {
          type: "text",
          value:
            "We handle large group pickup orders and catering - wings, flatbreads, broasted chicken and more. Tell us your date, headcount and what you're craving on our ",
        },
        { type: "link", href: ROUTES.catering, label: "Catering" },
        { type: "text", value: " page or through " },
        { type: "link", href: ROUTES.contact, label: "Contact Us" },
        { type: "text", value: " and we'll help plan the pickup." },
      ]),
    ],
  },
  {
    id: "contact",
    title: "Getting in touch",
    items: [
      faq("How do I get in touch?", [
        { type: "text", value: "Call " },
        { type: "link", href: "tel:5078954239", label: "507-895-4239" },
        { type: "text", value: ", email " },
        {
          type: "link",
          href: "mailto:hailey@schmittystimeout.com",
          label: "hailey@schmittystimeout.com",
        },
        { type: "text", value: ", or send a note through the " },
        { type: "link", href: ROUTES.contact, label: "Contact" },
        {
          type: "text",
          value: " page. We're happy to help with menus, events, catering and more.",
        },
      ]),
    ],
  },
];

/** Flat list for homepage accordion and schema helpers. */
export const FAQ_PAGE_ITEMS: FaqItem[] = FAQ_CATEGORIES.flatMap((c) => c.items);

/** Shorter set for the homepage FAQ section. */
export const HOME_FAQS: FaqItem[] = [
  FAQ_PAGE_ITEMS[0],
  FAQ_PAGE_ITEMS[4],
  FAQ_PAGE_ITEMS[6],
  FAQ_PAGE_ITEMS[7],
  FAQ_PAGE_ITEMS[2],
  FAQ_PAGE_ITEMS[1],
];
