import Link from "next/link";
import JsonLd from "@/components/public/JsonLd";
import { LOCATION_LINKS, PACKAGES, breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import type { LocationPageContent } from "@/lib/locations";

export default function LocationLanding({ page }: { page: LocationPageContent }) {
  const path = `/locations/${page.slug}`;
  return (
    <div className="lux-page">
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Locations", path: "/locations/new-port-richey" },
        { name: page.city, path },
      ])} />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <JsonLd data={serviceJsonLd({
        name: `Mobile espresso bar and coffee catering in ${page.city}`,
        description: page.description,
        path,
        area: `${page.city}, FL`,
      })} />

      <header className="lux-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="lux-hero__media" src={page.heroImage} alt={page.heroAlt} style={{ objectPosition: "center 54%" }} />
        <div className="lux-hero__shade" />
        <div className="lux-hero__content">
          <p className="lux-kicker">{page.kicker}</p>
          <h1>{page.h1}</h1>
          <span className="lux-script">{page.script}</span>
          <p className="lux-lead">{page.lead}</p>
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Request a Quote</Link>
            <Link href="/pricing" className="btn btn-lux btn-ghost">See Pricing</Link>
          </div>
        </div>
      </header>

      {page.sections.map((section, index) => (
        <section key={section.heading} className={`lux-section ${index % 2 === 0 ? "lux-section--deep" : "lux-section--emerald"}`}>
          <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
            <p className="lux-kicker">{page.city}, {page.county}</p>
            <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}

      <section className="lux-section lux-section--deep">
        <div className="wrap">
          <div className="lux-section__head">
            <p className="lux-kicker">Packages for {page.city}</p>
            <h2 className="lux-title">Coffee catering starting prices</h2>
            <div className="lux-gold-rule" aria-hidden="true">✦</div>
            <p>Amy confirms the final quote from your date, venue, and guest count.</p>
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
          <p className="lux-kicker">Questions from {page.city} hosts</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4.4vw,48px)", margin: "10px 0 18px" }}>
            {page.city} coffee catering FAQ
          </h2>
          {page.faqs.map((faq) => (
            <div key={faq.q} style={{ marginBottom: 22 }}>
              <h3 style={{ color: "#edcc83", fontSize: 22, margin: "0 0 8px" }}>{faq.q}</h3>
              <p>{faq.a}</p>
            </div>
          ))}
          <p>
            Also see the <Link href="/specialty-latte-bar" style={{ color: "#edcc83" }}>specialty latte bar</Link>,{" "}
            <Link href="/iced-coffee-catering" style={{ color: "#edcc83" }}>iced coffee catering</Link>,{" "}
            <Link href="/menu" style={{ color: "#edcc83" }}>the full menu</Link>, and{" "}
            <Link href="/pricing" style={{ color: "#edcc83" }}>package pricing</Link>.
          </p>
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Request a Quote</Link>
            <Link href="/faq" className="btn btn-lux btn-ghost">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 860 }}>
          <p className="lux-kicker">Tampa Bay service area</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(28px,4vw,42px)", margin: "10px 0 18px" }}>
            Other cities we serve
          </h2>
          <p>
            {LOCATION_LINKS.filter((link) => link.href !== path).map((link, index, list) => (
              <span key={link.href}>
                <Link href={link.href} style={{ color: "#edcc83" }}>{link.label}</Link>
                {index < list.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>
    </div>
  );
}
