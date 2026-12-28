/** Canonical on-site identity for Amy Lavold's Florida Sophisticated Sips.
 *  Never mix this entity with unrelated businesses that share a similar name. */

export const SITE_URL = "https://www.sophisticatedsips.net";
export const BUSINESS_NAME = "Sophisticated Sips";
export const BUSINESS_PHONE_DISPLAY = "(813) 595-3536";
export const BUSINESS_PHONE_E164 = "+18135953536";
export const BUSINESS_EMAIL_PUBLIC = null;
export const FOUNDER_NAME = "Amy Lavold";
export const BASE_CITY = "New Port Richey";
export const BASE_REGION = "FL";
export const BASE_POSTAL = "34654";

export const SAME_AS = [
  "https://www.facebook.com/sophisticatedsipsfl/",
  "https://www.yelp.com/biz/sophisticated-sips-new-port-richey",
  "https://maps.google.com/?cid=17292919903229247498",
  "https://x.com/Sips_Espresso",
] as const;

export const FORBIDDEN_SOCIAL_FRAGMENTS = [
  "instagram.com/sophisticated_sips",
  "tiktok.com/@sophisticated_sips",
  "pinterest.com/sophisticatedsnacksfl",
] as const;

export const AREA_CITIES = [
  "New Port Richey",
  "Tampa",
  "Clearwater",
  "St. Petersburg",
  "Wesley Chapel",
  "Trinity",
  "Land O' Lakes",
  "Odessa",
  "Lutz",
  "Spring Hill",
  "Brooksville",
  "Zephyrhills",
  "Hudson",
] as const;

export const AREA_REGIONS = [
  "Pasco County",
  "Pinellas County",
  "Hillsborough County",
  "Tampa Bay",
] as const;

export const PACKAGES = [
  {
    id: "signature-bar",
    name: "Signature Bar",
    shortName: "Signature Bar",
    price: "$499",
    priceNumber: 499,
    guests: "up to 50 guests",
    summary:
      "A luxury mobile espresso bar with unlimited handcrafted hot and iced drinks, premium syrups and milk choices, plus setup and breakdown.",
    includes: [
      "Fresh roasted espresso",
      "Hot and iced beverages",
      "Premium syrups and milk choices",
      "Setup and breakdown",
    ],
  },
  {
    id: "paris-experience",
    name: "Paris Experience",
    shortName: "Paris Experience",
    price: "$999",
    priceNumber: 999,
    guests: "up to 100 guests",
    summary:
      "Everything in the Signature Bar, plus a live gourmet crepe station made fresh for every guest.",
    includes: [
      "Unlimited handcrafted drinks",
      "Unlimited fresh sweet crepes",
      "Live crepe station",
      "Elegant menu displays and luxury presentation",
    ],
  },
  {
    id: "grand-experience",
    name: "Grand Experience",
    shortName: "Grand Experience",
    price: "$1,999",
    priceNumber: 1999,
    guests: "up to 200 guests",
    summary:
      "The flagship experience with Amy's signature latte collection, a luxury coffee cart, premium décor, personalized drink names, and priority staffing.",
    includes: [
      "Luxury coffee cart",
      "Premium décor and floral accents",
      "Personalized drink names",
      "Priority staffing and professional setup",
    ],
  },
] as const;

export const BOOKING_PACKAGES = [
  "Not sure yet",
  "Signature Bar — $499 (up to 50 guests)",
  "Paris Experience — $999 (up to 100 guests, includes crepe station)",
  "Grand Experience — $1,999 (up to 200 guests)",
] as const;

export const REAL_MENU = {
  signatures: ["Biscoff Latte", "Lavender Honey Latte", "S'more Latte"],
  iced: ["Shaken Espresso", "Iced Latte", "Iced Macchiato"],
  hot: ["Americano", "Café Latte", "Espresso Shot"],
  other: ["Hot Chocolate", "Italian Soda", "Dirty Soda", "Red Bull Italian Cream Soda"],
  crepes: [
    "Nutella Crepe",
    "Banana Nutella Crepe",
    "Strawberry Nutella Crepe",
    "Strawberry-Banana Crepe",
    "Banana Cheesecake Crepe",
    "Strawberry Cheesecake Crepe",
  ],
} as const;

export const LOCATION_LINKS = [
  { href: "/locations/new-port-richey", label: "New Port Richey" },
  { href: "/locations/tampa", label: "Tampa" },
  { href: "/locations/clearwater", label: "Clearwater" },
  { href: "/locations/st-petersburg", label: "St. Petersburg" },
  { href: "/locations/wesley-chapel", label: "Wesley Chapel" },
  { href: "/locations/trinity", label: "Trinity" },
  { href: "/locations/zephyrhills", label: "Zephyrhills" },
  { href: "/locations/hudson", label: "Hudson" },
] as const;

export const PUBLIC_PATHS = [
  "",
  "/catering",
  "/pricing",
  "/iced-coffee-catering",
  "/specialty-latte-bar",
  "/menu",
  "/gallery",
  "/about",
  "/contact",
  "/book",
  "/weddings",
  "/schools-churches",
  "/private-catering-churches",
  "/corporate-coffee-catering",
  "/locations/new-port-richey",
  "/locations/tampa",
  "/locations/clearwater",
  "/locations/st-petersburg",
  "/locations/wesley-chapel",
  "/locations/trinity",
  "/locations/zephyrhills",
  "/locations/hudson",
  "/faq",
  "/checklist",
  "/policies",
] as const;

export function siteBase() {
  return (process.env.NEXT_PUBLIC_SITE_URL || SITE_URL).replace(/\/$/, "");
}

export function businessJsonLd(base = siteBase(), phone = BUSINESS_PHONE_E164) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "FoodEstablishment", "CateringService"],
    additionalType: "https://schema.org/Caterer",
    "@id": `${base}/#business`,
    name: BUSINESS_NAME,
    alternateName: "Sophisticated Sips New Port Richey",
    description:
      "Family-owned mobile espresso bar, coffee catering, and iced coffee catering based in New Port Richey, serving Tampa Bay, FL. Amy Lavold's Florida business offers espresso drinks, signature lattes, Dirty Soda, Italian sodas, hot chocolate, and sweet crepes.",
    url: `${base}/`,
    telephone: phone,
    image: `${base}/gallery/hero-trailer.jpg`,
    logo: `${base}/photos/sophisticated-sips-ornate-wordmark.svg`,
    priceRange: "$$",
    servesCuisine: ["Coffee", "Espresso", "Iced Coffee", "Crepes", "Desserts"],
    address: {
      "@type": "PostalAddress",
      addressLocality: BASE_CITY,
      addressRegion: BASE_REGION,
      postalCode: BASE_POSTAL,
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", latitude: 28.2442, longitude: -82.7193 },
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: { "@type": "GeoCoordinates", latitude: 28.2442, longitude: -82.7193 },
        geoRadius: "80000",
      },
      ...AREA_CITIES.map((city) => ({ "@type": "City", name: city })),
      ...AREA_REGIONS.map((name) => ({ "@type": "AdministrativeArea", name })),
    ],
    founder: { "@type": "Person", name: FOUNDER_NAME },
    hasMenu: `${base}/menu`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Sophisticated Sips catering packages",
      itemListElement: PACKAGES.map((pkg) => ({
        "@type": "Offer",
        name: pkg.name,
        description: `${pkg.summary} Starting at ${pkg.price} for ${pkg.guests}.`,
        price: pkg.priceNumber,
        priceCurrency: "USD",
        url: `${base}/pricing`,
        availability: "https://schema.org/InStock",
      })),
    },
    sameAs: [...SAME_AS],
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
  base = siteBase(),
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  area?: string;
  base?: string;
}) {
  const base = opts.base || siteBase();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: `${base}${opts.path}`,
    provider: { "@id": `${base}/#business` },
    areaServed: opts.area || "Tampa Bay, FL",
    serviceType: opts.name,
    offers: PACKAGES.map((pkg) => ({
      "@type": "Offer",
      name: pkg.name,
      price: pkg.priceNumber,
      priceCurrency: "USD",
    })),
  };
}
