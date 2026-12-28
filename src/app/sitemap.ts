import type { MetadataRoute } from "next";
import { PUBLIC_PATHS } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.sophisticatedsips.net").replace(/\/+$/, "");
  return PUBLIC_PATHS.map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === "/menu" ? "weekly" : "monthly",
    priority: p === "" ? 1 : p === "/book" || p === "/pricing" || p === "/specialty-latte-bar" ? 0.9 : 0.7,
  }));
}
