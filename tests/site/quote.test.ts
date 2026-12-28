import { beforeEach, describe, expect, it, vi } from "vitest";
import { aiLine, firstPayment, quote, quoteLines, quoteText, termOrder } from "../../src/lib/quote";
import { planOrder } from "../../src/lib/plans";

const insert = vi.hoisted(() => vi.fn(async (_row: Record<string, unknown>) => ({ error: null })));
vi.mock("@supabase/supabase-js", () => ({ createClient: () => ({ from: () => ({ insert }) }) }));
vi.mock("@/lib/lead-alert", () => ({ sendLeadAlert: async () => [] }));
vi.mock("@/lib/lead-email", () => ({ sendLeadEmail: async () => undefined }));
vi.mock("@/lib/lead-db", () => ({ leadDbWarning: () => null }));

describe("AI Bundle in the quote", () => {
  it("prices the founder's own examples", () => {
    // 2 WFA users: 3,600 + 1,500 + GST
    expect(firstPayment("WFA", 2, "yearly", { withAi: true })).toMatchObject({ plan: 3600, gst: 918, total: 6018 });
    expect(aiLine("WFA", 2)).toMatchObject({ subtotal: 1500, creditsPerMonth: 200 });
    // 10 WFA users: 18,000 + 7,500 + GST
    expect(firstPayment("WFA", 10, "yearly", { withAi: true }).total).toBe(30090);
    expect(aiLine("WFA", 10)).toMatchObject({ subtotal: 7500, creditsPerMonth: 1000 });
  });

  it("grows with the team on every plan it is sold with", () => {
    const per: Record<string, [number, number]> = { WFA: [750, 100], CRM_WFA: [1000, 125], SFA: [1500, 200], CRM_SFA: [2000, 250] };
    for (const [plan, [price, credits]] of Object.entries(per)) {
      for (const users of [1, 2, 25, 100]) {
        expect(aiLine(plan as "WFA", users)).toMatchObject({ subtotal: price * users, creditsPerMonth: credits * users });
      }
    }
  });

  it("is never sold with CRM alone", () => {
    expect(aiLine("CRM", 10)).toBeNull();
    expect(firstPayment("CRM", 10, "yearly", { withAi: true }).total).toBe(quote("CRM", 10, "yearly").total);
    expect(quoteText("CRM", 10, "yearly", { withAi: true })).not.toContain("AI");
  });

  it("is charged for a full year on every term, and the lines add up", () => {
    for (const plan of planOrder) {
      for (const term of termOrder) {
        const p = firstPayment(plan, 7, term, { withAi: true, withDms: true });
        expect(p.ai?.subtotal ?? 0).toBe(aiLine(plan, 7)?.subtotal ?? 0);
        expect(p.plan + (p.ai?.subtotal ?? 0) + p.dms!.subtotal + p.gst).toBe(p.total);
      }
    }
  });

  it("leaves a quote without add-ons as it was", () => {
    expect(quoteLines("SFA", 10, "yearly").map(([k]) => k)).toEqual([
      "Plan", "Users", "Billing", "Rate", "Each yearly invoice", "Over 12 months",
    ]);
  });
});

describe("the lead from the calculator", () => {
  beforeEach(() => {
    insert.mockClear();
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "http://localhost:1");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "test");
  });
  const send = async (plan: string) => {
    const { POST } = await import("../../src/app/api/quote/route");
    const body = { name: "Test Person", phone: "9876543210", plan, users: 2, term: "yearly", withAi: true };
    const res = await POST(new Request("http://localhost/api/quote", { method: "POST", body: JSON.stringify(body) }));
    expect(res.status).toBe(200);
    return insert.mock.calls[0][0];
  };

  it("carries the AI Bundle and the full amount", async () => {
    const row = await send("WFA");
    expect(row.product_interest).toBe("WFA · Yearly · + AI Bundle");
    expect(row.message).toContain("AI credits: 200 every month for the team");
    expect(row.message).toContain("First payment, incl. GST: ₹6,018");
  });

  it("ignores the AI Bundle on CRM alone", async () => {
    const row = await send("CRM");
    expect(row.product_interest).toBe("CRM · Yearly");
    expect(row.message).not.toContain("AI");
  });
});
