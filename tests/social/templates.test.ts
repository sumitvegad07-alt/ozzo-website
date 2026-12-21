import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { TEMPLATE_NAMES } from "../../src/lib/social-schema";

const dir = join(__dirname, "..", "..", "scripts", "social", "templates");

describe.each(TEMPLATE_NAMES)("template %s", (name) => {
  it("exists", () => {
    expect(existsSync(join(dir, `${name}.html`))).toBe(true);
  });

  it("carries the signature strip, so a stranger never has to guess", () => {
    expect(readFileSync(join(dir, `${name}.html`), "utf8")).toContain("<!--STRIP-->");
  });

  it("reports counts so the picture can be checked against the headline", () => {
    expect(readFileSync(join(dir, `${name}.html`), "utf8")).toContain("window.__counts");
  });
});
