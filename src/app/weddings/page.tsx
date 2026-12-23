import Link from "next/link";
import JsonLd from "@/components/public/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

const TITLE = "Mobile Espresso Bar for Weddings | Tampa Bay";
const DESC =
  "Give wedding guests a handcrafted espresso bar with a professional barista. Serving Tampa, Clearwater, St. Petersburg, Wesley Chapel and New Port Richey. Check your date.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/weddings" },
  openGraph: { title: TITLE, description: DESC, url: "/weddings", type: "website", siteName: "Sophisticated Sips" },
};

const PACKAGES = [
  { name: "The Signature Bar", guests: "Up to 50 guests", price: "$499", note: "A professional espresso bar with unlimited handcrafted hot and iced drinks, premium syrups and milk choices, plus setup and breakdown.", photo: "/gallery/signature-drinks.jpg", photoPosition: "center 46%" },
  { name: "The Paris Experience", guests: "Up to 100 guests", price: "$999", note: "Everything in The Signature Bar, plus a live gourmet crepe station made fresh for every guest.", photo: "/branding/catering/Catering-Luxury.jpeg", photoPosition: "center 46%" },
  { name: "The Grand Experience", guests: "Up to 200 guests", price: "$1,999", note: "The flagship: a luxury coffee cart, premium décor and floral accents, personalized drink names, and priority staffing.", photo: "/gallery/02-trailer-event.jpg", photoPosition: "center 50%" },
];

const FAQS = [
  {
    q: "Do you provide a mobile espresso bar for Tampa Bay weddings?",
    a: "Yes. Sophisticated Sips brings a staffed espresso bar to wedding venues in New Port Richey, Tampa, Clearwater, St. Petersburg, Wesley Chapel, Trinity, and across Tampa Bay.",
  },
  {
    q: "Can wedding guests order iced coffee?",
    a: "Yes. Wedding coffee catering includes iced coffee catering with Shaken Espresso, Iced Latte, Iced Macchiato, and iced signature lattes.",
  },
  {
    q: "What do wedding coffee packages cost?",
    a: "The Signature Bar starts at $499, the Paris Experience starts at $999 with a crepe station, and the Grand Experience starts at $1,999. Amy confirms the quote from your date, venue, and guest count.",
  },
];

export default function Weddings() {
  return (
    <div className="lux-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Weddings", path: "/weddings" }])} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd data={serviceJsonLd({
        name: "Wedding mobile espresso bar",
        description: DESC,
        path: "/weddings",
      })} />
      <header className="lux-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="lux-hero__media" src="/gallery/wedding-beach-luxury.jpg" alt="Amy Lavold pouring a latte at the Sophisticated Sips trailer, with a beach wedding ceremony softly visible in the distance" style={{ objectPosition: "center 42%" }} />
        <div className="lux-hero__shade" />
        <div className="lux-hero__content">
          <p className="lux-kicker">Weddings across Tampa Bay</p>
          <h1>A mobile espresso bar<br />for your wedding</h1>
          <span className="lux-script">coffee, crepes, and a little wow.</span>
          <p className="lux-lead">
            A styled, fully staffed espresso and crepe bar that comes to your venue, so great coffee
            becomes part of the celebration instead of a line at the back of the room.
          </p>
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Check Your Date</Link>
            <Link href="/catering" className="btn btn-lux btn-ghost">View All Packages</Link>
          </div>
        </div>
      </header>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 820 }}>
          <p className="lux-kicker">Why couples choose us</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(34px,5vw,54px)", margin: "10px 0 18px" }}>
            Your guests will remember the toast. And the latte.
          </h2>
          <p>
            Sophisticated Sips brings a professional barista and a beautifully presented espresso bar
            to your venue anywhere across Pasco, Hillsborough, and Pinellas counties. Guests order
            what they love, hot or iced, and every drink is made fresh while the party carries on.
          </p>
          <p>
            Setup and breakdown are handled for you. Add a live crepe station and the bar becomes a
            dessert moment your guests will talk about long after the cake is gone.
          </p>
        </div>
      </section>

      <section className="lux-section lux-section--emerald">
        <div className="wrap">
          <div className="lux-section__head">
            <p className="lux-kicker">Packages</p>
            <h2 className="lux-title">Choose your experience</h2>
            <div className="lux-gold-rule" aria-hidden="true">✦</div>
            <p>Starting prices. Your quote depends on your date, venue, and guest count.</p>
          </div>
          <div className="experience-grid">
            {PACKAGES.map((p) => (
              <article key={p.name} className="experience-card">
                <div className="experience-card__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.photo} alt="" style={{ objectPosition: p.photoPosition }} />
                </div>
                <div className="experience-card__body">
                  <span className="experience-card__tag">{p.guests}</span>
                  <h3>{p.name}</h3>
                  <strong style={{ color: "#e4bd68", fontFamily: "var(--font-serif)", fontSize: 18 }}>Starting at {p.price}</strong>
                  <p style={{ marginTop: 9 }}>{p.note}</p>
                  <Link className="btn btn-lux btn-gold" href="/book" style={{ marginTop: "auto" }}>Check Your Date</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 820 }}>
          <p className="lux-kicker">Where we serve</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4vw,44px)", margin: "10px 0 18px" }}>
            Based in New Port Richey, serving all of Tampa Bay
          </h2>
          <p>
            New Port Richey, Trinity, Odessa, Land O&apos; Lakes, Lutz, Wesley Chapel, Spring Hill,
            Brooksville, Tampa, Clearwater, and St. Petersburg.
          </p>
          <p>
            Tell us your date, venue, and guest count and Amy will reply personally with a custom quote.
            Have questions first? See the <Link href="/faq" style={{ color: "#edcc83" }}>frequently asked questions</Link>.
          </p>
          {FAQS.map((faq) => (
            <div key={faq.q} style={{ marginTop: 18 }}>
              <h3 style={{ color: "#edcc83", fontSize: 22, margin: "0 0 8px" }}>{faq.q}</h3>
              <p>{faq.a}</p>
            </div>
          ))}
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Request a Quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
