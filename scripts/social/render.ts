import { readFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium } from "playwright";
import type { SocialTopic } from "../../src/lib/social-schema";

export const WIDTH = 1080;
export const HEIGHT = 1350;
/** JPEG, never PNG: Instagram's publishing API rejects PNG, WebP and GIF. */
export const JPEG_QUALITY = 92;

export function outputName(topic: SocialTopic, date: string): string {
  return `${date}-${topic.id}.jpg`;
}

/**
 * This repo's OWN brand folder, not wacrm-web's.
 *
 * wacrm-web holds the larger masters, but it does not exist in this repo's CI —
 * the same trap that made the old renderer resolve playwright out of a sibling
 * checkout. public/brand/logo-dark.png is 900x219 and the strip draws it 46px
 * tall, so it is oversampled roughly 4.7x. Quality is not the constraint here;
 * being present at build time is.
 */
const BRAND_DIR = resolve(__dirname, "..", "..", "public", "brand");

/** Kicker label per product line. Derived, so a topic never restates it. */
const KICKER: Record<string, string> = {
  CRM: "CRM",
  SFA: "Sales force automation",
  DMS: "Distribution · DMS",
  WFA: "Workforce",
  FSM: "Field service",
};

function part(name: string): string {
  return readFileSync(join(__dirname, "templates", name), "utf8");
}

function fill(template: string, topic: SocialTopic): string {
  const people = part("_people.html");
  const salesman = people.slice(
    people.indexOf('<svg class="ch salesman"'),
    people.indexOf('<svg class="ch owner"'),
  );
  const owner = people.slice(people.indexOf('<svg class="ch owner"'));

  let html = template
    .replace("<!--ICONS-->", part("_icons.html"))
    .replace("<!--CTA-->", part("_cta.html"))
    .replace("<!--SALESMAN-->", salesman)
    .replace("<!--OWNER-->", owner)
    .replace(/\{\{kicker\}\}/g, KICKER[topic.line] ?? topic.line);

  // Exactly three substitutions, plus the brand path. Templates build their own
  // DOM from dataJson. `<` is escaped so a stray tag in the data cannot close
  // the script element early.
  html = html
    .replace(/\{\{headline\}\}/g, topic.headline)
    .replace(/\{\{subhead\}\}/g, topic.subhead)
    .replace(/\{\{dataJson\}\}/g, JSON.stringify(topic.data).replace(/</g, "\\u003c"))
    .replace(/BRAND\//g, `file://${BRAND_DIR.replace(/\\/g, "/")}/`);

  // Nothing may reach Chromium with a placeholder still in it: it would be drawn
  // into the image as literal text.
  const leftover = html.match(/\{\{[^}]+\}\}/g);
  if (leftover) {
    throw new Error(`${topic.id}: unfilled placeholder(s) ${leftover.join(", ")}`);
  }
  return html;
}

/**
 * Render one topic to a JPEG. Throws rather than writing a flawed image —
 * a marketing image that contradicts its own number is the failure worth
 * automating against.
 */
export async function renderTopic(
  topic: SocialTopic,
  opts: { date: string; outDir: string; templateDir: string },
): Promise<string> {
  const templatePath = join(opts.templateDir, `${topic.template}.html`);
  const html = fill(readFileSync(templatePath, "utf8"), topic);

  mkdirSync(opts.outDir, { recursive: true });
  const outPath = join(opts.outDir, outputName(topic, opts.date));

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } });
    // baseURL lets the template's relative <link href="_base.css"> resolve.
    await page.goto(`file://${opts.templateDir.replace(/\\/g, "/")}/`);
    await page.setContent(html, { waitUntil: "networkidle" });

    const flaws: string[] = await page.evaluate(
      ({ w, h }) => {
        const out: string[] = [];

        for (const img of Array.from(document.images)) {
          if (!img.complete || img.naturalWidth === 0) out.push(`missing image: ${img.src}`);
        }

        // Elements INSIDE an <svg> are excluded: an illustration is clipped by
        // its own viewBox, so measuring its geometry against the page frame
        // reports artwork that is drawn correctly as "outside the frame".
        // Only elements that actually CARRY something measurable: a direct text
        // node, or an image. The rule is "no text outside the frame" — purely
        // decorative shapes (the gradient glows) are positioned past the edge
        // on purpose and clipped by .page{overflow:hidden}, so measuring them
        // reports deliberate design as a fault.
        //
        // The predicate is inlined on purpose. tsx compiles a NAMED arrow
        // function into a __name() helper call, and that helper does not exist
        // inside the page, so a named function here dies with
        // "ReferenceError: __name is not defined".
        const measurable = Array.from(
          document.querySelectorAll<HTMLElement>("body *"),
        ).filter(
          (el) =>
            !el.closest("svg") &&
            (el.tagName === "IMG" ||
              Array.from(el.childNodes).some(
                (n) => n.nodeType === 3 && (n.textContent ?? "").trim() !== "",
              )),
        );

        for (const el of measurable) {
          if (el.scrollHeight > el.clientHeight + 1 && getComputedStyle(el).overflow !== "visible") {
            out.push(`text overflows its box: ${el.className || el.tagName}`);
          }
          const r = el.getBoundingClientRect();
          if (r.width > 0 && (r.right > w + 1 || r.bottom > h + 1 || r.left < -1 || r.top < -1)) {
            out.push(`outside the frame: ${el.className || el.tagName}`);
          }
        }
        // No two content boxes may overlap. The cast is excluded on purpose —
        // the people stand in front of the cards by design, which is what gives
        // the picture depth. Everything else touching is a layout fault, and it
        // is the fault class that is easiest to introduce by changing one
        // headline from two lines to three.
        const boxes = Array.from(
          document.querySelectorAll<HTMLElement>(".card, .pill, .colcard, .band, .fone, .chip, .bubble, .ring"),
        );
        for (let i = 0; i < boxes.length; i++) {
          for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i].getBoundingClientRect();
            const b = boxes[j].getBoundingClientRect();
            if (a.right > b.left + 1 && b.right > a.left + 1 && a.bottom > b.top + 1 && b.bottom > a.top + 1) {
              out.push(`boxes overlap: ${boxes[i].className} and ${boxes[j].className}`);
            }
          }
        }

        // The cast may stand IN FRONT OF a card — that is what gives the
        // picture depth — but it must never cover TEXT. A generous threshold,
        // because a few pixels of overlap at a card's edge is the depth, and
        // only a real covering hides a word.
        const figures = Array.from(document.querySelectorAll<HTMLElement>(".cast .ch"));
        for (const el of measurable) {
          if (el.closest(".cast")) continue;
          const r = el.getBoundingClientRect();
          for (const fig of figures) {
            const c = fig.getBoundingClientRect();
            const over = Math.min(r.right, c.right) - Math.max(r.left, c.left);
            const down = Math.min(r.bottom, c.bottom) - Math.max(r.top, c.top);
            if (over > 40 && down > 10) {
              out.push(`the cast covers text: "${(el.textContent ?? "").trim().slice(0, 30)}"`);
            }
          }
        }

        // The header may run to three lines. Content must start below it.
        const head = document.querySelector(".head");
        if (head) {
          const hb = head.getBoundingClientRect().bottom;
          for (const el of boxes) {
            const r = el.getBoundingClientRect();
            if (r.top < hb + 1 && r.bottom > hb) out.push(`${el.className} runs into the headline`);
          }
        }

        return out;
      },
      { w: WIDTH, h: HEIGHT },
    );

    const counts = await page.evaluate(
      () => (window as unknown as { __counts?: Record<string, number> }).__counts ?? {},
    );
    for (const [key, want] of Object.entries(topic.expect)) {
      if (counts[key] !== want) {
        flaws.push(
          `picture contradicts headline: ${key} is ${counts[key]}, headline claims ${want}`,
        );
      }
    }

    if (flaws.length > 0) {
      throw new Error(`${topic.id} failed ${flaws.length} check(s):\n  - ${flaws.join("\n  - ")}`);
    }

    await page.screenshot({ path: outPath, type: "jpeg", quality: JPEG_QUALITY });
    return outPath;
  } finally {
    await browser.close();
  }
}
