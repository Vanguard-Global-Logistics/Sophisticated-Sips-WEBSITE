import Link from "next/link";
import BrandedMenu, { type BrandedMenuItem } from "@/components/public/BrandedMenu";
import JsonLd from "@/components/public/JsonLd";
import { supabaseServer } from "@/lib/database/supabase-server";
import { DEMO_MENU } from "@/lib/demo-data";
import { enrichPublicMenuItems, publicMenuJsonLd } from "@/lib/menu-seo";
import { breadcrumbJsonLd, siteBase } from "@/lib/seo";

export const revalidate = 60;

const TITLE = "Specialty Latte Menu | Biscoff, Lavender Honey, S'more & Crepes";
const DESC =
  "Sophisticated Sips menu: Biscoff Latte, Lavender Honey Latte, S'more Latte, hot and iced espresso drinks, Hot Chocolate, Italian sodas, Dirty Soda, and sweet crepes with strawberry, banana, chocolate, and Nutella.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/menu" },
  openGraph: { title: TITLE, description: DESC, url: "/menu", type: "website", siteName: "Sophisticated Sips" },
};

async function activeMenu(): Promise<BrandedMenuItem[]> {
  const sb = await supabaseServer();
  if (!sb) return DEMO_MENU;
  const { data } = await sb
    .from("menu_items")
    .select("*")
    .eq("active", true)
    .order("category")
    .order("sort");
  // The owner-managed catalog is the source of truth. Running launch-data
  // migrations here would replace edits already made in the dashboard.
  return data?.length ? data : DEMO_MENU;
}

export default async function MenuPage() {
  const items = enrichPublicMenuItems(await activeMenu());
  const base = siteBase();
  const jsonLd = publicMenuJsonLd(items, base);

  return (
    <main className="menu-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Menu", path: "/menu" }])} />
      <JsonLd data={jsonLd} />
      <div className="wrap menu-page__wrap">
        <header className="menu-page__intro">
          <div>
            <span className="sec-kicker">Amy&apos;s current specialty latte menu</span>
            <h1 className="serif">Specialty lattes, espresso drinks, and sweet crepes</h1>
            <p>
              Every active item below is available for Amy to include in your event experience.
              Signature specialty lattes are the Biscoff Latte, Lavender Honey Latte, and S&apos;more Latte,
              served hot or iced. The bar also pours handcrafted hot and iced espresso drinks, Hot Chocolate,
              Italian sodas, and Dirty Soda. Sweet crepes with strawberry, banana, chocolate, and Nutella
              are the Paris Experience dessert menu.
            </p>
          </div>
          <div className="menu-page__actions">
            <Link className="btn btn-ghost" href="/menu/print">View printable flyer</Link>
            <Link className="btn btn-gold" href="/book">Book an event</Link>
          </div>
        </header>
        <BrandedMenu items={items} />

        <section className="menu-page__seo" aria-label="Specialty latte and crepe menu details">
          <p className="sec-kicker">Search the real menu</p>
          <h2>Named specialty lattes for New Port Richey and Tampa Bay events</h2>
          <p>
            The Biscoff Latte is espresso, milk, and Biscoff cookie butter with whipped cream and crumbled
            Biscoff cookies. The Lavender Honey Latte is espresso, milk, lavender syrup, and honey with cold
            foam and cinnamon. The S&apos;more Latte is espresso, milk, marshmallow fluff, chocolate syrup, and
            cold foam. All three signature lattes can be served hot or iced.
          </p>
          <p>
            Handcrafted hot espresso includes Café Latte, Americano, and espresso shots. Handcrafted iced
            espresso includes Shaken Espresso, Iced Latte, and Iced Macchiato. Hot Chocolate, Italian sodas,
            and Dirty Soda keep every guest included. Sweet crepes are strawberry, banana, chocolate, and
            Nutella combinations: Nutella, Banana Nutella, Strawberry Nutella, Strawberry-Banana, Banana
            Cheesecake, and Strawberry Cheesecake. There are no savory crepes and no invented seasonal lattes.
          </p>
          <p>
            Book a <Link href="/specialty-latte-bar">specialty latte bar</Link>, compare{" "}
            <Link href="/pricing">package pricing</Link> from $499, $999, and $1,999, or send the{" "}
            <Link href="/book">booking form</Link>. Call (813) 595-3536 for Amy Lavold&apos;s Florida
            Sophisticated Sips in New Port Richey.
          </p>
        </section>
      </div>
    </main>
  );
}
