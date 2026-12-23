import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  CAPTION_MAX,
  HASHTAG_RANGE,
  buildCaption,
  type Platform,
} from "../../src/lib/social-caption";
import {
  LINE_WITHOUT_PRODUCT_PAGE,
  VALID_CTA_ROUTES,
  socialTopicSchema,
  type SocialTopic,
} from "../../src/lib/social-schema";

const PLATFORMS: Platform[] = ["linkedin", "facebook", "instagram"];

/**
 * Validate the whole bank. Returns human-readable problems; empty means sound.
 *
 * Runs before anything renders, for the same reason the blog job checks its
 * queue first: catching a topic that points at a page which no longer exists is
 * cheaper than discovering it after the fact.
 */
export function checkBank(
  bank: unknown[],
  opts: { templateDir: string; scriptDir?: string },
): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();

  // Read once, and say so if it is missing: without the sprite every glyph in
  // every post draws as nothing, so a silent skip would hide the worst case.
  const spritePath = join(opts.templateDir, "_icons.html");
  const sprite = existsSync(spritePath) ? readFileSync(spritePath, "utf8") : null;
  if (sprite === null) {
    problems.push("templates/_icons.html is missing, so no glyph would draw at all");
  }

  bank.forEach((raw, i) => {
    const parsed = socialTopicSchema.safeParse(raw);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        problems.push(`entry ${i}: ${issue.path.join(".")} — ${issue.message}`);
      }
      return;
    }
    const t: SocialTopic = parsed.data;
    const at = `${t.id}`;

    if (seen.has(t.id)) problems.push(`${at}: duplicate id`);
    seen.add(t.id);

    if (!VALID_CTA_ROUTES.includes(t.caption.link as (typeof VALID_CTA_ROUTES)[number])) {
      problems.push(`${at}: ${t.caption.link} is not a route on ozzo.co.in`);
    }

    // WFA and FSM have no /products/ page of their own, so a post on those
    // lines must not send people to another line's product page. Any OTHER
    // verified route is fine: /salesman-location-tracking-software is a real
    // page and the right destination for a tracking post. The rule used to be
    // an allowlist of /plans and /contact, which blocked that page even though
    // it exists — the rule, not the post, was wrong.
    if ((LINE_WITHOUT_PRODUCT_PAGE as readonly string[]).includes(t.line)) {
      if (t.caption.link.startsWith("/products/")) {
        problems.push(
          `${at}: ${t.line} has no product page, so the link must not be a /products/ route`,
        );
      }
    }

    // A glyph name that is not in the sprite draws an EMPTY BOX, and says
    // nothing while it does it. Walk the topic's data for every icon it names.
    if (sprite !== null) {
      const have = sprite;
      const named: string[] = [];
      const walk = (v: unknown): void => {
        if (Array.isArray(v)) {
          v.forEach(walk);
        } else if (v && typeof v === "object") {
          const o = v as Record<string, unknown>;
          if (typeof o.icon === "string") named.push(o.icon);
          Object.values(o).forEach(walk);
        }
      };
      walk(t.data);
      for (const n of named) {
        if (!have.includes(`id="ic-${n}"`)) {
          problems.push(`${at}: icon "${n}" is not in _icons.html, so it would draw an empty box`);
        }
      }
    }

    if (!existsSync(join(opts.templateDir, `${t.template}.html`))) {
      problems.push(`${at}: template file ${t.template}.html is missing`);
    }

    // Only when a scriptDir was given. The video scripts live OUTSIDE this
    // repo (C:\Wacrm\docs\marketing\video) and nothing in it tracks them, so
    // in GitHub Actions the folder does not exist. Checking anyway would fail
    // every topic in the bank and the daily job would never run. The CLI
    // decides, and says out loud when it has skipped this.
    if (opts.scriptDir && !existsSync(join(opts.scriptDir, t.sourceScript))) {
      problems.push(`${at}: sourceScript ${t.sourceScript} is not a script folder`);
    }

    // Every asserted number must correspond to something the data actually has,
    // so a headline can never claim a figure the picture never drew.
    for (const key of Object.keys(t.expect)) {
      if (!(key in t.data)) {
        problems.push(`${at}: expect.${key} has no matching key in data`);
      }
    }

    for (const p of PLATFORMS) {
      const tags = t.hashtags[p].length;
      const { min, max } = HASHTAG_RANGE[p];
      if (tags < min || tags > max) {
        problems.push(`${at}: ${tags} ${p} hashtags, wanted ${min}-${max}`);
      }
      const caption = buildCaption(t, p);
      if (caption.length > CAPTION_MAX[p]) {
        problems.push(
          `${at}: ${p} caption is too long — ${caption.length} of ${CAPTION_MAX[p]}`,
        );
      }
    }

    if (!/[.!?]$/.test(t.caption.lead.trim())) {
      problems.push(
        `${at}: caption lead must be a complete sentence — Google may use it as the result title`,
      );
    }
  });

  return problems;
}

/** CLI. Exits 1 on any problem so CI stops before rendering. */
async function main() {
  const { socialTopics } = await import("../../src/lib/social-topics");

  // Outside this repo, and tracked by nothing in it. Present on the founder's
  // machine, absent in CI. Announced rather than silently skipped: a check
  // that quietly stops running is worse than one that was never written.
  const scriptDir = join(__dirname, "..", "..", "..", "docs", "marketing", "video");
  const haveScripts = existsSync(scriptDir);
  if (!haveScripts) {
    console.error(
      `NOT CHECKED: sourceScript provenance — ${scriptDir} is not present ` +
        `(the video scripts live outside this repo), so topic provenance was ` +
        `not verified. Everything else was.`,
    );
  }

  const problems = checkBank(socialTopics, {
    templateDir: join(__dirname, "templates"),
    ...(haveScripts ? { scriptDir } : {}),
  });

  if (problems.length > 0) {
    console.error(`${problems.length} problem(s) in the social topic bank:\n`);
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }
  console.log(`Social topic bank is sound: ${socialTopics.length} topics.`);
}

if (require.main === module) void main();
