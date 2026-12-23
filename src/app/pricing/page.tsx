import Link from "next/link";
import JsonLd from "@/components/public/JsonLd";
import { PACKAGES, breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

const TITLE = "Coffee Catering Pricing | Mobile Espresso Bar Packages";
const DESC =
  "Sophisticated Sips pricing: Signature Bar $499, Paris Experience $999 with crepe station, Grand Experience $1,999. Coffee catering and iced coffee catering in New Port Richey and Tampa Bay.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/pricing" },
  openGraph: { title: TITLE, description: DESC, url: "/pricing", type: "website", siteName: "Sophisticated Sips" },
};

const FAQS = [
  {
    q: "How much does Sophisticated Sips coffee catering cost?",
    a: "The Signature Bar starts at $499 for up to 50 guests. The Paris Experience starts at $999 for up to 100 guests and includes a live crepe station. The Grand Experience starts at $1,999 for up to 200 guests. Amy confirms the final quote from your date, venue, and guest count.",
  },
  {
    q: "What is included in the Signature Bar?",
    a: "A professional mobile espresso bar with unlimited handcrafted hot and iced drinks, premium syrups and milk choices, plus setup and breakdown.",
  },
  {
    q: "Does the Paris Experience include crepes?",
    a: "Yes. The Paris Experience includes everything in the Signature Bar plus a live sweet crepe station with strawberry, banana, chocolate, and Nutella crepes.",
  },
  {
    q: "Do packages include iced coffee catering?",
    a: "Yes. Hot and iced drinks are part of the catering packages, including Shaken Espresso, Iced Latte, Iced Macchiato, and iced signature lattes.",
  },
];

export default function PricingPage() {
  return (
    <div className="lux-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd data={serviceJsonLd({
        name: "Mobile espresso bar and coffee catering packages",
        description: DESC,
        path: "/pricing",
      })} />

      <header className="lux-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="lux-hero__media" src="/branding/catering/Catering-Luxury.jpeg" alt="Sophisticated Sips catering presentation" style={{ objectPosition: "center 40%" }} />
        <div className="lux-hero__shade" />
        <div className="lux-hero__content">
          <p className="lux-kicker">Published starting prices</p>
          <h1>Coffee catering pricing</h1>
          <span className="lux-script">three packages, clearly listed.</span>
          <p className="lux-lead">
            Sophisticated Sips is Amy Lavold&apos;s mobile espresso bar in New Port Richey, serving Tampa Bay.
            These starting prices cover coffee catering and iced coffee catering for weddings, offices, schools, churches, and private events.
          </p>
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Request a Quote</Link>
            <Link href="/menu" className="btn btn-lux btn-ghost">See the Menu</Link>
          </div>
        </div>
      </header>

      <section className="lux-section lux-section--deep">
        <div className="wrap">
          <div className="lux-section__head">
            <p className="lux-kicker">Current packages</p>
            <h2 className="lux-title">Choose your experience</h2>
            <div className="lux-gold-rule" aria-hidden="true">✦</div>
            <p>Starting prices. Your quote depends on date, location, and guest count.</p>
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
                  <ul>
                    {pkg.includes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <Link className="btn btn-lux btn-gold" href="/book" style={{ marginTop: "auto" }}>Book {pkg.name}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lux-section lux-section--emerald">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">What every package covers</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            Real drinks, real service, no invented extras
          </h2>
          <p>
            Every package is built around the current Sophisticated Sips menu: espresso drinks, Shaken Espresso,
            Iced Latte, Iced Macchiato, Biscoff Latte, Lavender Honey Latte, S&apos;more Latte, Hot Chocolate,
            Italian sodas, and Dirty Soda. Signature lattes can be served hot or iced. Iced coffee catering is
            included in the drink service rather than sold as a separate mystery add-on.
          </p>
          <p>
            The Paris Experience is the package that includes the live crepe station. Crepes are sweet:
            strawberry, banana, chocolate, and Nutella combinations from the current menu. The Grand Experience
            is the flagship presentation for larger guest counts, with a luxury coffee cart, premium décor,
            personalized drink names, and priority staffing.
          </p>
          <p>
            Sophisticated Sips is based in New Port Richey and serves Tampa, Clearwater, St. Petersburg,
            Wesley Chapel, Trinity, Hudson, Zephyrhills, and the rest of the Tampa Bay service area.
            Call (813) 595-3536 or send the booking form. Amy replies personally.
          </p>
        </div>
      </section>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">Pricing questions</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            Package FAQ
          </h2>
          {FAQS.map((faq) => (
            <div key={faq.q} style={{ marginBottom: 22 }}>
              <h3 style={{ color: "#edcc83", fontSize: 22, margin: "0 0 8px" }}>{faq.q}</h3>
              <p>{faq.a}</p>
            </div>
          ))}
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Book an Event</Link>
            <Link href="/catering" className="btn btn-lux btn-ghost">View Catering</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
