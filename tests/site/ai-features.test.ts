import { describe, expect, it } from "vitest";
import { existsSync, statSync } from "node:fs";
import { AI_BUNDLE, CLIP_ALT, aiFaqs, aiForms, aiPriceLine, newSfaFaqs } from "../../src/lib/ai-features";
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
    expect(on("Lead")).toEqual(planOrder.filter((p) => p.includes("CRM")));
    expect(on("Quotation")).toEqual(on("Lead"));
    expect(on("Expense")).toEqual(planOrder.filter((p) => p !== "CRM"));
    expect(on("Customer")).toEqual([...planOrder]);
  });

  it("is never listed as included in a plan", () => {
    for (const p of planOrder) {
      expect(planFeatureGroups(p).map((g) => g.name)).not.toContain(AI_GROUP_NAME);
    }
  });

  it("states one price and the honest limits", () => {
    expect(aiPriceLine).toBe("₹2,000 per user per year");
    expect(AI_BUNDLE.entriesPerUserPerMonth).toBe(150);
    const text = JSON.stringify([aiFaqs, newSfaFaqs]);
    expect(text).toContain("presses Save");
    expect(text).toContain("needs internet");
    expect(text).not.toMatch(/first AI SFA|% accura|saves (itself|automatically)/i);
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
