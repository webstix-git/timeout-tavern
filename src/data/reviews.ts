import { MAPS_URL } from "@/data/content";

/** Aggregate stats from the public Google Business Profile (verified Dec 28, 2026). */
export const GOOGLE_REVIEWS = {
  rating: 4.6,
  count: 688,
  label: "Google reviews",
  mapsUrl: MAPS_URL,
  writeUrl: MAPS_URL,
} as const;

export type GoogleReview = {
  name: string;
  rating: number;
  /** Empty string = star-only Google review (no written comment). */
  text: string;
  when: string;
};

function cleanReviewText(text: string) {
  return text
    .replace(/^(Dine in|Takeaway|Takeout|Dinner|Lunch|Breakfast)\s*\|\s*/i, "")
    .replace(/^\$\d+[–-]\d+\s*/i, "")
    .replace(/\s*Food:\s*\d\/5.*$/i, "")
    .replace(/\s*Service:\s*\d\/5.*$/i, "")
    .replace(/\s*Atmosphere:\s*\d\/5.*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Excerpt for equal-height homepage cards. */
export function reviewExcerpt(text: string, max = 168) {
  const clean = cleanReviewText(text);
  if (!clean) return "";
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max);
  const lastSpace = sliced.lastIndexOf(" ");
  const base = lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced;
  return `${base.replace(/[.,;:!?-]*$/, "")}…`;
}

/**
 * Real Google reviews in Newest order (public listing, Dec 28, 2026).
 * Includes star-only posts and written comments — nothing skipped in order.
 * Guest-authored; not AI-generated.
 */
export const ALL_GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Terrie Parpart",
    rating: 5,
    when: "Edited a week ago",
    text: "I had lunch here Again because the food is Always delicious! They have a new menu now. Great additions! Amazing staff who are friendly, knowledgeable of menu, and great service!! I'll be back of course! Thank you to everyone, Chefs, bartenders, and servers! Keep.up the Awesome work!! 👌 🤗😉",
  },
  { name: "Richard Frick", rating: 5, when: "2 weeks ago", text: "" },
  { name: "Chad Crowley", rating: 4, when: "Edited 2 weeks ago", text: "" },
  {
    name: "Paul Molling",
    rating: 5,
    when: "Edited 3 weeks ago",
    text: "Awesome! Shelly is the bomb!!!",
  },
  { name: "MICHAEL T. Bluske", rating: 5, when: "a month ago", text: "" },
  {
    name: "Jeanne Zibrowski",
    rating: 2,
    when: "a month ago",
    text: "We ordered 2 flatbreads to go. Sat at bar with a drink while we waited. Bartender brings out one flatbread. Told her we ordered two. She grabs her order and says that this is the order and brings it over. Never apologizes. Says she will put in another order and it will take 20 minutes. I ask if they can keep the first order warm while we wait. She took it back but wasn’t warm when we got home. They also charged us for having the sauce on the side! She tried to blame us for her not taking our order correctly and never apologized. Poor customer service reflects badly for a business.",
  },
  { name: "Tristan Stenslien", rating: 5, when: "a month ago", text: "" },
  {
    name: "Julie Steffens",
    rating: 5,
    when: "2 months ago",
    text: "Workers are awesome and good food and fun and warm atmosphere",
  },
  { name: "traci van veghel", rating: 5, when: "2 months ago", text: "" },
  { name: "Del Schreck", rating: 5, when: "2 months ago", text: "" },
  {
    name: "Amanda Manock",
    rating: 5,
    when: "3 months ago",
    text: "Great attitude from the waitress K and good food!! Great night out!!",
  },
  {
    name: "Shane Walsh",
    rating: 5,
    when: "3 months ago",
    text: "So I was early to USAC Gravel Nationals, and there were parents outside of the Hockey Barn, so I asked the local men where the best place a guy from out of state could grab a decent lunch/dinner that was local both in flavor and feel. They replied \"Time Out\" with gusto and nearly in Unison. So I went. Several times over the course of the week I was there. Food and service was amazing, and the entire menu is a win. 8 ate the whole thing.",
  },
  { name: "Ted Skemp", rating: 5, when: "3 months ago", text: "" },
  { name: "Rick Krueger", rating: 4, when: "3 months ago", text: "" },
  {
    name: "Wendy Kumpf",
    rating: 4,
    when: "3 months ago",
    text: "My burger was lackluster, it was thin and dry... that said everyone else had chicken and they loved it! The sweet potato fries were fantastic as well. I recommend getting their dirty soda options while they have them.",
  },
  { name: "Bonnie Bernacchi", rating: 5, when: "3 months ago", text: "" },
  {
    name: "Cory Schultz",
    rating: 5,
    when: "Edited 3 months ago",
    text: "No better wings then Schmitty's Timeout Tavern and the bloody mary bar is top notch!",
  },
  { name: "Dan Daley", rating: 4, when: "3 months ago", text: "" },
  {
    name: "Vann Barnette",
    rating: 1,
    when: "4 months ago",
    text: "Let me start by saying that I am NOT the kind of person to go online and leave bad reviews. This is only like my fifth or something Google review I’ve ever left, and all the others have been positive. All that to say, the fact that I am leaving a long negative review is pretty telling of how poor my fiancées and mine experience here was. We came here for dinner on a night where it was pretty busy, and it took us almost half an hour to be seated. Like I said, it was a busy night, so that was to be expected and is completely acceptable. What is not acceptable is the fact that for that entire half hour we were waiting, not one host/wait staff approached us to ask if we had been helped. For that entire half hour we were standing there, I watched three young ladies who were waitresses stand by the register on their phones and wave and make faces at a baby who was seated right by where we were standing (adorable kid, don’t know how they didn’t see us standing two feet from him). After twenty five minutes or so, I saw them whispering and looking at my fiance and myself, and still, no one came to seat us. After the twenty-seventh time a staff member walked past us without so much as glancing at us (yes, I counted, because I had nothing better to do), I finally stopped one of those three waitresses and asked what gives, too which she responded “oh, you haven’t been helped yet?” (as if she and the other wait staff had not seen us standing there for half an hour), after which she led us to a table that had been open the whole time we had been standing there. The only redeeming factor of our visit was that the gentleman behind the bar with the beard and long hair who ended up with waiting on us was very friendly and quick with service. Again, I had no problem with the wait time itself. It’s a busy night, I get that entirely and don’t have a single problem with it. But to walk past your guests twenty-seven times without so much as glancing at them, and to stand there on your phones while people are standing ten feet from you waiting to be helped? That’s beyond being busy— that’s just abysmal and inexcusable. We felt downright disrespected and unwelcome, and although my fiancee and I have enjoyed coming here in the past, this experience left such a poor taste in our mouths that we do not intend on returning.",
  },
  { name: "Dave Bollman", rating: 5, when: "4 months ago", text: "" },
  { name: "Brendan Rusch", rating: 5, when: "5 months ago", text: "" },
  { name: "Courtney Havertape", rating: 5, when: "5 months ago", text: "" },
  {
    name: "Taylor Sprain",
    rating: 5,
    when: "5 months ago",
    text: "Our waitress Kayla was AMAZING! She was so attentive and the food was great!",
  },
  {
    name: "Michelle Kromke",
    rating: 5,
    when: "5 months ago",
    text: "Our server Kayla was absolutely the best I have had in years!!! I cannot wait to come back just to see her!!",
  },
  { name: "Mike O'Flaherty", rating: 3, when: "Edited 5 months ago", text: "" },
  { name: "Jeff Yang", rating: 5, when: "5 months ago", text: "" },
  {
    name: "Nick Popoutsis",
    rating: 5,
    when: "5 months ago",
    text: "Nice all around place. First impression was good!",
  },
  {
    name: "Gregory Rediske",
    rating: 4,
    when: "6 months ago",
    text: "Good place for a beer and quick bite to eat.",
  },
  {
    name: "alex raupp",
    rating: 5,
    when: "6 months ago",
    text: "Food was amazing the place was pretty busy but we got our food pretty quick. Real nice atmosphere as well. If you love jalapeño poppers their jalapeño popper burger is where it’s at!",
  },
  {
    name: "Samantha Nicaragua",
    rating: 5,
    when: "6 months ago",
    text: "Visiting from Wisconsin with family food was AMAZING definitely coming back ♥️ jalapeño popper burger is delicious! Flat bread brisket is phenomenal! Wings EVERYTHING",
  },
  { name: "Luis Nicaragua", rating: 5, when: "6 months ago", text: "" },
  { name: "Garrett Ewing", rating: 5, when: "6 months ago", text: "" },
  { name: "Mktch9", rating: 5, when: "6 months ago", text: "" },
].map((review) => ({ ...review, text: cleanReviewText(review.text) }));

/** Written reviews first, then star-only ratings; keeps newest order within each group. */
function writtenFirst(reviews: GoogleReview[]): GoogleReview[] {
  return [
    ...reviews.filter((review) => review.text),
    ...reviews.filter((review) => !review.text),
  ];
}

/** Homepage: two rows of 5-star written reviews, then one row of 5-star ratings. */
const HOME_REVIEW_POOL = ALL_GOOGLE_REVIEWS.filter((review) => review.rating === 5);
export const FEATURED_REVIEWS: GoogleReview[] = [
  ...HOME_REVIEW_POOL.filter((review) => review.text).slice(0, 6),
  ...HOME_REVIEW_POOL.filter((review) => !review.text).slice(0, 3),
];

/** Inside page: 5-star Google reviews only. */
export const PAGE_GOOGLE_REVIEWS: GoogleReview[] = writtenFirst(
  ALL_GOOGLE_REVIEWS.filter((review) => review.rating === 5),
);
