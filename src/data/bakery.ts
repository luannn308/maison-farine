export type MenuCategoryId =
  | "bread"
  | "cakes"
  | "pastries"
  | "coffee"
  | "tea"
  | "blended";

export interface CategoryCard {
  id: MenuCategoryId;
  group: "bakery" | "beverage";
  title: string;
  ctaLabel: string;
  countLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  price: number;
  description: string;
  note?: string;
  allergens: string;
}

export interface CafeLocation {
  id: string;
  city: "Los Angeles" | "New York" | "San Francisco";
  neighborhood: string;
  address: string;
  hours: string;
  phone: string;
  features: string[];
}

export const STORY_CARDS = [
  {
    step: "01",
    title: "36-Hour Cold Ferment",
    caption:
      "Every country boule and milk loaf starts with stone-milled flour and slow cold proofing for a tender crumb.",
    image: "/images/story-dough.jpg",
    imageAlt: "Baker dusting unbleached flour over fermented sourdough dough",
  },
  {
    step: "02",
    title: "Baked Fresh Every Hour",
    caption:
      "Our deck ovens fire at 4:00 AM. Croissants, brioche, and baguettes come out in small batches through the afternoon.",
    image: "/images/story-oven.jpg",
    imageAlt: "Golden croissants and country sourdough pulled fresh from a deck oven",
  },
  {
    step: "03",
    title: "Neighborhood Bakery Cafe",
    caption:
      "Warm pastries under glass cloches, espresso dialed in each morning, and a quiet table by the window.",
    image: "/images/story-cafe.jpg",
    imageAlt: "Sunlit bakery cafe counter with pastry cloches and ceramic coffee cup",
  },
];

export const BAKERY_CATEGORIES: CategoryCard[] = [
  {
    id: "bread",
    group: "bakery",
    title: "Bread",
    ctaLabel: "View Breads",
    countLabel: "6 daily loaves",
    summary: "Hokkaido milk shokupan, country sourdough, and crusty hearth baguettes.",
    image: "/images/cat-bread.jpg",
    imageAlt: "Freshly baked Hokkaido milk bread and scored country sourdough loaf",
  },
  {
    id: "cakes",
    group: "bakery",
    title: "Cakes",
    ctaLabel: "View Cakes",
    countLabel: "5 whole & sliced",
    summary: "Light sponge cakes layered with fresh whipped cream and ripe seasonal fruit.",
    image: "/images/cat-cake.jpg",
    imageAlt: "Fresh cream strawberry sponge cake on a stoneware stand",
  },
  {
    id: "pastries",
    group: "bakery",
    title: "Pastries",
    ctaLabel: "View Pastries",
    countLabel: "7 laminated bakes",
    summary: "84% French cultured butter croissants, pain au chocolat, and pistachio swirls.",
    image: "/images/cat-pastry.jpg",
    imageAlt: "Golden croissants, pain au chocolat, and pistachio danish on parchment",
  },
];

export const BEVERAGE_CATEGORIES: CategoryCard[] = [
  {
    id: "coffee",
    group: "beverage",
    title: "Coffee & Espresso",
    ctaLabel: "View Coffee",
    countLabel: "House roasted",
    summary: "Silky flat whites, iced brown butter lattes, and single-origin pour overs.",
    image: "/images/bev-coffee.jpg",
    imageAlt: "Hot cappuccino with latte art and iced espresso latte on oak table",
  },
  {
    id: "tea",
    group: "beverage",
    title: "Tea & Signatures",
    ctaLabel: "View Tea & More",
    countLabel: "Ceremonial & fruit",
    summary: "Whisked Uji matcha oat lattes and sparkling Korean yuzu honey infusions.",
    image: "/images/bev-tea.jpg",
    imageAlt: "Iced ceremonial matcha oat latte and sparkling yuzu honey tea",
  },
  {
    id: "blended",
    group: "beverage",
    title: "Blended & Iced",
    ctaLabel: "View Blended",
    countLabel: "Velvety cold drinks",
    summary: "Roasted black sesame cream lattes and Madagascar vanilla bean espresso frappes.",
    image: "/images/bev-blended.jpg",
    imageAlt: "Iced roasted black sesame cream latte and vanilla bean espresso frappe",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Bread
  {
    id: "milk-shokupan",
    category: "bread",
    name: "Hokkaido Milk Shokupan",
    price: 8.5,
    description: "Pull-apart Japanese milk loaf enriched with cultured cream and honey.",
    note: "Warm at 7:00 AM",
    allergens: "Wheat, Dairy, Egg",
  },
  {
    id: "country-boule",
    category: "bread",
    name: "36-Hour Country Sourdough",
    price: 9.25,
    description: "Blistered hearth crust with an open, tangy crumb using organic red fife wheat.",
    note: "House Favorite",
    allergens: "Wheat",
  },
  {
    id: "garlic-cream-brioche",
    category: "bread",
    name: "Roasted Garlic Cream Cheese Bread",
    price: 7.75,
    description: "Soft brioche scored and filled with sweet whipped cream cheese and herb garlic butter.",
    note: "Bestseller",
    allergens: "Wheat, Dairy, Egg",
  },
  {
    id: "walnut-fig-levain",
    category: "bread",
    name: "Toasted Walnut & Black Fig Loaf",
    price: 10.5,
    description: "Naturally leavened whole-grain dough folded with California mission figs and walnuts.",
    allergens: "Wheat, Tree Nuts",
  },

  // Cakes
  {
    id: "cloud-strawberry-cake",
    category: "cakes",
    name: "Cloud Strawberry Fresh Cream Cake",
    price: 44.0,
    description: "Three layers of featherlight chiffon sponge, barely-sweet chantilly cream, and market berries.",
    note: "6-inch Whole",
    allergens: "Wheat, Dairy, Egg",
  },
  {
    id: "earl-grey-chiffon",
    category: "cakes",
    name: "Earl Grey Bergamot Slice",
    price: 7.5,
    description: "Steeped black tea sponge finished with whipped mascarpone and candied orange peel.",
    note: "Daily Slice",
    allergens: "Wheat, Dairy, Egg",
  },
  {
    id: "sweet-potato-mousse",
    category: "cakes",
    name: "Roasted Sweet Potato Cake",
    price: 42.0,
    description: "Korean bakery classic with caramelized sweet potato mousse and fine sponge crumbs.",
    note: "6-inch Whole",
    allergens: "Wheat, Dairy, Egg",
  },
  {
    id: "dark-cocoa-ganache",
    category: "cakes",
    name: "70% Valrhona Chocolate Gateau",
    price: 8.25,
    description: "Rich dark chocolate sponge layered with espresso syrup and silky ganache.",
    note: "Daily Slice",
    allergens: "Wheat, Dairy, Egg",
  },

  // Pastries
  {
    id: "butter-croissant",
    category: "pastries",
    name: "Cultured Butter Croissant",
    price: 5.25,
    description: "27 crisp honeycomb layers laminated over three days with French 84% butterfat butter.",
    note: "Warm every hour",
    allergens: "Wheat, Dairy, Egg",
  },
  {
    id: "pain-au-chocolat",
    category: "pastries",
    name: "Pain au Chocolat",
    price: 5.75,
    description: "Flaky croissant dough wrapped around two batons of dark Belgian chocolate.",
    allergens: "Wheat, Dairy, Egg",
  },
  {
    id: "pistachio-swirl",
    category: "pastries",
    name: "Roasted Pistachio Danish",
    price: 6.5,
    description: "Spiral puff pastry filled with Sicilian pistachio frangipane and crushed nuts.",
    note: "House Favorite",
    allergens: "Wheat, Dairy, Egg, Tree Nuts",
  },
  {
    id: "matcha-cream-cornet",
    category: "pastries",
    name: "Uji Matcha Custard Cornet",
    price: 5.95,
    description: "Crisp pastry horn piped to order with chilled green tea diplomat cream.",
    allergens: "Wheat, Dairy, Egg",
  },

  // Coffee & Espresso
  {
    id: "oat-flat-white",
    category: "coffee",
    name: "Silky Flat White",
    price: 5.5,
    description: "Double ristretto of our medium-roast house blend with velvety microfoam.",
    note: "Hot or Iced",
    allergens: "Dairy or Oat",
  },
  {
    id: "salted-butter-latte",
    category: "coffee",
    name: "Iced Brown Butter Latte",
    price: 6.25,
    description: "Espresso shaken with house-made caramelized butter syrup and cold milk.",
    note: "House Favorite",
    allergens: "Dairy",
  },
  {
    id: "vietnamese-condensed-brew",
    category: "coffee",
    name: "Dark Roast Condensed Milk Coffee",
    price: 5.75,
    description: "Slow-dripped dark roast poured over sweetened condensed milk and pebble ice.",
    allergens: "Dairy",
  },
  {
    id: "espresso-tonic",
    category: "coffee",
    name: "Orange Blossom Espresso Tonic",
    price: 6.0,
    description: "Bright Ethiopian espresso layered over chilled botanical tonic and fresh orange zest.",
    allergens: "None",
  },

  // Tea & Signatures
  {
    id: "uji-matcha-oat",
    category: "tea",
    name: "Ceremonial Uji Matcha Latte",
    price: 6.5,
    description: "First-harvest Kyoto green tea hand-whisked over creamy oat milk and light cane syrup.",
    note: "Bestseller",
    allergens: "Oat",
  },
  {
    id: "sparkling-yuzu-honey",
    category: "tea",
    name: "Sparkling Yuzu Honey Tea",
    price: 5.95,
    description: "Korean citron marmalade steeped with wildflower honey and crisp sparkling water.",
    note: "Caffeine-Free",
    allergens: "None",
  },
  {
    id: "roasted-hojicha-latte",
    category: "tea",
    name: "Roasted Hojicha Milk Tea",
    price: 6.0,
    description: "Toasty roasted green tea leaves balanced with steamed whole milk and maple.",
    allergens: "Dairy",
  },
  {
    id: "peach-oolong",
    category: "tea",
    name: "White Peach Cold-Brew Oolong",
    price: 5.75,
    description: "High-mountain Taiwanese oolong steeped 16 hours with white peach puree.",
    allergens: "None",
  },

  // Blended & Iced
  {
    id: "black-sesame-cream",
    category: "blended",
    name: "Black Sesame Cream Latte",
    price: 6.75,
    description: "Iced milk topped with a thick cloud of freshly ground roasted black sesame cream.",
    note: "Signature",
    allergens: "Dairy, Sesame",
  },
  {
    id: "vanilla-espresso-frappe",
    category: "blended",
    name: "Vanilla Bean Espresso Frappe",
    price: 6.95,
    description: "Double espresso blended fine with Madagascar vanilla bean, milk, and fresh cream.",
    allergens: "Dairy",
  },
  {
    id: "strawberry-milk-crush",
    category: "blended",
    name: "Fresh Strawberry Milk Shake",
    price: 6.5,
    description: "House-macerated strawberry compote blended with cold Hokkaido-style milk.",
    note: "Caffeine-Free",
    allergens: "Dairy",
  },
  {
    id: "matcha-white-choc-blend",
    category: "blended",
    name: "Matcha Cream Ice Blend",
    price: 6.95,
    description: "Ceremonial matcha spun with ice and topped with unsweetened whipped cream.",
    allergens: "Dairy",
  },
];

export const LOCATIONS: CafeLocation[] = [
  {
    id: "la-silverlake",
    city: "Los Angeles",
    neighborhood: "Silver Lake Flagship",
    address: "3518 Sunset Blvd, Los Angeles, CA 90026",
    hours: "Daily · 7:00 AM – 8:00 PM",
    phone: "(323) 555-0194",
    features: ["Open Bakehouse", "Sunlit Patio", "Whole Cakes"],
  },
  {
    id: "la-koreatown",
    city: "Los Angeles",
    neighborhood: "Koreatown Wilshire",
    address: "3742 Wilshire Blvd, Los Angeles, CA 90010",
    hours: "Daily · 6:30 AM – 9:30 PM",
    phone: "(213) 555-0148",
    features: ["Late Evening", "Espresso Bar", "Pickup Counter"],
  },
  {
    id: "ny-soho",
    city: "New York",
    neighborhood: "SoHo Crosby Street",
    address: "112 Crosby St, New York, NY 10012",
    hours: "Daily · 7:00 AM – 7:30 PM",
    phone: "(212) 555-0182",
    features: ["Morning Viennoiserie", "Cafe Seating", "Catering"],
  },
  {
    id: "sf-hayes",
    city: "San Francisco",
    neighborhood: "Hayes Valley",
    address: "428 Octavia St, San Francisco, CA 94102",
    hours: "Daily · 7:00 AM – 7:00 PM",
    phone: "(415) 555-0167",
    features: ["Sourdough Hearth", "Outdoor Bench", "Whole Cakes"],
  },
];
