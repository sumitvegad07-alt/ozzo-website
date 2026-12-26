import { describe, expect, it } from "vitest";
import { inquirySchema, messageWithSource } from "../../src/lib/inquiry";
import { heardFromOptions } from "../../src/lib/site";
import { inquiryChatText, leadAlertLines } from "../../src/lib/whatsapp";

const lead = {
  name: "Test Person",
  email: "test@example.com",
  phone: "9000000000",
  teamSize: "6–20",
};

describe("How did you find us?", () => {
  it("is optional: missing or blank still submits", () => {
    expect(inquirySchema.safeParse(lead).success).toBe(true);
    expect(inquirySchema.safeParse({ ...lead, heardFrom: "" }).success).toBe(true);
  });

  it("accepts every listed answer and nothing else", () => {
    for (const heardFrom of heardFromOptions) {
      expect(inquirySchema.safeParse({ ...lead, heardFrom }).success).toBe(true);
    }
    expect(inquirySchema.safeParse({ ...lead, heardFrom: "x" }).success).toBe(false);
  });

  it("is saved with the message, so it reaches the lead's notes", () => {
    expect(messageWithSource("Hello", "Google search")).toBe(
      "Hello\n\nFound OZZO through: Google search",
    );
    expect(messageWithSource("", "Google search")).toBe("Found OZZO through: Google search");
    expect(messageWithSource("Hello", "")).toBe("Hello");
    expect(messageWithSource("", "")).toBeNull();
  });

  it("is in the team's alert but not in the visitor's own WhatsApp message", () => {
    const data = { ...lead, heardFrom: "Google search" };
    expect(leadAlertLines(data)).toContainEqual(["Found us through", "Google search"]);
    expect(inquiryChatText(data)).not.toContain("Google search");
  });
});
