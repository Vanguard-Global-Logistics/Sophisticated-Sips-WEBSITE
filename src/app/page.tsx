import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/public/Reveal";
import JsonLd from "@/components/public/JsonLd";
import { supabaseServer } from "@/lib/database/supabase-server";
import { LOCATION_LINKS, PACKAGES, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

export const revalidate = 300;

const has = (rel: string) => fs.existsSync(path.join(process.cwd(), "public", rel));

const GALLERY = [
  ["gallery/01-latte-art.jpg", "Latte art close-up"],
  ["gallery/02-trailer-event.jpg", "The trailer at an evening event"],
  ["gallery/03-barista-pour.jpg", "Barista pouring latte art"],
  ["gallery/04-bottle-display.jpg", "Bottled coffee display"],
  ["gallery/05-espresso-pour.jpg", "Espresso pouring close-up"],
] as const;

const HOME_FAQS = [
  {
    q: "What is Sophisticated Sips?",
    a: "Sophisticated Sips is Amy Lavold's family-owned specialty latte bar and mobile espresso bar based in New Port Richey, Florida. The trailer provides coffee catering, specialty latte catering, and iced coffee catering across Tampa Bay.",
  },
  {
    q: "Which specialty lattes do you serve?",
    a: "The named signature lattes are the Biscoff Latte, Lavender Honey Latte, and S'more Latte, served hot or iced, alongside Café Latte, Iced Latte, and other handcrafted espresso drinks.",
  },
  {
    q: "Do you offer iced coffee catering?",
    a: "Yes. Iced coffee catering includes Shaken Espresso, Iced Latte, Iced Macchiato, and iced signature lattes, served from the same mobile espresso bar as the hot drinks.",
  },
  {
    q: "How much does coffee catering cost?",
    a: "The Signature Bar starts at $499 for up to 50 guests, the Paris Experience starts at $999 for up to 100 guests with a crepe station, and the Grand Experience starts at $1,999 for up to 200 guests.",
  },
];

export const metadata = {
  title: "Specialty Latte Bar & Mobile Espresso Catering | New Port Richey & Tampa Bay",
  description:
    "Sophisticated Sips is Amy Lavold's specialty latte bar in New Port Richey. Biscoff Latte, Lavender Honey Latte, S'more Latte, coffee catering, and iced latte catering for Tampa Bay events. Packages from $499.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Specialty Latte Bar & Mobile Espresso Catering | New Port Richey & Tampa Bay",
    description:
      "Specialty latte bar, mobile espresso, coffee catering, and iced latte catering from New Port Richey across Tampa Bay. Signature Bar from $499.",
    type: "website",
    url: "/",
    siteName: "Sophisticated Sips",
  },
};

export default async function Home() {
  const sb = await supabaseServer();
  let settings: any = null;
  if (sb) {
    const { data } = await sb.from("business_settings").select("phone,service_area").eq("id", 1).maybeSingle();
    settings = data;
  }
  const heroImg = has("gallery/hero-trailer.jpg");
  const sigImg = has("gallery/signature-drinks.jpg");

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />
      <JsonLd data={faqJsonLd(HOME_FAQS)} />

      <header className="trailer-hero">
        {heroImg && <div className="trailer-hero__backdrop" aria-hidden="true" />}
        <div className="trailer-hero__scene">
          {heroImg ? (
            <Image
              className="trailer-hero__image"
              src="/gallery/hero-trailer.jpg"
              alt="The real Sophisticated Sips mobile espresso trailer ready to serve at an evening event"
              fill
              priority
              sizes="(max-width: 820px) 100vw, 1147px"
            />
          ) : (
            <div className="trailer-hero__fallback" aria-hidden="true" />
          )}
          <div className="trailer-hero__shade" aria-hidden="true" />
        </div>

        <div className="trailer-hero__bar">
          <div className="trailer-hero__copy">
            <p className="kick">New Port Richey specialty latte bar</p>
            <h1>Specialty latte bar, mobile espresso, and iced coffee catering in New Port Richey and Tampa Bay</h1>
            <p>
              Sophisticated Sips is Amy Lavold&apos;s family-owned specialty latte and coffee catering trailer,
              serving weddings, corporate events, schools, churches, and private parties across Tampa Bay.
            </p>
          </div>
          <div className="trailer-hero__actions">
            <Link href="/book" className="btn btn-lux btn-gold">Book an Event</Link>
            <Link href="/pricing" className="btn btn-lux btn-ghost">View Packages</Link>
          </div>
        </div>
      </header>

      <section className="home-seo" aria-label="Mobile espresso bar and coffee catering">
        <div className="wrap">
          <p className="sec-kicker" style={{ textAlign: "left" }}>Specialty lattes from New Port Richey</p>
          <h2>A staffed specialty latte bar and mobile espresso bar for Tampa Bay events</h2>
          <div className="home-seo__copy">
            <p>
              Sophisticated Sips brings a real espresso bar to the event instead of asking guests to settle
              for a coffee urn. Amy Lavold owns this Florida business from New Port Richey. Call
              (813) 595-3536 or book at sophisticatedsips.net for weddings, corporate events, schools,
              churches, and private parties.
            </p>
            <p>
              Coffee catering means a barista, a styled bar, and drinks made to order. Guests can choose a
              Café Latte, Americano, or espresso shot, or they can go cold. Iced coffee catering is part of
              the regular service: Shaken Espresso, Iced Latte, and Iced Macchiato. The specialty lattes
              guests ask for by name are the Biscoff Latte, Lavender Honey Latte, and S&apos;more Latte,
              served hot or iced. Italian sodas, Dirty Soda, and Hot Chocolate keep every guest included.
            </p>
            <p>
              The Paris Experience adds a live sweet crepe station with strawberry, banana, chocolate, and
              Nutella crepes. Packages start at $499, $999, and $1,999. Setup and breakdown are handled for
              you. Whether the event is a Tampa wedding, a Clearwater office morning, or a New Port Richey
              celebration, the trailer arrives as a complete specialty latte bar for coffee catering and
              iced latte catering. See the <Link href="/specialty-latte-bar">specialty latte bar</Link> page
              for the full craft-latte offer.
            </p>
          </div>
        </div>
      </section>

      <section className="sig" aria-label="Where Sophisticated Sips travels" style={{ padding: "70px 0" }}>
        <div className="wrap">
          <p className="sec-kicker" style={{ textAlign: "left" }}>Where We Travel</p>
          <h2 style={{ maxWidth: 720 }}>Serving Tampa Bay from New Port Richey</h2>
          <p className="copy" style={{ maxWidth: 720, marginTop: 14 }}>
            From our home in New Port Richey, Sophisticated Sips travels across Tampa Bay for coffee catering
            and iced coffee catering. We serve Tampa, Clearwater, St. Petersburg, Wesley Chapel, Trinity,
            Land O&apos; Lakes, Odessa, Lutz, Spring Hill, Brooksville, Zephyrhills, and Hudson, plus Pasco,
            Pinellas, and Hillsborough counties. Don&apos;t see your city listed?{" "}
            <Link href="/book">Ask us</Link> — we&apos;re often happy to make the drive.
          </p>
          <p className="home-seo__cities">
            {LOCATION_LINKS.map((link, index) => (
              <span key={link.href}>
                <Link href={link.href}>{link.label}</Link>
                {index < LOCATION_LINKS.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="home-proof" aria-label="The Sophisticated Sips experience">
        <div className="home-proof__grid">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gallery/05-espresso-pour.jpg" alt="Espresso pouring into a Sophisticated Sips cup" />
            <figcaption><b>Crafted with care</b><span>Fresh espresso and café-level presentation.</span></figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/branding/catering/Catering-Luxury.jpeg"
              alt="A fresh strawberry and chocolate crepe"
              style={{ objectPosition: "center 54%" }}
            />
            <figcaption><b>Made fresh for guests</b><span>Sweet crepes prepared as part of the experience.</span></figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gallery/hero-trailer.jpg" alt="Sophisticated Sips mobile espresso trailer at an event" />
            <figcaption><b>Mobile and unforgettable</b><span>A complete luxury café brought directly to your event.</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="sig">
        <div className="wrap sig-grid">
          <Reveal>
            <div>
              <p className="sec-kicker" style={{ textAlign: "left" }}>Our Menu</p>
              <h2>Signature specialty lattes</h2>
              <span className="script">made to impress</span>
              <p className="copy">
                The Biscoff Latte, Lavender Honey Latte, and S&apos;more Latte lead the specialty latte menu.
                Iced espresso, classic hot drinks, Italian sodas, Dirty Soda, and Hot Chocolate fill out
                the bar for coffee catering and iced latte catering.
              </p>
              <div className="lux-actions">
                <Link href="/menu" className="btn btn-lux btn-gold">View Full Menu</Link>
                <Link href="/specialty-latte-bar" className="btn btn-lux btn-ghost">Specialty Latte Bar</Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="sig-photo">
              {sigImg ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src="/gallery/signature-drinks.jpg" alt="Four signature iced espresso drinks topped with whipped cream" />
              ) : (
                <div className="gal-fallback" style={{ aspectRatio: "3/2" }}>✦</div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="home-seo home-seo--packages" aria-label="Catering packages">
        <div className="wrap">
          <p className="sec-kicker" style={{ textAlign: "left" }}>Packages</p>
          <h2>Coffee catering packages from $499</h2>
          <div className="home-seo__copy">
            <p>
              The Signature Bar starts at $499 for up to 50 guests. The Paris Experience starts at $999 for
              up to 100 guests and adds the crepe station. The Grand Experience starts at $1,999 for up to
              200 guests. Amy confirms the quote from your date, venue, and guest count.
            </p>
            <p>
              Wedding hosts use the bar after dinner. Corporate hosts use it for appreciation days, including
              a recent Tampa event at BCI Integrated Solutions. Schools, churches, and private hosts book
              shorter windows. Review <Link href="/pricing">pricing</Link>,{" "}
              <Link href="/specialty-latte-bar">specialty latte bar</Link>,{" "}
              <Link href="/iced-coffee-catering">iced coffee catering</Link>, or the{" "}
              <Link href="/locations/tampa">Tampa</Link> and{" "}
              <Link href="/locations/new-port-richey">New Port Richey</Link> pages, then send the booking form.
            </p>
          </div>
          <div className="home-seo__packages">
            {PACKAGES.map((pkg) => (
              <article key={pkg.id}>
                <h3>{pkg.name}</h3>
                <strong>{pkg.price}</strong>
                <span>{pkg.guests}</span>
                <p>{pkg.summary}</p>
              </article>
            ))}
          </div>
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Request a Quote</Link>
            <Link href="/pricing" className="btn btn-lux btn-ghost">See Full Pricing</Link>
          </div>
        </div>
      </section>

      <section className="gal">
        <div className="wrap">
          <p className="sec-kicker" style={{ textAlign: "center" }}>A Glimpse of Our Events</p>
          <Reveal>
            <div className="gal-grid">
              {GALLERY.map(([src, alt]) => (
                <div className="gal-item" key={src}>
                  {has(src) ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={`/${src}`} alt={alt} loading="lazy" decoding="async" />
                  ) : (
                    <div className="gal-fallback">✦</div>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
          <div style={{ textAlign: "center", marginTop: 30 }}>
            <Link href="/gallery" className="btn btn-lux btn-ghost">View Gallery</Link>
          </div>
        </div>
      </section>

      <section className="home-seo" aria-label="Homepage FAQ">
        <div className="wrap">
          <p className="sec-kicker" style={{ textAlign: "left" }}>FAQ</p>
          <h2>Questions Tampa Bay hosts ask</h2>
          <div className="home-seo__copy">
            {HOME_FAQS.map((faq) => (
              <p key={faq.q}><b>{faq.q}</b> {faq.a}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="cta2">
        <div className="wrap cta2-grid">
          <div>
            <span className="script">Let&rsquo;s make your event</span>
            <h2>Unforgettable</h2>
          </div>
          <div className="mid">
            Our team is ready to bring the <b style={{ color: "var(--gold-light)" }}>Sophisticated Sips</b> specialty
            latte bar, mobile espresso, coffee catering, and iced coffee catering to you.
            <div style={{ marginTop: 18 }}>
              <Link href="/book" className="btn btn-lux btn-gold">Book an Event</Link>
            </div>
          </div>
          <div className="contact-list">
            {settings?.phone && (
              <a href={`tel:${settings.phone}`}>
                <svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
                {settings.phone}
              </a>
            )}
            <span>
              <svg viewBox="0 0 24 24"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
              Serving {settings?.service_area || "New Port Richey & Tampa Bay"} &amp; beyond
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
