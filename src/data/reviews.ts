import { MAPS_URL } from "@/data/content";

/** Aggregate stats from the public Google Business Profile. */
export const GOOGLE_REVIEWS = {
  rating: 4.6,
  count: 680,
  label: "Google reviews",
  mapsUrl: MAPS_URL,
  writeUrl: MAPS_URL,
} as const;

export type GoogleReview = {
  name: string;
  rating: number;
  text: string;
  when: string;
};

/** Featured public Google reviews shown on the site. */
export const FEATURED_REVIEWS: GoogleReview[] = [
  {
    name: "Michelle H.",
    rating: 5,
    when: "Google review",
    text: "Great atmosphere and customer service. Recommend for lunch, drinks or dinner. The Billy Cheesesteak cauliflower flatbread was delicious.",
  },
  {
    name: "Rachel O.",
    rating: 5,
    when: "Google review",
    text: "We ordered takeout — wraps, coleslaw, sweet potato fries, and kids food. Everything was hot and tasted great. Friendly when we picked up.",
  },
  {
    name: "Jesse C.",
    rating: 5,
    when: "Google review",
    text: "First time here and I absolutely loved it. Comfortable atmosphere, attentive staff, and Tim behind the bar made sure everyone was taken care of.",
  },
  {
    name: "Michael B.",
    rating: 5,
    when: "Google review",
    text: "Super cool bar. The waitresses and bartenders are awesome, and the food is perfect tavern food.",
  },
];
