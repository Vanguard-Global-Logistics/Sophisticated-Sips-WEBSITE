import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
  return ["", "/catering", "/menu", "/gallery", "/about", "/contact", "/book", "/weddings", "/schools-churches", "/private-catering-churches", "/corporate-coffee-catering", "/locations/new-port-richey", "/locations/zephyrhills", "/locations/hudson", "/faq", "/checklist", "/policies"].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === "/menu" ? "weekly" : "monthly",
    priority: p === "" ? 1 : p === "/book" ? 0.9 : 0.7,
  }));
}
