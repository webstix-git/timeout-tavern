export type MenuItem = {
  n: string;
  p: string;
  d: string;
  s: string;
  x?: string;
  alt?: string;
};

export type MenuExtra = {
  label: string;
  list: string[];
};

export type WingQty = {
  n: string;
  boneless: string;
  traditional: string;
};

export type WingSauce = {
  n: string;
  award?: boolean;
};

export type MenuSection = {
  g: string;
  title: string;
  tag?: string;
  note?: string;
  img?: string;
  boxed?: boolean;
  feature?: boolean;
  wings?: boolean;
  items: MenuItem[];
  extras?: MenuExtra[];
  foot?: string;
  qty?: WingQty[];
  sauces?: WingSauce[];
  rubs?: string[];
  dips?: string[];
  dipsNote?: string;
};

export type SpecialDay = {
  day: string;
  title: string;
  d: number[];
  img: string;
  items: { t: string; s: string; img?: string }[];
};

export type DrinkSection = {
  eyebrow: string;
  title: string;
  img: string;
  text: string;
  list: { n: string; d: string }[];
  deal: string;
};

const I = (n: string, p: string, d = "", s = "", x = ""): MenuItem => ({
  n,
  p,
  d,
  s,
  ...(x ? { x } : {}),
});
const T = (t: string, s = "", img = "") => ({ t, s, ...(img ? { img } : {}) });
const L = (n: string, d: string) => ({ n, d });
const CBG = "crispy, grilled, or blackened";

export const ORDER_URL =
  "https://order.toasttab.com/online/schmitty-s-timeout-tavern-444-n-chestnut-st";

export const GIFT_CARDS_URL =
  "https://order.toasttab.com/egiftcards/schmitty-s-timeout-tavern-444-n-chestnut-st";

export const ROUTES = {
  home: "/",
  aboutus: "/about",
  about: "/our-story",
  menu: "/menu",
  lunch: "/lunch",
  dinner: "/dinner",
  drinks: "/drinks",
  specials: "/specials",
  events: "/events",
  backroomParty: "/private-backroom-party",
  dining: "/dining",
  corporate: "/corporate",
  catering: "/catering",
  contact: "/contact",
  gifts: "/gifts",
  sitemap: "/sitemap",
  privacy: "/privacy-policy",
  aiPolicy: "/ai-policy",
  serviceIndex: "/service-index",
  faq: "/faq",
  reviews: "/reviews",
} as const;

export type RouteKey = keyof typeof ROUTES;

export const NAV_LABELS: Record<RouteKey, string> = {
  home: "Home",
  aboutus: "About Us",
  about: "Our Story",
  menu: "Lunch/Dinner Menu",
  lunch: "Lunch/Dinner Menu",
  dinner: "Lunch/Dinner Menu",
  drinks: "Cocktails & Spirits",
  specials: "Happy Hour Specials",
  events: "Private Events",
  backroomParty: "Private Backroom Party",
  dining: "Private Dining Rooms",
  corporate: "Corporate Events",
  catering: "Large Group Take Out",
  contact: "Contact Us",
  gifts: "Gift Cards",
  sitemap: "Sitemap",
  privacy: "Privacy Policy",
  aiPolicy: "AI Policy",
  serviceIndex: "Service Index",
  faq: "FAQs",
  reviews: "Google Reviews",
};

export const NAV_GROUPS: { key: RouteKey; label: string; kids: RouteKey[] }[] = [
  { key: "home", label: "Home", kids: [] },
  { key: "aboutus", label: "About", kids: ["aboutus", "about"] },
  { key: "menu", label: "Menus", kids: ["menu", "drinks", "specials"] },
  { key: "backroomParty", label: "Events", kids: ["backroomParty", "dining", "catering"] },
  { key: "faq", label: "FAQs", kids: [] },
  { key: "reviews", label: "Reviews", kids: [] },
  { key: "contact", label: "Contact Us", kids: [] },
];

/** Flat nav for footer / legacy links */
export const NAV: { href: string; label: string }[] = NAV_GROUPS.flatMap((g) => {
  if (!g.kids.length) return [{ href: ROUTES[g.key], label: g.label }];
  return g.kids.map((k) => ({ href: ROUTES[k], label: NAV_LABELS[k] }));
});

/** Lunch daypart — quicker plates from the full menu. */
export const LUNCH_TITLES = [
  "Starters",
  "Rolls",
  "Soup",
  "Favorites",
  "Burgers",
  "Sandwiches",
  "Wraps",
  "Salads",
  "Sauces & Dressings",
  "Kids",
  "Sides",
];

/**
 * Dinner daypart — evening plates from the full menu.
 * Shared with lunch: Starters, Rolls, Favorites, Burgers, Sauces, Kids, Sides.
 * Dinner-only: Wings, Flatbreads, BYO Pizza, Broasted.
 * Lunch-only (not here): Soup, Sandwiches, Wraps, Salads.
 */
export const DINNER_TITLES = [
  "Starters",
  "Rolls",
  "Signature Wings",
  "Favorites",
  "Flatbreads",
  "BYO Pizza",
  "Burgers",
  "Broasted Chicken",
  "Sauces & Dressings",
  "Kids",
  "Sides",
];

export const HERO = {
  burger: "/assets/hero-burger.jpg",
  bloodybar: "/assets/hero-bloody-bar.jpg",
  patio: "/assets/hero-patio.jpg",
  flatbread: "/assets/hero-flatbread.jpg",
} as const;

export const IMAGES = {
  logo: "/assets/logo-horizontal.png",
  logoCircle: "/assets/logo-circle.png",
  menuFront: "/assets/menu-front.jpg",
  menuBack: "/assets/menu-back.jpg",
  wings: "/assets/wings.jpg",
  wingsFeature: "/assets/wings-feature.jpg",
  reuben: "/assets/web/reuben.jpg",
  bloodyBlue: "/assets/web/bloody-blue.jpg",
  bloodyBar: "/assets/web/bloody-bar.jpg",
} as const;

export const MENU: MenuSection[] = [
  { g:'start', title:'Starters', tag:'great for sharing', note:'', img:"/assets/web/quesadilla.jpg", items:[
    I('Onion Rings','9.5','Served with choice of sauce'), I('Cheese Curds','10','Served with ranch, marinara, or choice of sauce'),
    I('Portabella Fries','10.5','Breaded portabella mushrooms served with cajun ranch'), I('Tavern Pretzels','9.5','Soft baked pretzel bites served with queso or stone ground mustard'),
    I('Walleye Bites','11','Breaded walleye bites served with tartar'), I('Spinach Dip','10.5','Warm spinach artichoke dip served with house tortilla chips'),
    I('Green Beans','9','Deep fried and served with avocado ranch') ] },
  { g:'start', title:'Rolls', tag:'egg roll wrap stuffed and fried to a golden-brown crisp', note:'', items:[
    I('Bacon Mac & Cheese','9.5','Cheddar cheese, bacon, noodles, served with mac sauce'), I('Reuben','10','Corned beef, Swiss cheese, sauerkraut, and pickle, served with house Thousand Island'),
    I('Cordon Bleu','10','Grilled chicken, diced ham, Swiss cheese, served with stone ground mustard'), I('Jalapeno','9.5','Bacon, jalapeno, pepper jack, and cream cheese, served with sweet chili sauce'),
    I('Crab Rangoon','10','Crab meat, seasoned cream cheese, green onion, and garlic, served with sweet chili sauce'), I('Pickle Rolls','9.5','Pickle and pepper jack cheese, served with pickle sauce') ] },
  { g:'wings', title:'Signature Wings', boxed:true, tag:'', note:'', img:"/assets/wings-feature.jpg", feature:true, wings:true, items:[],
    qty:[
      { n:'05', boneless:'7.5', traditional:'8.5' },
      { n:'10', boneless:'11.5', traditional:'14.5' },
      { n:'15', boneless:'15.5', traditional:'19.5' },
    ],
    sauces:[
      { n:'Parmesan Garlic' },
      { n:'Parmaracha', award:true },
      { n:'Tatonka', award:true },
      { n:'Honey BBQ' },
      { n:'Golden Garlic Curry' },
      { n:'Sweet Chili' },
      { n:'Korean BBQ' },
      { n:'Sriracha Honey Garlic' },
      { n:'Buffalo' },
      { n:'Mango Habanero' },
    ],
    rubs:['Santa Maria','Lemon Pepper',"Kickin' Heat",'Blackened'],
    dips:['Ranch','Avocado Ranch','Cajun Ranch','Bleu Cheese'],
    dipsNote:'Each additional .50',
    foot:'make it a basket – add your choice of side for $2' },
  { g:'fav', title:'Favorites', boxed:true, tag:'à la carte', note:'Add on a side for $2', img:"/assets/web/quesadilla.jpg", items:[
    I('Chicken Strips','10.5','Served with sauce of choice'),
    I('Fish Tacos','10','Shredded cabbage, tomato, cheese, pickled onion, and southwest sauce','blackened or batter-fried cod'),
    I('Shrimp Tacos','9','Shredded cabbage, tomato, cheese, pickled onion, and southwest sauce','blackened or batter-fried'),
    I('Southwest Nachos','14','House tortilla chips, homemade cheese sauce, lettuce, tomato, raw onion, corn, black beans, and southwest sauce','chicken or seasoned pulled pork','Add jalapenos, guacamole, queso, or black olives for 50¢ each'),
    { n:'Steak Quesadilla', p:'13.5', d:'Loaded with cheese, tomato, onions, and tri pepper mix. Served with a side of salsa and sour cream', s:'', x:'Add jalapenos, guacamole, queso, or black olives for 50¢ each', alt:'or Chicken | 12.5' } ] },
  { g:'fav', title:'Soup', tag:'always homemade', note:'', items:[
    { n:'Chili or Soup', p:'CUP | 5    BOWL | 6.5', d:'', s:'', x:'Add cheese, onions, jalapenos, or sour cream for .25 each' } ] },
  { g:'flat', title:'Flatbreads', tag:'great for sharing', note:'Substitute cauliflower crust for $2', img:"/assets/web/tatonka-flatbread-board.jpg", items:[
    I('Reuben','12.5','Swiss cheese base, sauerkraut, minced pickles, corned beef, TimeOut sauce drizzle'), I('Philly Cheesesteak','13','Cheese base, seasoned steak, green peppers, mushrooms, onion, queso drizzle'),
    I('Pesto Margherita','11','Pesto base, cherry tomatoes, and mozzarella pearls, drizzled with a balsamic glaze'), I('Carnitas','13','Southwest base, seasoned pulled pork, red onions, green chilis, queso drizzle'),
    I('Chicken Bacon Alfredo','13','Alfredo base, chicken, bacon, and mozzarella'), I('Hawaiian','12','Sweet chili base, Canadian bacon, red onion, pineapple, and mozzarella'),
    I('Tatonka','12.5','Tatonka base, grilled chicken, bacon, and mozzarella, drizzled with buffalo sauce'), I('Mac & Cheese','11.5','Cheddar cheese base, cavatappi noodles tossed in homemade cheese sauce, bacon, diced ham') ] },
  { g:'flat', title:'BYO Pizza', boxed:true, tag:'', note:'Each pizza starts with a generous layer of mozzarella cheese', img:"/assets/web/pizza.jpg", items:[
    { n:'12 Inch', p:'14', d:'', s:'thin crust or hand-tossed', x:'+ Toppings: $1 each' },
    { n:'16 Inch', p:'17.5', d:'', s:'thin crust or hand-tossed', x:'+ Toppings: $1.5 each' },
    { n:'10 Inch', p:'15', d:'', s:'cauliflower crust', x:'+ Toppings: $1 each' },
  ],
    extras:[ {label:'toppings', list:['Extra Cheese','Pepperoni','Sausage','Bacon','Tomatoes','Onions','Mushrooms','Jalapenos','Canadian Bacon','Green Olives','Black Olives','Pineapple','Green Peppers','Banana Peppers']} ] },
  { g:'burg', title:'Burgers', boxed:true, tag:'pick one side', note:'6 oz. lean ground beef patty, lightly seasoned, grilled to perfection, and served on a locally baked bun.\nAll burgers are cooked to medium unless requested otherwise.', img:"/assets/hero-burger.jpg", items:[
    I('Hamburger','10.5'), I('Cheeseburger','11.5'), I('Bacon Cheeseburger','13.5'), I('Mushroom Swiss','13'),
    I('Smash Burger','15','Two 4oz. smash patties, cooked with onion, topped with American cheese, thousand island, tomato, lettuce, and raw onion'),
    I('TimeOut','13.5','Cheese, lettuce, tomato, onion, and house sauce'), I('Jalapeno Popper','14','Sweet chili base, jalapeno cream cheese, and bacon'),
    I('MVP','14.5','Blue cheese crumbles, bacon, lettuce, tomato, onion, and blue cheese dressing'), I('Patty Melt','13.5','Swiss cheese, American cheese, and caramelized onions on your choice of grilled bread'),
    I('Walnut Burger','13','Topped with lettuce and tomato, served with a side of honey mustard'), I('Triple Play','14','Bacon, pepperjack cheese, and jalapenos') ],
    extras:[ {label:'add-ons', list:['Extra patty $3','Bacon $2','Cheese $1','Lettuce, tomato, onion 50¢ ea']}, {label:'substitutions', list:['Walnut patty (no charge)','Gluten-free bun $2']} ] },
  { g:'sand', title:'Sandwiches', tag:'pick one side', note:'Sub gluten-free bun for $2', img:"/assets/web/reuben.jpg", items:[
    I('BLT','11.5','Bacon, lettuce, tomato, and mayo on choice of toast'), I('Battered Fish','14','Battered cod fillet topped with cheese and lettuce on a locally baked bun, and served with a side of tartar'),
    I('Blackened Fish','14','Blackened cod fillet topped with our southwest sauce, lettuce, and tomato on a locally baked bun'), I('Reuben','14','Corned beef piled high, sauerkraut, Swiss cheese, and Thousand Island on marble rye','','Sub turkey, no charge'),
    I('Steak Melt','14.5','Grilled steak, fried onions, southwest sauce, mozzarella cheese, melted between sourdough toast'), I('Classic Chicken','13','Layered with lettuce and tomato on a locally baked bun, served with a side of mayo',CBG),
    I('Avocado Bacon Chicken','15','Pepper jack, bacon, guacamole, and French-fried onions on a locally baked bun',CBG), I("Hayden's Hot Chicken",'13','Crispy chicken breast dipped in Nashville hot butter, and topped with pickle chips'),
    I('Carnitas Cruiser','13.5','Seasoned pulled pork, mozzarella cheese, lettuce, tomato, pickled onions, southwest sauce, and guacamole on a ciabatta bun'), I('TOT Club','14','Ham and turkey piled high with bacon, lettuce, tomato, and mayo on choice of toast') ] },
  { g:'sand', title:'Wraps', tag:'pick one side', note:'Substitute spinach tortilla for $1', items:[
    I('Traditional or Southwest','13','Chicken, lettuce, tomato, bacon, cheese, with southwest or sauce of your choice',CBG,'Sub steak for $2'),
    I('Chicken Caesar','13','Chicken, parmesan, black olives, lettuce, and Caesar dressing',CBG),
    I('Southwest Shrimp','13.5','Lettuce, tomato, crispy fried onions, cheese, guacamole, southwest sauce','batter-fried or blackened shrimp'),
    I('Chicken Curry','13.5','Chicken, lettuce, pickled red onion, tomatoes, tri-peppers, shredded carrots, golden garlic curry sauce',CBG),
    I('TOT Club','13','Chopped ham and turkey, bacon, cheese, lettuce, tomato, and mayo'),
    I('Steak & Blue','13.5','Grilled steak, bacon, blue cheese crumbles, pickled red onions, tomato, mixed greens, and balsamic vinaigrette') ] },
  { g:'salad', title:'Salads', tag:'served on a bed of mixed greens', note:'', img:"/assets/web/steak-salad.jpg", items:[
    I('Traditional or Southwest','13','Chicken, lettuce, tomato, bacon, cheese, and cucumbers, with southwest or sauce of your choice',CBG,'Sub steak for $2'),
    I("Chef's",'13','Ham, turkey, hard-boiled eggs, shredded cheddar jack cheese, tomatoes, cucumbers'),
    I('Chicken Caesar','13','Chicken, lettuce, parmesan, and black olives, tossed in Caesar dressing',CBG),
    I('Steak & Blue Cheese','13.5','Steak, cherry tomatoes, bacon bits, pickled onion, cucumbers, and blue cheese crumbles') ] },
  { g:'salad', title:'Sauces & Dressings', boxed:true, tag:'add more flavor', note:'Add to any menu item or on the side for 50¢ each', items:[],
    extras:[ {label:'', list:['Avocado Ranch','Balsamic Vinaigrette','BBQ','Blue Cheese','Caesar','Cajun Ranch','French','Honey Mustard','Pesto','Ranch','Stone Ground Mustard','Southwest Sauce','Thousand Island','TimeOut Sauce','Queso']} ] },
  { g:'more', title:'Broasted Chicken', tag:'', note:'Crispy golden-fried chicken dinners. *Sorry, no substitutions.', img:"/assets/web/broasted-tray.jpg", items:[
    I('4PC','15','Includes coleslaw and one individual-sized side of choice','Breast, wing, thigh, leg*'),
    I('8PC','24','Includes coleslaw and a large-sized side of choice','Breast, wing, thigh, leg x2*') ] },
  { g:'more', title:'Kids', tag:'served with mandarin oranges or any side option', note:'', items:[
    I('Hamburger','8'), I('Cheeseburger','9'), I('Chicken Strips','8.5'), I('Grilled Cheese','8'), I('Mac & Cheese','8'), I('Mini Corn Dogs','7.5') ] },
  { g:'more', title:'Sides', boxed:true, tag:'', note:'', items:[],
    extras:[ {label:'$3 each unless included', list:['Fries','Sweet Potato Fries','Tots','Coleslaw','Cottage Cheese']}, {label:'$4 each unless included', list:['Side Salad','Blue Cheese Side Salad','Caesar Side Salad']} ] },
];

export const SHEETS = [
  { label:'Front of menu', left:['Starters','Rolls','Favorites','Flatbreads'], right:['Signature Wings','Soup','BYO Pizza'] },
  { label:'Back of menu', left:['Wraps','Salads','Sauces & Dressings','Sandwiches'], right:['Burgers','Broasted Chicken','Kids','Sides'] },
] as const;

export const CATS: { key: string; label: string }[] = [{ key: "all", label: "Full Menu" },{ key: "start", label: "Starters & Rolls" },{ key: "wings", label: "Wings" },{ key: "fav", label: "Favorites & Soup" },{ key: "flat", label: "Flatbreads & Pizza" },{ key: "burg", label: "Burgers" },{ key: "sand", label: "Sandwiches & Wraps" },{ key: "salad", label: "Salads & Dressings" },{ key: "more", label: "Broasted, Kids & Sides" }];

export const HAPPY_HOUR = {
  title: "Happy Hour",
  when: "Monday – Friday, 4 PM – 6 PM",
  text: '2-4-1 Domestic bottles, wine, & "single shot" rail drinks, plus $1 off any appetizer!',
} as const;

export const SPECIALS: SpecialDay[] = [
  {
    day: "Monday",
    title: "Burger Monday",
    d: [1],
    img: "/assets/web/burger.jpg",
    items: [
      T("Build Your Own Burger!", "Starting at $8.50, available all day. Includes choice of side. Add toppings for an additional price."),
      T("$1 off Mules", ""),
      T("$1 off Canned Cocktails & Seltzers", ""),
    ],
  },
  {
    day: "Tuesday",
    title: "Taco Tuesday",
    d: [2],
    img: "/assets/web/margs.jpg",
    items: [
      T("$5 Margaritas", ""),
      T("$3.50 Corona and Modelo Bottles", ""),
      T("$1 off Fish and Shrimp Tacos", ""),
      T("$1 off Quesadillas & Nachos", ""),
      T("2 for $7 Mix & Match Tacos", "Beef, Chicken, Carnitas, Steak (+$1)"),
    ],
  },
  {
    day: "Wednesday",
    title: "Wing Wednesday",
    d: [3],
    img: "/assets/wings.jpg",
    items: [
      T("ALL DAY: $1 Off ALL wings", "Order in groups of 5"),
      T("$.50 Off Tap Beers", ""),
      T("$5 Glasses of Wine", "6 to close"),
    ],
  },
  {
    day: "Thursday",
    title: "Thirsty Thursday",
    d: [4],
    img: "/assets/web/pizza.jpg",
    items: [
      T("$1 off Pizzas", ""),
      T("$1 off Flatbreads", ""),
      T("$1 off Bomb Shots", ""),
      T("$6 Rum Doubles", "6-Close"),
    ],
  },
  {
    day: "Friday",
    title: "Fish Friday",
    d: [5],
    img: "/assets/web/fish-dinner.jpg",
    items: [
      T("$15.50 1pc Fish", ""),
      T("$19.50 2pc Fish", ""),
      T("$14 7pc Shrimp", ""),
      T("Comes coleslaw and choice of side", ""),
      T("$3.50 Busch Light Silos", ""),
      T("$3 Fireball Shots", ""),
    ],
  },
  {
    day: "Saturday & Sunday",
    title: "Saturday / Sunday",
    d: [6, 0],
    img: "/assets/web/bloody-mary-bar.jpg",
    items: [
      T("Build your own Bloody Bar", "11 AM – 2 PM"),
      T("$5 Double Screwdrivers & Screw-ups", ""),
      T("$2 off Broasted Chicken", ""),
      T("$1 off Soup and Chili", ""),
    ],
  },
];

export const SPECIALS_FLATBREADS = {
  eyebrow: "Thursday deal · $1 off flatbreads",
  title: "Try our delicious flatbreads!",
  lead: "They come in six different topping combinations.",
  support: "Perfect for sharing or a meal for yourself.",
  items: [
    {
      name: "Philly Cheesesteak",
      img: "/assets/web/tatonka-flatbread.jpg",
      text: "Cheese base, seasoned steak, green peppers, mushrooms, onion, and queso drizzle.",
    },
    {
      name: "Reuben",
      img: "/assets/web/reuben-flatbread.jpg",
      text: "Swiss cheese base, sauerkraut, minced pickles, corned beef, and TimeOut sauce.",
    },
    {
      name: "Pesto Margherita",
      img: "/assets/hero-flatbread.jpg",
      text: "Pesto base, cherry tomatoes, and mozzarella pearls with a balsamic glaze.",
    },
  ],
} as const;

export type WeeklyDeal = { big: string; label: string; note?: string };

export type WeeklySpecial = {
  key: string;
  short: string;
  day: string;
  dows: number[];
  img: string;
  headline: string;
  deals: WeeklyDeal[];
};

export const WEEKLY_SPECIALS: WeeklySpecial[] = [
  {
    key: "mon",
    short: "Mon",
    day: "Monday",
    dows: [1],
    img: "/assets/web/burger.jpg",
    headline: "Burger Monday",
    deals: [
      {
        big: "$8.50",
        label: "Build Your Own Burger",
        note: "Available all day. Includes choice of side. Add toppings for an additional price.",
      },
      { big: "$1 off", label: "Mules" },
      { big: "$1 off", label: "Canned Cocktails & Seltzers" },
    ],
  },
  {
    key: "tue",
    short: "Tue",
    day: "Tuesday",
    dows: [2],
    img: "/assets/web/margs.jpg",
    headline: "Taco Tuesday",
    deals: [
      { big: "$5", label: "Margaritas" },
      { big: "$3.50", label: "Corona and Modelo Bottles" },
      { big: "$1 off", label: "Fish and Shrimp Tacos" },
      { big: "$1 off", label: "Quesadillas & Nachos" },
      { big: "2 for $7", label: "Mix & Match Tacos", note: "Beef, Chicken, Carnitas, Steak (+$1)" },
    ],
  },
  {
    key: "wed",
    short: "Wed",
    day: "Wednesday",
    dows: [3],
    img: "/assets/wings.jpg",
    headline: "Wing Wednesday",
    deals: [
      { big: "$1 per wing", label: "Boneless and Traditional Wings", note: "All day. Order in groups of 5" },
      { big: "$.50 off", label: "Tap Beers" },
      { big: "$5", label: "Glasses of Wine", note: "6-Close" },
    ],
  },
  {
    key: "thu",
    short: "Thu",
    day: "Thursday",
    dows: [4],
    img: "/assets/web/pizza.jpg",
    headline: "Thirsty Thursday",
    deals: [
      { big: "$1 off", label: "Pizzas" },
      { big: "$1 off", label: "Flatbreads" },
      { big: "$1 off", label: "Bomb Shots" },
      { big: "6-Close", label: "$6 Rum Doubles" },
    ],
  },
  {
    key: "fri",
    short: "Fri",
    day: "Friday",
    dows: [5],
    img: "/assets/web/fish-dinner.jpg",
    headline: "Fish Friday",
    deals: [
      { big: "$15.50", label: "1pc Fish", note: "Coleslaw, and choice of side" },
      { big: "$19.50", label: "2pc Fish", note: "Coleslaw, and choice of side" },
      { big: "$14", label: "7pc Shrimp", note: "Coleslaw, and choice of side" },
      { big: "$3.50", label: "Busch Light Silos" },
      { big: "$3", label: "Fireball Shots" },
    ],
  },
  {
    key: "wkd",
    short: "Sat–Sun",
    day: "Sat & Sun",
    dows: [6, 0],
    img: "/assets/web/bloody-mary-bar.jpg",
    headline: "Weekend Bloody Bar",
    deals: [
      { big: "11 AM–2 PM", label: "Build your own Bloody Bar" },
      { big: "$5", label: "Double Screwdrivers & Screw-ups" },
      { big: "$2 off", label: "Broasted Chicken" },
      { big: "$1 off", label: "Soup and Chili" },
    ],
  },
];

export const DRINKS: DrinkSection[] = [
  { eyebrow:'Saturdays & Sundays · 11 AM–2 PM', title:'Bloody Mary Bar', img:"/assets/web/bloody-mary-bar.jpg", text:'Build your own on the weekends with beef sticks, cheese, pickles, olives, asparagus, peppers and bacon.', list:[], deal:'' },
  { eyebrow:'10 rotating tap lines', title:'Local Craft Beer', img:"/assets/web/blueberry-beer.jpg", text:'Rotating craft beers on 10 tap lines, a lot of them brewed in Minnesota or close by.', list:[], deal:'$0.50 off tap beers every Wednesday' },
  { eyebrow:'A variety of flavors', title:'Margaritas', img:"/assets/web/margs.jpg", text:'Classic or flavored, salted rim and a lime on top.', list:[], deal:'$5 Margaritas every Tuesday' },
  { eyebrow:'Brandy or whiskey', title:'Bourbon & Old Fashioneds', img:"/assets/web/bourbons.jpg", text:'Quality bourbons on the shelf and Old Fashioneds made with brandy or whiskey, the Minnesota way.', list:[], deal:'' },
  { eyebrow:'Signature cocktails', title:'Martinis & Mules', img:"/assets/web/razmataz.jpg", text:'Signature cocktails like the Razmataz martini, plus Mules all week long.', list:[], deal:'$1 off Mules every Monday' },
  { eyebrow:'Sweet cream or ½ & ½', title:'Dirty Sodas', img:"/assets/web/dirty-sodas-banner.jpg", text:'Diet soda available upon request.', list:[L('Toasted Root Beer Float','Toasted marshmallow, root beer, sweet cream or ½ & ½'),L('Strawberries & Cream','Strawberry, Starry, sweet cream or ½ & ½'),L('Beach Babe','Raspberry, Mtn. Dew, sweet cream or ½ & ½'),L('Wild Cherry','Vanilla, cherry, Pepsi, sweet cream or ½ & ½'),L('Raz Limeade','Raspberry, lime, Starry, sweet cream or ½ & ½')], deal:'' },
  { eyebrow:'Grab a can', title:'Canned Cocktails & Seltzers', img:"/assets/web/cans-banner.jpg", text:'A cooler full of canned cocktails and seltzers, plus Spring Grove Sodas for the kids and designated drivers.', list:[], deal:'$1 off canned cocktails and seltzers on Mondays' },
];

/** Questionnaire popular + signature dishes — interactive Signature Dishes section */
export type SignatureDish = {
  name: string;
  tag: string;
  img: string;
  price: string;
  priceLabel: string;
  desc: string;
  descBold?: string;
  href: string;
};

export const SIGNATURE_FOOD: SignatureDish[] = [
  {
    name: "Signature Wings",
    tag: "Wingfest winners",
    img: "/assets/wings-feature.jpg",
    price: "from $7.50",
    priceLabel: "5 wings",
    desc: "Traditional or boneless in our award-winning Tatonka or Parmaracha, plus 12 more sauces and rubs.",
    href: "/menu?cat=wings",
  },
  {
    name: "Char-grilled Burgers",
    tag: "Locally baked bun",
    img: "/assets/web/burger.jpg",
    price: "from $10.50",
    priceLabel: "with a side",
    desc: "6 oz. lean beef, grilled to order. $8.50 Burger Special every Monday.",
    descBold: "Try our House Smash Burger!",
    href: "/menu?cat=burg",
  },
  {
    name: "Fan Favorite Flatbreads",
    tag: "Great for sharing",
    img: "/assets/web/tatonka-flatbread.jpg",
    price: "from $11",
    priceLabel: "8 styles",
    desc: "Reuben, Tatonka, Philly Cheesesteak, Carnitas, Chicken Bacon Alfredo and more.",
    href: "/menu?cat=flat",
  },
  {
    name: "Homemade Rolls",
    tag: "Fried golden-brown",
    img: "/assets/web/reuben.jpg",
    price: "from $9.50",
    priceLabel: "6 rolls",
    desc: "Bacon Mac & Cheese, Reuben, Cordon Bleu, Jalapeno, Crab Rangoon and Pickle Rolls.",
    href: "/menu?cat=start",
  },
  {
    name: "Salad Bar",
    tag: "Mon-Fri · 11 AM-2 PM",
    img: "/assets/web/salad-bar.jpg",
    price: "11 AM-2 PM",
    priceLabel: "weekdays",
    desc: "Build your own from fresh greens, toppings and dressings. Available Monday through Friday during lunch.",
    href: "/menu?cat=salad",
  },
  {
    name: "Mac of the Month",
    tag: "Monthly feature",
    img: "/assets/web/mac.jpg",
    price: "$10",
    priceLabel: "this month",
    desc: "A new mac & cheese every month. Ask your server what's on.",
    href: "/menu",
  },
];

export const HIGHLIGHTS = [
  {
    title: "Signature Wings",
    badge: "Wingfest winners",
    img: "/assets/wings-feature.jpg",
    text: "Tatonka & Parmaracha, our award-winning homemade sauces.",
    href: "/menu?cat=wings",
    span: "featured" as const,
  },
  {
    title: "Flatbreads",
    badge: "Great for sharing",
    img: "/assets/web/tatonka-flatbread.jpg",
    text: "Reuben, Tatonka, Philly, Carnitas and more.",
    href: "/menu?cat=flat",
    span: "wide" as const,
  },
  {
    title: "Roll Appetizers",
    badge: "Homemade",
    img: "/assets/web/reuben.jpg",
    text: "Bacon mac, Reuben, crab rangoon, pickle rolls.",
    href: "/menu?cat=start",
    span: "wide" as const,
  },
  {
    title: "Char-grilled Burgers",
    badge: "Locally baked bun",
    img: "/assets/web/burger.jpg",
    text: "6 oz. lean beef, $8.50 special on Mondays.",
    href: "/menu?cat=burg",
    span: "third" as const,
  },
  {
    title: "Broasted Chicken",
    badge: "Golden-fried",
    img: "/assets/web/broasted.jpg",
    text: "4 or 8 piece dinners with coleslaw.",
    href: "/menu?cat=more",
    span: "third" as const,
  },
  {
    title: "Mac of the Month",
    badge: "Monthly feature",
    img: "/assets/web/mac.jpg",
    text: "Ask your server what's on this month.",
    href: "/menu",
    span: "third" as const,
  },
];

/** Questionnaire atmosphere pillars — Tavern Experience carousel */
export const EXPERIENCES = [
  {
    when: "Game days",
    title: "Game-Day Gathering Spot",
    text: "Sports on every TV. A staple for Minnesota fans, with Barstool Bingo during Viking games.",
    img: "/assets/web/lifestyle/getschmittfaced-volleyball.jpg",
    video: "/assets/web/lifestyle/game-days.mp4",
    alt: "Friends gathered for game day at TimeOut Tavern",
  },
  {
    when: "When the sun is out",
    title: "Patio & Rooftop",
    text: "Outdoor seating when the weather cooperates. Patio and rooftop patio.",
    img: "/assets/web/lifestyle/patio-rooftop.jpg",
    alt: "TimeOut Tavern patio with Tito's umbrellas and outdoor seating",
  },
  {
    when: "Summer weeknights",
    title: "Summer Volleyball",
    text: "Sand volleyball leagues every weeknight in summer.",
    img: "/assets/web/lifestyle/busch-apple-volleyball.jpg",
    alt: "Busch Light Apple on a sand volleyball at TimeOut Tavern",
  },
  {
    when: "Fall & winter",
    title: "Bingo & Meat Raffles",
    text: "Seasonal fun in the fall and winter. Bingo and a meat raffle.",
    img: "/assets/web/lifestyle/meat-raffle.jpg",
    alt: "Meat raffle prize wheel and meat prizes at TimeOut Tavern",
  },
  {
    when: "Sat & Sun · 11 AM-2 PM",
    title: "Weekend Bloody Mary Bar",
    text: "Build your own on the weekends with beef sticks, cheese, pickles, olives, asparagus, peppers and bacon.",
    img: "/assets/web/bloody-mary-bar-close.jpg",
    alt: "Weekend Bloody Mary bar at TimeOut Tavern",
  },
  {
    when: "Any size party",
    title: "Private Dining & Parties",
    text: "Book the back dining room for birthdays, team parties, showers and gatherings. Fit for big or small.",
    img: "/assets/web/store/private-dining-party.jpg",
    alt: "Guests gathered for a party at TimeOut Tavern",
  },
] as const;

export const MAPS_URL =
  "https://www.google.com/maps/place/TimeOut+Tavern/@43.8341414,-91.3016268,17z/data=!3m1!4b1!4m6!3m5!1s0x87f95691a628eba9:0x9e1699fe1b9da7a3!8m2!3d43.8341414!4d-91.3016268!16s%2Fg%2F1vp6_rd8";
export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d719.5106459512202!2d-91.30192885967688!3d43.83421498052808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87f95691a628eba9%3A0x9e1699fe1b9da7a3!2sTimeOut%20Tavern!5e0!3m2!1sen!2sin!4v1796030927407!5m2!1sen!2sin";
export const FACEBOOK_URL = "https://www.facebook.com/schmittystimeouttavern";

export const ADDRESS = {
  street: "444 N Chestnut St.",
  cityLine: "La Crescent, MN 55947",
  line: "444 N Chestnut St., La Crescent, MN 55947",
  short: "444 N Chestnut St., La Crescent",
} as const;

/** Venue / store photos from the client */
export const STORE = {
  exterior: "/assets/web/store/exterior.jpg",
  exteriorAngle: "/assets/web/store/exterior-angle.jpg",
  interiorMural: "/assets/web/store/interior-mural.jpg",
  diningRoom: "/assets/web/store/dining-room.jpg",
  patioVolleyball: "/assets/web/store/patio-volleyball.jpg",
} as const;

/** Homepage bar showcase — after Tavern Experience */
export const BAR_DRINKS = [
  {
    eyebrow: "Saturdays & Sundays · 11 AM–2 PM",
    title: "Bloody Mary Bar",
    text: "Build your own with beef sticks, cheese, pickles, olives, asparagus, peppers and bacon.",
    img: "/assets/web/bloody-mary-bar.jpg",
    alt: "Weekend Bloody Mary bar",
  },
  {
    eyebrow: "10 rotating tap lines",
    title: "Craft Beer",
    text: "Local and nearby brews on tap, plus cold cans and bottles for the patio and the game.",
    img: "/assets/web/craft-taps.jpg",
    alt: "Craft beer taps behind the bar",
  },
  {
    eyebrow: "Signature cocktails",
    title: "Cocktails & Margaritas",
    text: "Margaritas, mules, martinis and patio pours. A drink for every mood.",
    img: "/assets/web/margs.jpg",
    alt: "Margaritas",
  },
  {
    eyebrow: "Brandy or whiskey",
    title: "Bourbon & Old Fashioneds",
    text: "Quality bourbons on the shelf and Old Fashioneds made the Minnesota way.",
    img: "/assets/web/bourbons.jpg",
    alt: "Bourbon bottles behind the bar",
  },
] as const;

/** Mid-page differentiator strip between Signature Dishes and Experience */
export const WHY_TAVERN = [
  {
    title: "Wingfest-winning sauces",
    text: "Tatonka & Parmaracha, made in-house. Not poured from a bottle.",
    img: "/assets/wings-feature.jpg",
    alt: "Award-winning sauced wings",
  },
  {
    title: "Sports on every TV",
    text: "Game days, leagues, and a crowd that shows up for every kickoff.",
    img: "/assets/web/lifestyle/game-days.jpg",
    alt: "Fans watching the game on TVs in the dining area",
  },
  {
    title: "Open every day at 11 AM",
    text: `Est. 2014 · ${ADDRESS.line}.`,
    img: "/assets/web/store/exterior.jpg",
    alt: "TimeOut Tavern storefront in La Crescent",
  },
] as const;

export const GALLERY = [
  "/assets/web/lifestyle/schmittfaced-01.jpg",
  "/assets/web/lifestyle/schmittfaced-02.jpg",
  "/assets/web/lifestyle/schmittfaced-03.jpg",
  "/assets/web/lifestyle/schmittfaced-04.jpg",
  "/assets/web/lifestyle/schmittfaced-05.jpg",
  "/assets/web/lifestyle/schmittfaced-06.jpg",
];

export const EVENT_TYPES = [
  {
    title: "Birthdays & celebrations",
    text: "Back dining room bookings for parties, showers, anniversaries and graduations.",
    img: "/assets/web/store/dining-room.jpg",
  },
  {
    title: "Corporate events",
    text: "Team lunches, after-work gatherings and client get-togethers, with the full menu or a group order.",
    img: "/assets/web/store/corporate-events.jpg",
  },
  {
    title: "Team parties",
    text: "Sports teams of every age are welcome. Bring the whole roster after the game.",
    img: "/assets/web/burger.jpg",
  },
  {
    title: "Game-day gatherings",
    text: "Sports on every TV and Barstool Bingo during Viking football games.",
    img: "/assets/web/lifestyle/schmittfaced-02.jpg",
    imgPosition: "10% 10%",
  },
];

export const EVENTS_PATHS = [
  {
    title: "Private Dining Rooms",
    text: "Reserve the back dining room for your group. Fit for any size party, big or small.",
    img: "/assets/web/store/dining-room.jpg",
    href: "/dining",
    cta: "See the room",
  },
  {
    title: "Corporate Events",
    text: "Team lunches, client dinners and after-work gatherings, dine-in or pickup.",
    img: "/assets/web/razmataz.jpg",
    href: "/corporate",
    cta: "Plan corporate",
  },
  {
    title: "Large Group Take Out",
    text: "Large group pickup orders of wings, flatbreads, broasted chicken and more.",
    img: "/assets/web/broasted-tray.jpg",
    href: "/catering",
    cta: "View take out options",
  },
] as const;

export const CATERING_ITEMS = [
  {
    title: "Broasted Chicken",
    img: "/assets/web/broasted.jpg",
    text: "Golden-fried chicken dinners with coleslaw and sides, ready for large group pickup.",
  },
  {
    title: "Pizzas",
    img: "/assets/web/pizza.jpg",
    text: "Build-your-own pizzas for the office, the team or the whole family.",
  },
  {
    title: "Boneless & Traditional Wings",
    boxed: true,
    img: "/assets/wings.jpg",
    text: "Large group orders of boneless or traditional wings in any of our 10 sauces and 4 dry rubs.",
  },
  { title: "Flatbreads", img: "/assets/web/reuben-flatbread.jpg", text: "Eight signature flatbreads, sliced and ready to share." },
  { title: "Roll Appetizers", img: "/assets/web/reuben.jpg", text: "Homemade rolls with their dipping sauces." },
  { title: "Salads", img: "/assets/web/chef-salad.jpg", text: "Chef's, Caesar, Southwest and Steak & Blue Cheese." },
];

export const CATERING_STEPS = [
  { n: "1", t: "Tell us about it", d: "Send a catering inquiry or call with your date, headcount and what you're craving." },
  { n: "2", t: "We plan the order", d: "We'll follow up to put together the right mix of favorites for your group." },
  { n: "3", t: "Pick it up", d: `Grab your large group order at ${ADDRESS.street}, ready to go.` },
];

export const VALUES = [
  {
    title: "Quality food",
    img: "/assets/web/broasted.jpg",
    text: "Quality ingredients and preparation, with homemade sauces and always-homemade soup and chili.",
  },
  {
    title: "Welcoming & friendly",
    img: "/assets/web/store/interior-mural.jpg",
    text: "Locals, out-of-towners, sports teams, anyone that walks in the door is part of the family.",
  },
  {
    title: "Local connection",
    img: "/assets/web/store/patio-volleyball.jpg",
    text: "Strong local roots, from Minnesota craft beer to sponsoring local teams and community events.",
  },
];

export const AMENITIES = [
  { title: "Sports on every TV", img: "/assets/web/lifestyle/schmittfaced-06.jpg", text: "A staple in town for all Minnesota sports, with Barstool Bingo during Viking football games." },
  { title: "10 craft taps", img: "/assets/web/blueberry-beer.jpg", text: "Rotating craft beers on 10 tap lines, a lot of them brewed in Minnesota or close by." },
  { title: "Signature cocktails", img: "/assets/web/margs.jpg", text: "Margaritas, Old Fashioneds, Bloody Marys, quality bourbons and dirty sodas." },
  { title: "Patio & rooftop patio", img: "/assets/web/store/patio-volleyball.jpg", text: "Outdoor seating when the weather cooperates." },
  { title: "Sand volleyball", img: "/assets/web/lifestyle/busch-apple-volleyball.jpg", text: "Volleyball leagues every weeknight during the summer." },
  { title: "Family friendly", img: "/assets/web/store/dining-room.jpg", text: "A kids menu, Spring Grove Sodas and room for the whole family." },
];

export const DINING_USES = [
  {
    title: "Birthdays",
    img: "/assets/web/store/dining-room.jpg",
    text: "Pizza, wings and a room of your own for the party.",
  },
  {
    title: "Showers & anniversaries",
    img: "/assets/web/razmataz.jpg",
    text: "Signature cocktails and shareable plates for the celebration.",
  },
  {
    title: "Team banquets",
    img: "/assets/web/burger.jpg",
    text: "Bring the whole roster after the season or the big game.",
  },
  {
    title: "Family gatherings",
    img: "/assets/web/broasted.jpg",
    text: "Broasted chicken dinners and kids meals for every age.",
  },
];

export const DINING_PATHS = [
  {
    title: "Full menu",
    text: "Order from the full menu the day of, or set up a group order ahead of time.",
    img: "/assets/web/burger.jpg",
    href: "/menu",
    cta: "View the menu",
  },
  {
    title: "Group catering",
    text: "Large pickup orders of wings, flatbreads, broasted chicken and more.",
    img: "/assets/web/tatonka-flatbread.jpg",
    href: "/catering",
    cta: "See catering",
  },
  {
    title: "Corporate gatherings",
    text: "Team lunches, client dinners and after-work gatherings for the office.",
    img: "/assets/web/chef-salad.jpg",
    href: "/corporate",
    cta: "Plan corporate",
  },
];

export const DINING_STEPS = [
  { n: "1", t: "Send a request", d: "Tell us your date, time and how many guests are coming." },
  { n: "2", t: "Plan the menu", d: "Order from the full menu on the day or set up a group order ahead of time." },
  { n: "3", t: "Enjoy the room", d: "Arrive, settle in and let us take care of the rest." },
];

export const CORPORATE_TYPES = [
  {
    title: "Team lunches",
    img: "/assets/web/steak-salad.jpg",
    text: "Salads, wraps and sandwiches for the lunch hour, dine-in or pickup.",
  },
  {
    title: "After-work gatherings",
    img: "/assets/web/bourbons.jpg",
    text: "Craft taps, bourbon and shareable flatbreads to close out the week.",
  },
  {
    title: "Client get-togethers",
    img: "/assets/web/razmataz.jpg",
    text: "Host clients in the back dining room with signature cocktails.",
  },
  {
    title: "Office catering",
    img: "/assets/web/tatonka-flatbread.jpg",
    text: "Large group pickup orders of wings, flatbreads and more.",
  },
];

export const CORPORATE_PATHS = [
  {
    title: "Private dining",
    text: "Reserve the back dining room for client dinners and team parties.",
    img: "/assets/web/store/dining-room.jpg",
    href: "/dining",
    cta: "See the room",
  },
  {
    title: "Office catering",
    text: "Large pickup orders of wings, flatbreads, broasted chicken and more.",
    img: "/assets/web/tatonka-flatbread.jpg",
    href: "/catering",
    cta: "See catering",
  },
  {
    title: "Full menu",
    text: "Order from the full menu on the day, or set up a group order ahead of time.",
    img: "/assets/web/burger.jpg",
    href: "/menu",
    cta: "View the menu",
  },
];

export function getTodaySpecial() {
  const dow = new Date().getDay();
  return SPECIALS.find((x) => x.d.includes(dow)) ?? SPECIALS[0];
}

export function getSectionsByTitles(titles: string[]): MenuSection[] {
  const byTitle = Object.fromEntries(MENU.map((m) => [m.title, m]));
  return titles.map((t) => byTitle[t]).filter(Boolean);
}
