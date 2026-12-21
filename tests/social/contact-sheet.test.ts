import { describe, expect, it } from "vitest";
import { sheetHtml } from "../../scripts/social/contact-sheet";

const entry = {
  id: "sfa-beat-coverage",
  line: "SFA",
  template: "live-beat",
  file: "2026-12-22-sfa-beat-coverage.jpg",
  headline: "Nine stops planned. Four done by lunch.",
  linkedin: "LinkedIn caption text",
  facebook: "Facebook caption text",
  instagram: "Instagram caption text",
  altText: "alt text here",
};

describe("sheetHtml", () => {
  it("shows every post", () => {
    const html = sheetHtml([entry, { ...entry, id: "two", file: "two.jpg" }], "2026-12-22");
    expect(html).toContain("2026-12-22-sfa-beat-coverage.jpg");
    expect(html).toContain("two.jpg");
  });

  it("shows the caption for each platform, because each one reads differently", () => {
    const html = sheetHtml([entry], "2026-12-22");
    for (const t of ["LinkedIn caption text", "Facebook caption text", "Instagram caption text"]) {
      expect(html).toContain(t);
    }
  });

  it("shows the alt text, which is the part nobody checks", () => {
    expect(sheetHtml([entry], "2026-12-22")).toContain("alt text here");
  });

  it("escapes copy so an apostrophe or a < cannot break the page", () => {
    const html = sheetHtml([{ ...entry, headline: 'He said <b>"no"</b> & left' }], "2026-12-22");
    expect(html).toContain("&lt;b&gt;");
    expect(html).not.toContain("<b>&quot;no");
  });

  it("counts the posts, so a short bank is obvious at a glance", () => {
    expect(sheetHtml([entry, { ...entry, id: "two" }], "2026-12-22")).toContain("2 posts");
  });
});
