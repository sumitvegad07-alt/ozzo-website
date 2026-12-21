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
