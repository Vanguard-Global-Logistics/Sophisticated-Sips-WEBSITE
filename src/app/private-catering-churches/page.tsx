import Link from "next/link";

const TITLE = "Private Catering for Churches | Sophisticated Sips";
const DESC =
  "Mobile espresso catering for private church events across Tampa Bay — staff appreciation, retreats, dedications, and congregation celebrations. Real packages from $499.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/private-catering-churches" },
  openGraph: { title: TITLE, description: DESC, url: "/private-catering-churches", type: "website", siteName: "Sophisticated Sips" },
};

const PACKAGES = [
  { name: "The Signature Bar", guests: "Up to 50 guests", price: "$499", note: "A professional espresso bar with unlimited handcrafted hot and iced drinks, premium syrups and milk choices, plus setup and breakdown.", photo: "/gallery/signature-drinks.jpg", photoPosition: "center 46%" },
  { name: "The Paris Experience", guests: "Up to 100 guests", price: "$999", note: "Everything in The Signature Bar, plus a live gourmet crepe station made fresh for every guest.", photo: "/branding/catering/Catering-Luxury.jpeg", photoPosition: "center 46%" },
  { name: "The Grand Experience", guests: "Up to 200 guests", price: "$1,999", note: "The flagship: a luxury coffee cart, premium décor and floral accents, personalized drink names, and priority staffing.", photo: "/gallery/hero-trailer.jpg", photoPosition: "center 58%" },
];

const FAQS = [
  {
    q: "What kinds of private church events do you cater?",
    a: "Staff and pastor appreciation days, congregation celebrations, retreats, dedications and baptism receptions, volunteer thank-you events, and holiday gatherings — any private event your church is hosting for its own people.",
  },
  {
    q: "Have you catered at a church before?",
    a: "Yes — most recently a private event at Countryside Christian Church's Clearwater campus, where the trailer set up right at their Worship Center entrance.",
  },
  {
    q: "What do you need from our church to set up?",
    a: "A space to park the trailer and reasonable access for setup and breakdown. Share your location details when you request a quote and we'll confirm everything works ahead of time.",
  },
];

export default function PrivateCateringChurches() {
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
          src="/gallery/countryside-church-private-catering.jpg"
          alt="Amy Lavold handing a coffee to a guest from the Sophisticated Sips trailer, parked outside the Worship Center entrance at Countryside Christian Church's Clearwater campus"
          style={{ objectPosition: "center 40%" }}
        />
        <div className="lux-hero__shade" />
        <div className="lux-hero__content">
          <p className="lux-kicker">Private catering for churches</p>
          <h1>Real espresso<br />for your church&rsquo;s private event</h1>
          <span className="lux-script">a familiar face, right at your door.</span>
          <p className="lux-lead">
            A fully staffed espresso bar that comes to your campus for the events you host for
            your own congregation and staff — real coffee, a friendly face, and one less thing
            to plan yourself.
          </p>
          <div className="lux-actions">
            <Link href="/book" className="btn btn-lux btn-gold">Request a Quote</Link>
            <Link href="/catering" className="btn btn-lux btn-ghost">View All Packages</Link>
          </div>
        </div>
      </header>

      <section className="lux-section lux-section--deep">
        <div className="wrap lux-copy" style={{ maxWidth: 820 }}>
          <p className="lux-kicker">A real event, not a sales photo</p>
          <h2 className="lux-title" style={{ fontSize: "clamp(34px,5vw,54px)", margin: "10px 0 18px" }}>
            We recently catered a private event at Countryside Christian Church
          </h2>
          <p>
            Sophisticated Sips catered a private catering event at Countryside Christian
            Church&rsquo;s Clearwater campus, setting up right at the entrance to their Worship
            Center. It&rsquo;s the same experience we bring to churches throughout Tampa Bay for
            staff appreciation days, retreats, dedications and baptism receptions, volunteer
            thank-you events, and congregation celebrations — a real espresso bar, made fresh in
            front of everyone, instead of another folding table.
          </p>
          <p>
            Setup and breakdown are handled for you, so your staff or volunteers get to actually
            enjoy the event instead of running a coffee station.
          </p>
        </div>
      </section>

      <section className="lux-section lux-section--emerald">
        <div className="wrap">
          <div className="lux-section__head">
            <p className="lux-kicker">Packages</p>
            <h2 className="lux-title">Choose your experience</h2>
            <div className="lux-gold-rule" aria-hidden="true">✦</div>
            <p>Starting prices. Your quote depends on your date, campus, and guest count.</p>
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
            Private church catering, answered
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
            Tell us your event date, church, and guest count and Amy will reply personally with a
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
