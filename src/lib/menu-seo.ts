import { DEMO_MENU } from "./demo-data";
import type { BrandedMenuItem } from "../components/public/BrandedMenu";

/** Search-friendly public descriptions for verified Sophisticated Sips menu items.
 *  These overlay the owner catalog on the public /menu page only. */

const key = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .trim()
    .toLocaleLowerCase("en-US");

export const MENU_SEO_DESCRIPTIONS: Record<string, string> = {
  "biscoff latte":
    "Amy's signature Biscoff Latte layers espresso and milk with Biscoff cookie butter, then finishes the cup with whipped cream and crumbled Biscoff cookies. Order it hot or iced for a specialty latte bar in New Port Richey or anywhere the trailer travels in Tampa Bay.",
  "lavender honey latte":
    "The Lavender Honey Latte is a floral specialty latte with espresso, milk, lavender syrup, and honey, topped with cold foam and a dash of cinnamon. It is served hot or iced and is one of the named craft lattes guests ask for by name.",
  "smore latte":
    "The S'more Latte tastes like a toasted campfire dessert: espresso, milk, marshmallow fluff, chocolate syrup, and cold foam. It is a signature specialty latte, served hot or iced, and never a seasonal invention.",
  "shaken espresso":
    "Shaken Espresso is a handcrafted iced espresso drink, shaken over ice until silky and frothed. It is a bright, cold pick-me-up from the same mobile latte bar that serves hot espresso.",
  "iced latte":
    "The Iced Latte is espresso and cold milk over ice, finished to order. It is the everyday iced latte for Tampa Bay events when guests want a smooth specialty coffee without a signature flavor.",
  "iced macchiato":
    "The Iced Macchiato is a layered iced latte, with espresso poured slowly over vanilla milk. It is made to order for iced latte catering in New Port Richey and across Tampa Bay.",
  americano:
    "The Americano is rich espresso lengthened with hot water. It is the straightforward hot espresso drink for guests who want coffee flavor without a milk-forward latte.",
  "cafe latte":
    "The Café Latte is a classic hot latte: espresso with velvet-steamed milk, pulled fresh at the mobile espresso bar. It sits beside the named signature lattes for guests who want a traditional cup.",
  "espresso shot":
    "An Espresso Shot is pulled fresh and crowned with crema. Guests can order a single or double shot from the same staffed bar that serves specialty lattes.",
  "red bull italian cream soda":
    "Red Bull Italian Cream Soda is sparkling energy with heavy whipping cream and syrup, topped with whipped cream. It is a non-espresso favorite for guests who still want a crafted event drink.",
  "italian soda":
    "Italian sodas start with club soda, artisan flavor syrups, and heavy whipping cream, then finish with whipped cream. They keep non-coffee guests included at the specialty latte bar.",
  "dirty soda":
    "Dirty Soda is soda, cream, and flavor — the fun, creamy soda guests order when they want something cold without espresso. It is part of the verified Sophisticated Sips event menu.",
  "hot chocolate":
    "Hot Chocolate is real cocoa, steamed milk, and whipped topping. It is the warm non-espresso drink for children, evening events, and guests who skip coffee.",
  "hot tea":
    "Hot Tea is a curated selection of available tea flavors, served hot from the event bar for guests who want a quieter cup.",
  "red bull":
    "Red Bull is served chilled, classic or sugar-free, as a simple energy option beside the handcrafted drinks.",
  "soda pop can":
    "Soda Pop Can is an ice-cold assortment of familiar sodas for guests who want a classic canned drink.",
  water:
    "Water is bottled and chilled so every guest can stay refreshed between specialty lattes, sodas, and crepes.",
  "nutella crepe":
    "The Nutella Crepe is a warm sweet crepe filled with chocolate-hazelnut Nutella, made fresh at the Paris Experience crepe station. There are no savory crepes on this menu.",
  "banana nutella crepe":
    "The Banana Nutella Crepe pairs sweet banana with rich Nutella on a freshly made sweet crepe. It is one of the Paris Experience dessert options.",
  "strawberry nutella crepe":
    "The Strawberry Nutella Crepe layers fresh strawberry with creamy Nutella on a warm sweet crepe, made to order for the event.",
  "strawberry-banana crepe":
    "The Strawberry-Banana Crepe is a fresh fruit duo of strawberry and banana on a sweet crepe, served from the live crepe station.",
  "banana cheesecake crepe":
    "The Banana Cheesecake Crepe fills a warm sweet crepe with banana and creamy cheesecake. It is a dessert crepe, not a savory one.",
  "strawberry cheesecake crepe":
    "The Strawberry Cheesecake Crepe pairs juicy strawberry with decadent cheesecake filling on a freshly made sweet crepe.",
};

export const VERIFIED_CREPE_ITEMS: BrandedMenuItem[] = DEMO_MENU.filter((item) => item.category === "Crepes").map(
  (item) => ({
    ...item,
    description: MENU_SEO_DESCRIPTIONS[key(item.name)] || item.description,
  }),
);

export function menuItemKey(name: string) {
  return key(name);
}

export function seoMenuDescription(name: string, fallback?: string | null) {
  return MENU_SEO_DESCRIPTIONS[key(name)] || fallback || "";
}

export function enrichPublicMenuItems(items: BrandedMenuItem[]): BrandedMenuItem[] {
  const enriched = items.map((item) => ({
    ...item,
    description: seoMenuDescription(item.name, item.description) || item.description,
  }));

  const hasCrepes = enriched.some((item) => key(item.category) === "crepes" || key(item.name).includes("crepe"));
  if (hasCrepes) return enriched;
  return [...enriched, ...VERIFIED_CREPE_ITEMS];
}

export function publicMenuJsonLd(items: BrandedMenuItem[], base: string) {
  const byCategory = new Map<string, BrandedMenuItem[]>();
  for (const item of items) {
    if (!byCategory.has(item.category)) byCategory.set(item.category, []);
    byCategory.get(item.category)!.push(item);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Sophisticated Sips specialty latte and event menu",
    description:
      "Verified event menu for Amy Lavold's Florida Sophisticated Sips: Biscoff Latte, Lavender Honey Latte, S'more Latte, hot and iced espresso drinks, Hot Chocolate, Italian sodas, Dirty Soda, and sweet crepes.",
    url: `${base}/menu`,
    hasMenuSection: Array.from(byCategory.entries()).map(([category, sectionItems]) => ({
      "@type": "MenuSection",
      name: category,
      hasMenuItem: sectionItems.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        ...(item.description ? { description: item.description } : {}),
        offers: { "@type": "Offer", price: item.price_label, priceCurrency: "USD" },
      })),
    })),
  };
}

export function specialtyLatteMenuJsonLd(base: string) {
  const signatures = [
    "Biscoff Latte",
    "Lavender Honey Latte",
    "S'more Latte",
  ].map((name) => ({
    "@type": "MenuItem",
    name,
    description: seoMenuDescription(name),
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Sophisticated Sips specialty latte bar menu",
    url: `${base}/specialty-latte-bar`,
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Signature specialty lattes",
        hasMenuItem: signatures,
      },
      {
        "@type": "MenuSection",
        name: "Hot and iced espresso",
        hasMenuItem: ["Café Latte", "Iced Latte", "Iced Macchiato", "Shaken Espresso", "Americano", "Espresso Shot"].map(
          (name) => ({
            "@type": "MenuItem",
            name,
            description: seoMenuDescription(name),
          }),
        ),
      },
      {
        "@type": "MenuSection",
        name: "Sweet crepes",
        hasMenuItem: VERIFIED_CREPE_ITEMS.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
        })),
      },
    ],
  };
}
