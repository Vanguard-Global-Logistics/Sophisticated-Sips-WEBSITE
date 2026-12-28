import Link from "next/link";
import JsonLd from "@/components/public/JsonLd";
import { specialtyLatteMenuJsonLd } from "@/lib/menu-seo";
import {
  LOCATION_LINKS,
  PACKAGES,
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
  siteBase,
} from "@/lib/seo";

const TITLE = "Specialty Latte Bar New Port Richey | Mobile Latte Catering Tampa Bay";
const DESC =
  "Specialty latte bar in New Port Richey and mobile latte bar catering across Pasco County and Tampa Bay. Biscoff Latte, Lavender Honey Latte, S'more Latte, iced latte catering, and packages from $499.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/specialty-latte-bar" },
  openGraph: { title: TITLE, description: DESC, url: "/specialty-latte-bar", type: "website", siteName: "Sophisticated Sips" },
};

const FAQS = [
  {
    q: "Do you offer a specialty latte bar in New Port Richey?",
    a: "Yes. Sophisticated Sips is Amy Lavold's mobile specialty latte bar based in New Port Richey, Florida. The staffed bar serves named craft lattes, classic espresso drinks, and iced lattes at local events.",
  },
  {
    q: "Which signature lattes can guests order?",
    a: "The named signature lattes are the Biscoff Latte, Lavender Honey Latte, and S'more Latte. Each one can be served hot or iced. Guests can also order a Café Latte, Iced Latte, Iced Macchiato, Shaken Espresso, Americano, or espresso shot.",
  },
  {
    q: "How much does mobile latte bar catering cost in Pasco County?",
    a: "The Signature Bar starts at $499 for up to 50 guests. The Paris Experience starts at $999 for up to 100 guests and includes a live sweet crepe station. The Grand Experience starts at $1,999 for up to 200 guests. Amy confirms the final quote from the date, venue, and guest count.",
  },
  {
    q: "Do you provide iced latte catering in New Port Richey?",
    a: "Yes. Iced latte catering includes Iced Latte, Iced Macchiato, Shaken Espresso, and iced versions of the Biscoff Latte, Lavender Honey Latte, and S'more Latte.",
  },
  {
    q: "Does the Paris Experience include crepes with the latte bar?",
    a: "Yes. The Paris Experience includes everything in the Signature Bar plus a live sweet crepe station. Crepes are strawberry, banana, chocolate, and Nutella combinations. There are no savory crepes.",
  },
  {
    q: "Do you bring the specialty latte bar to Tampa Bay?",
    a: "Yes. From New Port Richey, Sophisticated Sips provides craft latte catering across Pasco County and Tampa Bay, including Tampa, Clearwater, St. Petersburg, Wesley Chapel, Trinity, Hudson, and Zephyrhills. Call (813) 595-3536.",
  },
];

export default function SpecialtyLatteBarPage() {
  const base = siteBase();

  return (
    <div className="lux-page">
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Specialty Latte Bar", path: "/specialty-latte-bar" },
      ])} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd data={serviceJsonLd({
        name: "Specialty latte bar and craft latte catering",
        description: DESC,
        path: "/specialty-latte-bar",
        area: "New Port Richey, Pasco County, and Tampa Bay, FL",
      })} />
      <JsonLd data={specialtyLatteMenuJsonLd(base)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: "Sophisticated Sips specialty latte bar packages",
        url: `${base}/specialty-latte-bar`,
        itemListElement: PACKAGES.map((pkg) => ({
          "@type": "Offer",
          name: pkg.name,
          description: `${pkg.summary} Starting at ${pkg.price} for ${pkg.guests}.`,
          price: pkg.priceNumber,
          priceCurrency: "USD",
          url: `${base}/pricing`,
          availability: "https://schema.org/InStock",
        })),
      }} />

      <header className="lux-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="lux-hero__media"
          src="/gallery/signature-drinks.jpg"
          alt="Signature iced specialty lattes from Sophisticated Sips"
          style={{ objectPosition: "center 46%" }}
        />
        <div className="lux-hero__shade" />
        <div className="lux-hero__content">
          <p className="lux-kicker">New Port Richey specialty latte bar</p>
          <h1>Specialty latte bar and craft latte catering in New Port Richey</h1>
          <span className="lux-script">named lattes, published packages, and a live crepe station.</span>
          <p className="lux-lead">
            Sophisticated Sips is Amy Lavold&apos;s mobile latte bar in New Port Richey, serving Pasco County
            and Tampa Bay. Guests order the Biscoff Latte, Lavender Honey Latte, and S&apos;more Latte hot or iced,
            with transparent packages starting at $499, $999, and $1,999.
          </p>
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Book the Latte Bar</Link>
            <Link href="/pricing" className="btn btn-lux btn-ghost">See Pricing</Link>
          </div>
        </div>
      </header>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">Why hosts book this bar</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            A specialty latte bar with three things competitors rarely publish together
          </h2>
          <p>
            Hosts searching for a specialty latte bar in New Port Richey usually want more than a coffee urn
            and a handwritten chalkboard. Sophisticated Sips brings a staffed mobile latte bar with named
            signature craft lattes, published package pricing, and, on the Paris Experience, a live sweet
            crepe station. Those three details are the reason this page exists.
          </p>
          <p>
            The first advantage is the drink list. The Biscoff Latte, Lavender Honey Latte, and S&apos;more Latte
            are real signature lattes, served hot or iced. They sit beside handcrafted hot and iced espresso
            drinks: Café Latte, Americano, espresso shots, Shaken Espresso, Iced Latte, and Iced Macchiato.
            Guests who skip coffee can order Hot Chocolate, Italian sodas, or Dirty Soda.
          </p>
          <p>
            The second advantage is price clarity. The Signature Bar starts at $499 for up to 50 guests.
            The Paris Experience starts at $999 for up to 100 guests. The Grand Experience starts at $1,999
            for up to 200 guests. Amy still confirms the final quote, but hosts can compare packages before
            they send a date.
          </p>
          <p>
            The third advantage is dessert from the same vendor. The Paris Experience adds a live sweet crepe
            station with strawberry, banana, chocolate, and Nutella crepes. That combination is craft latte
            catering plus a dessert moment, not a second truck in the parking lot.
          </p>
        </div>
      </section>

      <section className="lux-section lux-section--emerald">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">Named signature lattes</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            Biscoff, Lavender Honey, and S&apos;more, hot or iced
          </h2>
          <p>
            The Biscoff Latte is espresso, milk, and Biscoff cookie butter, finished with whipped cream and
            crumbled Biscoff cookies. The Lavender Honey Latte is espresso, milk, lavender syrup, and honey,
            topped with cold foam and a dash of cinnamon. The S&apos;more Latte is espresso, milk, marshmallow
            fluff, chocolate syrup, and cold foam. None of these drinks are invented seasonal specials.
          </p>
          <p>
            Iced latte catering in New Port Richey matters because Pasco County events stay warm for most of
            the year. Guests can order those same signature lattes over ice, or they can choose an Iced Latte,
            Iced Macchiato, or Shaken Espresso. Morning events still get hot espresso. One mobile latte bar
            covers both.
          </p>
          <p>
            Review the full drink list on the <Link href="/menu" style={{ color: "#edcc83" }}>menu</Link>,
            compare <Link href="/pricing" style={{ color: "#edcc83" }}>package pricing</Link>, or start a
            request on the <Link href="/book" style={{ color: "#edcc83" }}>booking form</Link>. Local hosts
            can also read the{" "}
            <Link href="/locations/new-port-richey" style={{ color: "#edcc83" }}>New Port Richey</Link> and{" "}
            <Link href="/locations/tampa" style={{ color: "#edcc83" }}>Tampa</Link> pages.
          </p>
        </div>
      </section>

      <section className="lux-section lux-section--deep">
        <div className="wrap">
          <div className="lux-section__head">
            <p className="lux-kicker">Transparent packages</p>
            <h2 className="lux-title">Mobile latte bar packages from $499</h2>
            <div className="lux-gold-rule" aria-hidden="true">✦</div>
            <p>Starting prices for Pasco County and Tampa Bay events. Amy confirms the quote.</p>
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
          <p className="lux-kicker">Paris Experience crepes</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            Sweet crepes beside the specialty latte bar
          </h2>
          <p>
            The Paris Experience is the package that includes a live sweet crepe station. Crepes are made
            fresh for guests in strawberry, banana, chocolate, and Nutella combinations, including Nutella,
            Banana Nutella, Strawberry Nutella, Strawberry-Banana, Banana Cheesecake, and Strawberry
            Cheesecake. There are no savory crepes on this menu.
          </p>
          <p>
            That pairing is useful for weddings, showers, school appreciation days, church fellowships, and
            corporate events. Guests get a named latte, then a warm crepe, without hiring a second dessert
            vendor. The Signature Bar remains the simpler choice when the event only needs drinks. The Grand
            Experience is the larger-guest-count presentation with a luxury coffee cart, premium décor,
            personalized drink names, and priority staffing.
          </p>
        </div>
      </section>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">Pasco County and Tampa Bay</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            Mobile latte bar catering from a New Port Richey home base
          </h2>
          <p>
            Sophisticated Sips is based in New Port Richey and provides mobile latte bar catering across
            Pasco County, including Trinity, Hudson, Wesley Chapel, and Zephyrhills, plus Tampa Bay cities
            such as Tampa, Clearwater, and St. Petersburg. This is Amy Lavold&apos;s Florida business.
            The website is sophisticatedsips.net, the phone is (813) 595-3536, and the Facebook page is
            facebook.com/sophisticatedsipsfl.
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

      <section className="lux-section lux-section--emerald">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">Specialty latte bar FAQ</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            Questions hosts ask before they book a latte bar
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
