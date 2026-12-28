import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit, Great_Vibes } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Nav from "@/components/public/Nav";
import Concierge from "@/components/ai/Concierge";
import KaiIntro from "@/components/ai/KaiIntro";
import Link from "next/link";
import { supabaseAdmin } from "@/lib/database/supabase-server";
import JsonLd from "@/components/public/JsonLd";
import { LOCATION_LINKS, businessJsonLd } from "@/lib/seo";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

// GA4 property "Sophisticated Sips", created 2026-08-24.
const GA_MEASUREMENT_ID = "G-789M5SH16K";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Specialty Latte Bar & Mobile Espresso Catering | New Port Richey & Tampa Bay",
  description:
    "Sophisticated Sips is Amy Lavold's specialty latte bar in New Port Richey. Biscoff Latte, Lavender Honey Latte, S'more Latte, coffee catering, and iced latte catering for Tampa Bay events. Packages from $499.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Specialty Latte Bar & Mobile Espresso Catering | New Port Richey & Tampa Bay",
    description: "Specialty latte bar, mobile espresso, coffee catering, and iced latte catering from New Port Richey across Tampa Bay.",
    type: "website",
    url: SITE,
    siteName: "Sophisticated Sips",
  },
  robots: process.env.NEXT_PUBLIC_APP_ENV === "production"
    ? { index: true, follow: true }
    : { index: false, follow: false }, // staging/preview must never be indexed
  verification: { google: "qm1EFdUY6onv9_Q4lFxFn73-22j9FKOfTadHaEDx5iA" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A2423",
};

async function nextAppearance() {
  const db = supabaseAdmin();
  if (!db) return null;
  const today = new Date().toISOString().slice(0, 10);
  const { data } = await db
    .from("public_appearances")
    .select("location_name,address,event_date,start_time,end_time")
    .eq("active", true)
    .gte("event_date", today)
    .order("event_date", { ascending: true })
    .limit(1)
    .maybeSingle();
  return data;
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const appearance = await nextAppearance();
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable} ${script.variable}`}>
      <body>
        {process.env.NEXT_PUBLIC_APP_ENV === "production" && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
        {process.env.NEXT_PUBLIC_APP_ENV !== "production" && (
          <div role="status" className="staging-banner no-print" style={{
            background: "repeating-linear-gradient(45deg,#C9A45C,#C9A45C 14px,#B0713E 14px,#B0713E 28px)",
            color: "#14100C", textAlign: "center", fontWeight: 700, fontSize: 13,
            letterSpacing: ".08em", padding: "8px 12px",
          }}>
            ⚠ STAGING MODE — test site. No real payments, no real customer emails.
          </div>
        )}
        <JsonLd data={businessJsonLd()} />
        <a href="#main" className="skip-link">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <footer className="lux-footer">
          <div className="wrap lux-footer__main">
            <div className="lux-footer__brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/sophisticated-sips-ornate-wordmark.svg" alt="Sophisticated Sips" />
              <span>Specialty latte bar, mobile espresso, coffee catering &amp; iced coffee catering across Tampa Bay</span>
            </div>
            <div className="lux-footer__links" aria-label="Footer navigation">
              <Link href="/catering">Catering</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/iced-coffee-catering">Iced Coffee Catering</Link>
              <Link href="/specialty-latte-bar">Specialty Latte Bar</Link>
              <Link href="/weddings">Weddings</Link>
              <Link href="/schools-churches">Schools &amp; Churches</Link>
              <Link href="/private-catering-churches">Private Catering &amp; Churches</Link>
              <Link href="/corporate-coffee-catering">Corporate Catering</Link>
              <Link href="/menu">Menu</Link>
              <Link href="/gallery">Gallery</Link>
              <Link href="/about">About</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/checklist">Free Checklist</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/policies">Policies</Link>
              {LOCATION_LINKS.map((link) => (
                <Link key={link.href} href={link.href}>{link.label}</Link>
              ))}
              <a href="https://www.facebook.com/sophisticatedsipsfl/">Facebook</a>
              <a href="https://www.yelp.com/biz/sophisticated-sips-new-port-richey">Yelp</a>
            </div>
            <div className="lux-footer__book">
              <span className="lux-script">Let&apos;s make it unforgettable.</span>
              <Link className="btn btn-lux btn-gold" href="/book">Reserve Your Experience</Link>
            </div>
          </div>
          <div className="wrap lux-footer__legal">
            <span>© {new Date().getFullYear()} Sophisticated Sips. All rights reserved.</span>
            <span>Family-owned by Amy Lavold · <a href="tel:+18135953536">(813) 595-3536</a></span>
          </div>
        </footer>
        <KaiIntro />
        <Concierge nextAppearance={appearance} />
      </body>
    </html>
  );
}
