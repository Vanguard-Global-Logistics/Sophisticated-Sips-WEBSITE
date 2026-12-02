import Link from "next/link";

const TITLE = "Corporate Coffee Catering Tampa Bay | Sophisticated Sips";
const DESC =
  "Mobile espresso catering for corporate events, office appreciation days, and company meetings across Tampa Bay. Real packages from $499. Request a quote.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/corporate-coffee-catering" },
  openGraph: { title: TITLE, description: DESC, url: "/corporate-coffee-catering", type: "website", siteName: "Sophisticated Sips" },
};

const PACKAGES = [
  { name: "The Signature Bar", guests: "Up to 50 guests", price: "$499", note: "A professional espresso bar with unlimited handcrafted hot and iced drinks, premium syrups and milk choices, plus setup and breakdown.", photo: "/gallery/signature-drinks.jpg", photoPosition: "center 46%" },
  { name: "The Paris Experience", guests: "Up to 100 guests", price: "$999", note: "Everything in The Signature Bar, plus a live gourmet crepe station made fresh for every guest.", photo: "/branding/catering/Catering-Luxury.jpeg", photoPosition: "center 46%" },
  { name: "The Grand Experience", guests: "Up to 200 guests", price: "$1,999", note: "The flagship: a luxury coffee cart, premium décor and floral accents, personalized drink names, and priority staffing.", photo: "/gallery/02-trailer-event.jpg", photoPosition: "center 50%" },
];

const FAQS = [
  {
    q: "What kinds of corporate events do you cater?",
    a: "Employee appreciation days, company picnics and holiday parties, client open houses, grand openings, and team meetings or trainings — anywhere a company wants to treat its people or its guests to real coffee.",
  },
  {
    q: "Have you catered a corporate event before?",
    a: "Yes — most recently at BCI Integrated Solutions in Tampa, where the trailer set up right in their parking lot for the team.",
  },
  {
    q: "What do you need from our office to set up?",
    a: "A space to park the trailer, such as a parking lot or loading area, and reasonable access for setup and breakdown. Share your address when you request a quote and we'll confirm everything works ahead of time.",
  },
];

export default function CorporateCoffeeCatering() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="lux-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="lux-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="lux-hero__media"
          src="/gallery/bci-corporate-catering.jpg"
          alt="A line of office employees waiting for coffee at the Sophisticated Sips trailer, with the real BCI Integrated Solutions building and branded service vans in the background in Tampa"
          style={{ objectPosition: "38% 38%" }}
        />
        <div className="lux-hero__shade" />
        <div className="lux-hero__content">
          <p className="lux-kicker">Corporate coffee catering across Tampa Bay</p>
          <h1>Real espresso<br />for your next company event</h1>
          <span className="lux-script">the coffee break your office actually talks about.</span>
          <p className="lux-lead">
            A fully staffed espresso bar that comes to your office — real coffee, a friendly face,
            and a genuine perk for your team, clients, or both.
          </p>
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Request a Quote</Link>
            <Link href="/catering" className="btn btn-lux btn-ghost">View All Packages</Link>
          </div>
        </div>
      </header>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 820 }}>
          <p className="lux-kicker">A real event, not a stock photo</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(34px,5vw,54px)", margin: "10px 0 18px" }}>
            We recently catered BCI Integrated Solutions in Tampa
          </h2>
          <p>
            Sophisticated Sips brought the trailer to BCI Integrated Solutions&rsquo; Tampa office
            for a corporate catering event, parked right in their lot and serving the team fresh,
            made-to-order espresso drinks. We bring that same experience to companies throughout
            Tampa Bay: employee appreciation days, company picnics and holiday parties, client open
            houses, grand openings, and team meetings. It&rsquo;s a real perk your team will
            actually notice, not another box of bagels.
          </p>
          <p>
            Setup and breakdown are handled for you, so nobody on your team has to run a coffee
            station instead of doing their job.
          </p>
        </div>
      </section>

      <section className="lux-section lux-section--emerald">
        <div className="wrap">
          <div className="lux-section__head">
            <p className="lux-kicker">Packages</p>
            <h2 className="lux-title">Choose your experience</h2>
            <div className="lux-gold-rule" aria-hidden="true">✦</div>
            <p>Starting prices. Your quote depends on your date, office, and guest count.</p>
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
                  <Link className="btn btn-lux btn-gold" href="/book" style={{ marginTop: "auto" }}>Request a Quote</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 820 }}>
          <p className="lux-kicker">Questions</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(30px,4vw,44px)", margin: "10px 0 18px" }}>
            Corporate coffee catering, answered
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 10 }}>
            {FAQS.map((f) => (
              <div key={f.q}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 19, marginBottom: 6 }}>{f.q}</h3>
                <p>{f.a}</p>
              </div>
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
            Tell us your event date, office, and guest count and Amy will reply personally with a
            custom quote. Have questions first? See the{" "}
            <Link href="/faq" style={{ color: "#edcc83" }}>frequently asked questions</Link>.
          </p>
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Request a Quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
