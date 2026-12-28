import Link from "next/link";
import JsonLd from "@/components/public/JsonLd";
import { LOCATION_LINKS, PACKAGES, breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

const TITLE = "Iced Coffee Catering Tampa Bay | Mobile Espresso Bar";
const DESC =
  "Iced coffee catering in New Port Richey and Tampa Bay from Sophisticated Sips. Shaken espresso, iced lattes, iced macchiatos, and iced signature drinks for Florida events.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/iced-coffee-catering" },
  openGraph: { title: TITLE, description: DESC, url: "/iced-coffee-catering", type: "website", siteName: "Sophisticated Sips" },
};

const FAQS = [
  {
    q: "Do you offer iced coffee catering in Tampa Bay?",
    a: "Yes. Sophisticated Sips provides iced coffee catering across New Port Richey, Tampa, Clearwater, St. Petersburg, Wesley Chapel, Trinity, and the rest of the Tampa Bay service area.",
  },
  {
    q: "Which iced drinks are on the menu?",
    a: "Iced coffee catering includes Shaken Espresso, Iced Latte, Iced Macchiato, and iced versions of the Biscoff Latte, Lavender Honey Latte, and S'more Latte. Italian sodas and Dirty Soda are also available.",
  },
  {
    q: "Is iced coffee included in the catering packages?",
    a: "Yes. Hot and iced drinks are part of the Signature Bar, Paris Experience, and Grand Experience. Packages start at $499, $999, and $1,999.",
  },
  {
    q: "Can guests still order hot espresso?",
    a: "Yes. A mobile espresso bar can serve Café Latte, Americano, espresso shots, and Hot Chocolate alongside the iced menu.",
  },
];

export default function IcedCoffeeCateringPage() {
  return (
    <div className="lux-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Iced Coffee Catering", path: "/iced-coffee-catering" }])} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd data={serviceJsonLd({
        name: "Iced coffee catering",
        description: DESC,
        path: "/iced-coffee-catering",
        area: "Tampa Bay, FL",
      })} />

      <header className="lux-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="lux-hero__media" src="/gallery/signature-drinks.jpg" alt="Four signature iced espresso drinks from Sophisticated Sips" style={{ objectPosition: "center 46%" }} />
        <div className="lux-hero__shade" />
        <div className="lux-hero__content">
          <p className="lux-kicker">Florida events need cold espresso</p>
          <h1>Iced coffee catering in Tampa Bay</h1>
          <span className="lux-script">made to order, not poured from a dispenser.</span>
          <p className="lux-lead">
            Sophisticated Sips is Amy Lavold&apos;s mobile espresso bar in New Port Richey. Iced coffee catering
            is a core service for weddings, offices, schools, churches, and private parties across Tampa Bay.
          </p>
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Book Iced Coffee Catering</Link>
            <Link href="/pricing" className="btn btn-lux btn-ghost">See Pricing</Link>
          </div>
        </div>
      </header>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">Why iced coffee catering matters here</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            Tampa Bay guests order cold drinks for most of the year
          </h2>
          <p>
            A Florida wedding, a Clearwater afternoon reception, a Tampa office appreciation day, or a New Port
            Richey backyard party can all run warm. Guests still want coffee. They just want it iced. Sophisticated
            Sips treats iced coffee catering as part of the mobile espresso bar, not a side cooler of premade drinks.
          </p>
          <p>
            Each iced drink is made to order. A Shaken Espresso is a refreshing pick-me-up. An Iced Latte is
            espresso with chilled milk. An Iced Macchiato is a layered iced latte. Signature drinks can go cold
            too: the Biscoff Latte, Lavender Honey Latte, and S&apos;more Latte. Guests who want something without
            espresso can order an Italian soda, a Dirty Soda, or, when the weather turns, Hot Chocolate.
          </p>
          <p>
            Hot espresso stays on the bar for morning events and guests who still want a Café Latte, Americano,
            or espresso shot. The point of iced coffee catering is choice: one staffed bar, hot and cold, served
            at the event.
          </p>
        </div>
      </section>

      <section className="lux-section lux-section--emerald">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">The real iced menu</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            What guests can actually order
          </h2>
          <p>
            Iced espresso: Shaken Espresso, Iced Latte, and Iced Macchiato. Signature lattes, served iced or hot:
            Biscoff Latte, Lavender Honey Latte, and S&apos;more Latte. Other guest favorites: Italian sodas,
            Dirty Soda, and Hot Chocolate. This page does not invent seasonal drinks. The live menu on
            sophisticatedsips.net/menu is the source of truth.
          </p>
          <p>
            If the host wants dessert with the iced coffee service, the Paris Experience adds a live sweet crepe
            station. Crepes are strawberry, banana, chocolate, and Nutella combinations. There are no savory crepes
            on this menu.
          </p>
          <p>
            Iced coffee catering works for wedding cocktail hours, corporate parking-lot setups, school
            appreciation mornings that turn warm by noon, church events, and private parties. Setup and breakdown
            are included. Amy confirms the service window with the quote.
          </p>
          <p>
            Hosts sometimes ask whether iced coffee catering is a separate cart from the espresso bar. It is not.
            The same mobile espresso bar that pulls hot shots also makes Shaken Espresso, Iced Latte, and Iced
            Macchiato. That keeps the line simple: one trailer, one barista team, hot and cold drinks, and a
            published package price. If the event is large, the Grand Experience adds priority staffing so the
            iced line can keep moving.
          </p>
          <p>
            New Port Richey hosts often book iced coffee catering for backyard parties and school events.
            Tampa hosts often book it for office appreciation days and weddings. Clearwater and St. Petersburg
            hosts often book it for outdoor Pinellas venues. Wesley Chapel and Trinity hosts often book it for
            neighborhood and campus events. The drink list stays the same in every city.
          </p>
        </div>
      </section>

      <section className="lux-section lux-section--deep">
        <div className="wrap">
          <div className="lux-section__head">
            <p className="lux-kicker">Packages</p>
            <h2 className="lux-title">Iced coffee catering packages</h2>
            <div className="lux-gold-rule" aria-hidden="true">✦</div>
            <p>Hot and iced drinks are included. Starting prices below.</p>
          </div>
          <div className="experience-grid">
            {PACKAGES.map((pkg) => (
              <article className="experience-card" key={pkg.id}>
                <div className="experience-card__body" style={{ paddingTop: 24 }}>
                  <span className="experience-card__tag">{pkg.guests}</span>
                  <h3>{pkg.name}</h3>
                  <strong style={{ color: "#e4bd68", fontFamily: "var(--font-serif)", fontSize: 18 }}>
                    Starting at {pkg.price}
                  </strong>
                  <p style={{ marginTop: 9 }}>{pkg.summary}</p>
                  <Link className="btn btn-lux btn-gold" href="/book" style={{ marginTop: "auto" }}>Book {pkg.name}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lux-section lux-section--emerald">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">Where we pour iced coffee</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            New Port Richey, Tampa, and the rest of Tampa Bay
          </h2>
          <p>
            Sophisticated Sips is based in New Port Richey and provides iced coffee catering in Tampa, Clearwater,
            St. Petersburg, Wesley Chapel, Trinity, Hudson, Zephyrhills, and nearby Tampa Bay communities across
            Pasco, Pinellas, and Hillsborough counties. Call (813) 595-3536 or request a quote online.
          </p>
          <p>
            {LOCATION_LINKS.map((link, index) => (
              <span key={link.href}>
                <Link href={link.href} style={{ color: "#edcc83" }}>{link.label}</Link>
                {index < LOCATION_LINKS.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">Iced coffee catering FAQ</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            Questions hosts ask before they book
          </h2>
          {FAQS.map((faq) => (
            <div key={faq.q} style={{ marginBottom: 22 }}>
              <h3 style={{ color: "#edcc83", fontSize: 22, margin: "0 0 8px" }}>{faq.q}</h3>
              <p>{faq.a}</p>
            </div>
          ))}
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Request a Quote</Link>
            <Link href="/menu" className="btn btn-lux btn-ghost">View the Menu</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
