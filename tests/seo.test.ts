import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { BOOKING_PACKAGES, FORBIDDEN_SOCIAL_FRAGMENTS, PACKAGES, PUBLIC_PATHS, SAME_AS, businessJsonLd } from "../src/lib/seo";
import { LOCATIONS, locationWordCount } from "../src/lib/locations";

const root = path.join(__dirname, "..");

function walk(dir: string, files: string[] = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

describe("Florida entity identity", () => {
  it("never references the unrelated New York social handles", () => {
    const files = walk(path.join(root, "src")).concat(walk(path.join(root, "public")));
    const hits: string[] = [];
    for (const file of files) {
      if (!/\.(ts|tsx|js|jsx|txt|json|md|html)$/.test(file)) continue;
      if (file.endsWith(`${path.sep}lib${path.sep}seo.ts`)) continue;
      const text = fs.readFileSync(file, "utf8");
      for (const fragment of FORBIDDEN_SOCIAL_FRAGMENTS) {
        if (text.includes(fragment)) hits.push(`${file}: ${fragment}`);
      }
    }
    expect(hits).toEqual([]);
  });

  it("keeps sameAs on confirmed Florida profiles only", () => {
    expect(SAME_AS.join(" ")).not.toMatch(/sophisticated_sips|sophisticatedsnacksfl/);
    expect(SAME_AS).toContain("https://www.facebook.com/sophisticatedsipsfl/");
    const schema = businessJsonLd("https://www.sophisticatedsips.net");
    expect(schema.sameAs).toEqual([...SAME_AS]);
    expect(schema.telephone).toBe("+18135953536");
    expect(schema.hasOfferCatalog.itemListElement).toHaveLength(3);
  });
});

describe("booking packages", () => {
  it("lists the current Signature, Paris, and Grand packages", () => {
    const form = fs.readFileSync(path.join(root, "src/components/public/BookingForm.tsx"), "utf8");
    expect(form).not.toMatch(/The Espresso Hour|The Golden Event|Corporate Perk/);
    expect(BOOKING_PACKAGES).toEqual([
      "Not sure yet",
      "Signature Bar — $499 (up to 50 guests)",
      "Paris Experience — $999 (up to 100 guests, includes crepe station)",
      "Grand Experience — $1,999 (up to 200 guests)",
    ]);
    expect(PACKAGES.map((pkg) => pkg.priceNumber)).toEqual([499, 999, 1999]);
  });
});

describe("LLM and local landing coverage", () => {
  it("publishes a factual llms.txt", () => {
    const text = fs.readFileSync(path.join(root, "public/llms.txt"), "utf8");
    expect(text).toContain("New Port Richey");
    expect(text).toContain("(813) 595-3536");
    expect(text).toContain("Signature Bar — $499");
    expect(text).toContain("Paris Experience — $999");
    expect(text).toContain("Grand Experience — $1,999");
    expect(text).toContain("Iced coffee catering");
    expect(text).toContain("Biscoff Latte");
    expect(text).toContain("Lavender Honey Latte");
    expect(text).toContain("specialty-latte-bar");
    expect(text).toContain("Specialty latte bar");
    expect(text).toContain("Pasco County");
    expect(text).not.toMatch(/peppermint mocha|gingerbread latte/i);
  });

  it("keeps every city page above 600 words of unique copy", () => {
    for (const page of Object.values(LOCATIONS)) {
      expect(locationWordCount(page), page.slug).toBeGreaterThanOrEqual(600);
    }
  });

  it("includes new public routes in the sitemap source list", () => {
    expect(PUBLIC_PATHS).toEqual(expect.arrayContaining([
      "/pricing",
      "/iced-coffee-catering",
      "/specialty-latte-bar",
      "/locations/tampa",
      "/locations/clearwater",
      "/locations/st-petersburg",
      "/locations/wesley-chapel",
      "/locations/trinity",
    ]));
  });
});
