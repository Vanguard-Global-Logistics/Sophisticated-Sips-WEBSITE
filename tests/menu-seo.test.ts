import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { enrichPublicMenuItems, publicMenuJsonLd, seoMenuDescription } from "../src/lib/menu-seo";
import { LOCATIONS } from "../src/lib/locations";

const root = path.join(__dirname, "..");

describe("specialty latte menu SEO", () => {
  it("writes rich descriptions for the named signature lattes and verified crepes", () => {
    expect(seoMenuDescription("Biscoff Latte")).toMatch(/Biscoff cookie butter/i);
    expect(seoMenuDescription("Lavender Honey Latte")).toMatch(/lavender/i);
    expect(seoMenuDescription("Smore Latte")).toMatch(/marshmallow/i);
    expect(seoMenuDescription("S'more Latte")).toMatch(/cold foam/i);
    expect(seoMenuDescription("Dirty Soda")).toMatch(/Dirty Soda/i);
    expect(seoMenuDescription("Nutella Crepe")).toMatch(/sweet crepe/i);
    expect(seoMenuDescription("Biscoff Latte")).not.toMatch(/peppermint mocha|gingerbread latte/i);
  });

  it("adds verified sweet crepes when the live catalog omits them", () => {
    const liveWithoutCrepes = [
      { category: "Signature", name: "Biscoff Latte", price_label: "$8", description: "short" },
    ];
    const enriched = enrichPublicMenuItems(liveWithoutCrepes);
    expect(enriched.some((item) => item.name === "Nutella Crepe")).toBe(true);
    expect(enriched.find((item) => item.name === "Biscoff Latte")?.description).toMatch(/cookie butter/i);
    const jsonLd = publicMenuJsonLd(enriched, "https://www.sophisticatedsips.net");
    expect(jsonLd.hasMenuSection.some((section) => section.name === "Crepes")).toBe(true);
  });

  it("weaves specialty latte language into the homepage and New Port Richey page", () => {
    const home = fs.readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
    const npr = LOCATIONS["new-port-richey"];
    const nprText = [npr.title, npr.description, npr.h1, npr.lead, ...npr.sections.flatMap((section) => section.paragraphs)].join(" ");
    expect(home).toMatch(/specialty latte/i);
    expect(home).toContain("/specialty-latte-bar");
    expect(nprText).toMatch(/specialty latte/i);
    expect(nprText).toContain("Biscoff Latte");
    expect(nprText).toContain("$499");
    expect(nprText).toContain("$999");
    expect(nprText).toContain("$1,999");
  });
});
