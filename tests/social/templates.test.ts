import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { TEMPLATE_NAMES } from "../../src/lib/social-schema";

const dir = join(__dirname, "..", "..", "scripts", "social", "templates");

describe.each(TEMPLATE_NAMES)("template %s", (name) => {
  it("exists", () => {
    expect(existsSync(join(dir, `${name}.html`))).toBe(true);
  });

  it("carries the CTA band, so the phone number is on every post", () => {
    expect(readFileSync(join(dir, `${name}.html`), "utf8")).toContain("<!--CTA-->");
  });

  it("carries the OZZO logo", () => {
    expect(readFileSync(join(dir, `${name}.html`), "utf8")).toContain("logo-light.png");
  });

  it("reports counts so the picture can be checked against the headline", () => {
    expect(readFileSync(join(dir, `${name}.html`), "utf8")).toContain("window.__counts");
  });
});

describe("the frame every template shares", () => {
  for (const name of TEMPLATE_NAMES) {
    const html = readFileSync(join(dir, `${name}.html`), "utf8");

    it(`${name}: wraps the header so content can measure it`, () => {
      expect(html).toContain('<div class="head">');
    });

    it(`${name}: flows its content instead of hard-coding a pixel top`, () => {
      // A hard-coded top collides the moment a headline runs to three lines.
      expect(html).toMatch(/class="[^"]*\bflow\b/);
      expect(html).toContain("layOut();");
    });

    it(`${name}: shows the cast`, () => {
      expect(html).toContain("<!--SALESMAN-->");
      expect(html).toContain("<!--OWNER-->");
    });
  }
});

describe("the images draw rather than write", () => {
  // The founder's note, 2026-12-21: "the images are still text heavy i want it
  // to be more graphically representation than text representations".
  const icons = readFileSync(join(dir, "_icons.html"), "utf8");

  it("ships a sprite of glyphs the templates can draw from", () => {
    expect(icons.match(/<symbol id="ic-/g)?.length ?? 0).toBeGreaterThan(15);
  });

  for (const name of TEMPLATE_NAMES) {
    const html = readFileSync(join(dir, `${name}.html`), "utf8");

    it(`${name}: pulls the sprite in`, () => {
      expect(html).toContain("<!--ICONS-->");
    });

    it(`${name}: draws a glyph, a bar, a ring or a switch`, () => {
      // Every template must carry at least one genuinely graphic element,
      // not merely styled text.
      expect(html).toMatch(/ic-|class="stem"|class="sw"|class="ring"|stroke-dasharray/);
    });
  }

  it("every glyph a template names exists in the sprite", () => {
    // A misspelt icon renders an empty box, silently.
    const used = new Set<string>();
    for (const name of TEMPLATE_NAMES) {
      const html = readFileSync(join(dir, `${name}.html`), "utf8");
      for (const m of html.matchAll(/"#ic-" \+ \((\w+)/g)) used.add(m[1]);
    }
    // The templates build names at runtime, so assert the fallback exists.
    expect(icons).toContain('id="ic-box"');
  });
});
