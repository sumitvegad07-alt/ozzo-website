import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { checkBank } from "../../scripts/social/check";
import type { SocialTopic } from "../../src/lib/social-schema";

let templateDir: string;
let scriptDir: string;

beforeAll(() => {
  const root = mkdtempSync(join(tmpdir(), "social-check-"));
  templateDir = join(root, "templates");
  scriptDir = join(root, "video");
  mkdirSync(templateDir);
  mkdirSync(join(scriptDir, "C6-plan-a-beat"), { recursive: true });
  writeFileSync(join(templateDir, "live-beat.html"), "<html></html>");
  // The real sprite holds 25 glyphs; the harness needs only the ones it names.
  writeFileSync(
    join(templateDir, "_icons.html"),
    '<svg><symbol id="ic-box"></symbol><symbol id="ic-pin"></symbol></svg>',
  );
});

function base(): SocialTopic {
  return {
    id: "sfa-beat-coverage",
    line: "SFA",
    template: "live-beat",
    sourceScript: "C6-plan-a-beat",
    headline: "Nine stops planned. Four done by lunch.",
    subhead: "Rajesh Patel, Rajkot beat",
    data: { stops: 9, done: 4 },
    expect: { stops: 9, done: 4 },
    caption: {
      lead: "A beat plan in a field sales app shows outlet coverage as it happens.",
      body: "Rajesh had nine outlets on today's beat plan.",
      cta: "See how beat plans work",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#FieldSales", "#SFA", "#BeatPlan"],
      facebook: ["#A", "#B", "#C", "#D", "#E"],
      instagram: ["#A", "#B", "#C"],
    },
    altText: "A map of nine shop stops, four marked done.",
  };
}

const opts = () => ({ templateDir, scriptDir });

describe("checkBank", () => {
  it("passes a sound bank", () => {
    expect(checkBank([base()], opts())).toEqual([]);
  });

  it("still reports a sourceScript folder that is missing", () => {
    const t = base();
    t.sourceScript = "Z9-no-such-script";

    expect(checkBank([t], opts()).join()).toMatch(/sourceScript/i);
  });

  it("skips the sourceScript check entirely when no scriptDir is given", () => {
    // The scripts live in C:\Wacrm\docs\marketing\video, OUTSIDE this repo
    // and tracked by nothing in it. In GitHub Actions that folder does not
    // exist, so passing it would fail all 34 topics and the daily job would
    // never run. Omitting it is how CI says "cannot verify provenance here".
    const t = base();
    t.sourceScript = "Z9-no-such-script";

    expect(checkBank([t], { templateDir })).toEqual([]);
  });

  it("checks everything else even with no scriptDir", () => {
    // The skip must be narrow. A missing template is still a problem when the
    // scripts folder is absent, or CI would wave through a broken bank.
    // A VALID template name whose .html is not on disk. An invalid NAME is
    // caught earlier by the schema, which is a different branch — the one
    // being pinned here is the missing-file check.
    const t = base();
    t.template = "day-report";

    expect(checkBank([t], { templateDir }).join()).toMatch(/template file/i);
  });

  it("catches a duplicate id", () => {
    const problems = checkBank([base(), base()], opts());
    expect(problems.join()).toMatch(/duplicate id/i);
  });

  it("catches a CTA route that does not exist on the site", () => {
    const t = base();
    t.caption.link = "/products/wfa";
    expect(checkBank([t], opts()).join()).toMatch(/not a route/i);
  });

  it("stops a WFA post sending people to another line's product page", () => {
    const t = base();
    t.line = "WFA";
    t.caption.link = "/products/sfa";
    expect(checkBank([t], opts()).join()).toMatch(/WFA/);
  });

  it("lets a WFA post link to a real page that is not a product page", () => {
    // The tracking page exists and is the right destination for a tracking
    // post. An allowlist of /plans and /contact used to forbid it.
    const t = base();
    t.line = "WFA";
    t.caption.link = "/salesman-location-tracking-software";
    expect(checkBank([t], opts()).join()).not.toMatch(/product page/);
  });

  it("catches a missing template file", () => {
    const t = base();
    t.template = "day-report";
    expect(checkBank([t], opts()).join()).toMatch(/template file/i);
  });

  it("catches a sourceScript folder that is not there", () => {
    const t = base();
    t.sourceScript = "C99-does-not-exist";
    expect(checkBank([t], opts()).join()).toMatch(/sourceScript/i);
  });

  it("catches too few facebook hashtags", () => {
    const t = base();
    t.hashtags.facebook = ["#A", "#B"];
    expect(checkBank([t], opts()).join()).toMatch(/facebook hashtags/i);
  });

  it("catches an expect key that the data does not mention", () => {
    const t = base();
    t.expect = { stops: 9, invented: 42 };
    expect(checkBank([t], opts()).join()).toMatch(/invented/);
  });

  it("catches a caption longer than the platform ceiling", () => {
    const t = base();
    t.caption.body = "x".repeat(3000);
    expect(checkBank([t], opts()).join()).toMatch(/too long/i);
  });

  it("catches a lead that does not end as a sentence", () => {
    const t = base();
    t.caption.lead = "A beat plan in a field sales app";
    expect(checkBank([t], opts()).join()).toMatch(/lead/i);
  });
});

describe("glyph names", () => {
  it("catches an icon that is not in the sprite, which would draw an empty box", () => {
    const t = base();
    t.data = { ...t.data, items: [{ icon: "unicorn", name: "x", qty: 1, amount: 1 }] };
    expect(checkBank([t], opts()).join()).toMatch(/unicorn/);
  });

  it("accepts an icon that is in the sprite", () => {
    const t = base();
    t.data = { ...t.data, items: [{ icon: "box", name: "x", qty: 1, amount: 1 }] };
    expect(checkBank([t], opts()).join()).not.toMatch(/empty box/);
  });
});
