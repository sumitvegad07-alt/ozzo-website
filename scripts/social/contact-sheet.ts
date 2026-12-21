/**
 * The contact sheet: every post in the bank, rendered, on one page with the
 * caption each platform will actually show.
 *
 * This is the founder's review gate. He does not use a terminal, so the output
 * is a single HTML file he opens by double-clicking. Nothing publishes, nothing
 * is sent anywhere — it only renders what the bank would produce.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { socialTopics } from "../../src/lib/social-topics";
import { buildCaption } from "../../src/lib/social-caption";
import { outputName, renderTopic } from "./render";

export type SheetEntry = {
  id: string;
  line: string;
  template: string;
  file: string;
  headline: string;
  linkedin: string;
  facebook: string;
  instagram: string;
  altText: string;
};

/** Escape for HTML text. The copy contains apostrophes, ampersands and quotes. */
function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function sheetHtml(entries: SheetEntry[], date: string): string {
  const cards = entries
    .map(
      (e) => `
    <article class="post">
      <img src="${esc(e.file)}" alt="${esc(e.altText)}" />
      <div class="meta">
        <div class="tag">${esc(e.line)} · ${esc(e.template)}</div>
        <h2>${esc(e.headline)}</h2>
        <h3>LinkedIn</h3><pre>${esc(e.linkedin)}</pre>
        <h3>Facebook</h3><pre>${esc(e.facebook)}</pre>
        <h3>Instagram</h3><pre>${esc(e.instagram)}</pre>
        <h3>Alt text</h3><p class="alt">${esc(e.altText)}</p>
      </div>
    </article>`,
    )
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>OZZO social — ${esc(date)}</title>
<style>
  body{margin:0;background:#F4F4FA;font-family:Inter,"Segoe UI",system-ui,sans-serif;color:#0B0C16}
  header{padding:28px 32px;background:linear-gradient(100deg,#7935E8,#1E57FC 58%,#00CFFD 140%);color:#fff}
  header h1{margin:0;font-size:28px}
  header p{margin:6px 0 0;font-size:16px;color:#DCE8FF}
  .post{display:flex;gap:28px;padding:28px 32px;border-bottom:1px solid #E4E4F0;align-items:flex-start}
  .post img{width:380px;flex:none;border-radius:14px;box-shadow:0 10px 30px rgba(11,12,22,.14)}
  .meta{flex:1;min-width:0}
  .tag{font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#5B22C4}
  h2{margin:6px 0 16px;font-size:24px}
  h3{margin:16px 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#6B7290}
  pre{margin:0;white-space:pre-wrap;font:inherit;font-size:15px;line-height:1.5;background:#fff;
      border:1px solid #E4E4F0;border-radius:10px;padding:12px 14px}
  .alt{margin:0;font-size:15px;color:#5A6072}
  /* On a narrow window the caption column gets squeezed to a ribbon. Stack. */
  @media (max-width: 900px){
    .post{flex-direction:column}
    .post img{width:100%;max-width:420px}
  }
</style>
</head>
<body>
  <header>
    <h1>OZZO social — ${esc(date)}</h1>
    <p>${entries.length} posts. Nothing has been published. Tell me which ones are wrong.</p>
  </header>
  ${cards}
</body>
</html>`;
}

async function main(): Promise<void> {
  const root = resolve(__dirname, "..", "..");
  const outDir = join(root, ".social-preview");
  const templateDir = join(__dirname, "templates");
  const date = new Date().toISOString().slice(0, 10);

  mkdirSync(outDir, { recursive: true });

  const entries: SheetEntry[] = [];
  for (const t of socialTopics) {
    await renderTopic(t, { date, outDir, templateDir });
    entries.push({
      id: t.id,
      line: t.line,
      template: t.template,
      file: outputName(t, date),
      headline: t.headline,
      linkedin: buildCaption(t, "linkedin"),
      facebook: buildCaption(t, "facebook"),
      instagram: buildCaption(t, "instagram"),
      altText: t.altText,
    });
    console.log(`rendered ${t.id}`);
  }

  const indexPath = join(outDir, "index.html");
  writeFileSync(indexPath, sheetHtml(entries, date), "utf8");
  console.log(`\ncontact sheet: ${indexPath}`);
}

if (require.main === module) {
  main().catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exit(1);
  });
}
