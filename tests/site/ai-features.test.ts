import { describe, expect, it } from "vitest";
import { existsSync, statSync } from "node:fs";
import { AI_RATES, AI_TOP_UPS, CLIP_ALT, aiCreditRules, aiFaqs, aiForms, aiPriceLine, newSfaFaqs } from "../../src/lib/ai-features";
import { AI_GROUP_NAME, cellValue, featureGroups, planFeatureGroups, planOrder } from "../../src/lib/plans";
import { siteRoutes } from "../../src/lib/routes";

describe("AI Bundle facts", () => {
  it("covers the six forms, in the plans that have those modules", () => {
    const rows = featureGroups.find((g) => g.name === AI_GROUP_NAME)!.rows;
    const on = (form: string) =>
      planOrder.filter((p) => cellValue(rows.find((r) => r.feature.startsWith(form))!, p) === "Add-on");
    expect(aiForms).toHaveLength(6);
    expect(on("Order")).toEqual(planOrder.filter((p) => p.includes("SFA")));
    expect(on("Payment")).toEqual(on("Order"));
    expect(on("Lead")).toEqual(["CRM_WFA", "CRM_SFA"]);
    expect(on("Quotation")).toEqual(on("Lead"));
    expect(on("Expense")).toEqual(planOrder.filter((p) => p !== "CRM"));
    expect(on("Customer")).toEqual(on("Expense"));
  });

  it("is never listed as included in a plan", () => {
    for (const p of planOrder) {
      expect(planFeatureGroups(p).map((g) => g.name)).not.toContain(AI_GROUP_NAME);
    }
  });

  it("states the price of each plan and the honest limits", () => {
    expect(AI_RATES).toEqual({
      CRM: null,
      WFA: { priceInr: 750, creditsPerMonth: 100 },
      CRM_WFA: { priceInr: 1000, creditsPerMonth: 125 },
      SFA: { priceInr: 1500, creditsPerMonth: 200 },
      CRM_SFA: { priceInr: 2000, creditsPerMonth: 250 },
    });
    expect(aiPriceLine).toBe("from ₹750 per user per year");
    // The pages say "less than 70 paise each" of included credits.
    for (const r of Object.values(AI_RATES)) if (r) expect(r.priceInr / (r.creditsPerMonth * 12)).toBeLessThan(0.7);
    expect(aiCreditRules).toContain("do not carry forward");
    const text = JSON.stringify([aiFaqs, newSfaFaqs]);
    expect(text).toContain("presses Save");
    expect(text).toContain("needs internet");
    expect(text).toContain("not sold with the CRM-only plan");
    expect(text).not.toMatch(/first AI SFA|% accura|saves (itself|automatically)/i);
  });

  it("sells top-ups above the bundle's own price, cheaper in bulk", () => {
    expect(AI_TOP_UPS.map((t) => [t.credits, t.priceInr])).toEqual([[500, 600], [2000, 2000], [5000, 4500]]);
    const perCredit = AI_TOP_UPS.map((t) => t.priceInr / t.credits);
    expect(perCredit).toEqual([...perCredit].sort((a, b) => b - a));
    const included = Object.values(AI_RATES).flatMap((r) => (r ? [r.priceInr / (r.creditsPerMonth * 12)] : []));
    expect(Math.min(...perCredit)).toBeGreaterThan(Math.max(...included));
    expect(JSON.stringify(aiFaqs)).toContain("500 credits for ₹600, 2,000 credits for ₹2,000, 5,000 credits for ₹4,500");
  });

  it("has a small clip and picture for every feature", () => {
    for (const id of Object.keys(CLIP_ALT)) {
      expect(statSync(`public/clips/${id}.mp4`).size).toBeLessThan(900_000);
      expect(existsSync(`public/clips/${id}.webp`)).toBe(true);
    }
  });

  it("is in the sitemap", () => {
    expect(siteRoutes().map((r) => r.path)).toContain("/ai");
  });
});
