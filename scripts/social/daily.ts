// ============================================================
// The daily job. Runs at 08:00 IST from .github/workflows/daily-social.yml.
//
// Draws three pictures, uploads them to a private bucket, and writes three
// `pending` rows. It publishes nothing: the founder approves on the Partner
// Portal, and Phase 3 does the posting.
//
// Idempotent on purpose. The unique index on (scheduled_for, slot) means a
// second run the same day cannot duplicate, and this job checks first and
// exits quietly rather than erroring — a re-run after a CI hiccup is routine.
// ============================================================

import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { buildCaption } from "../../src/lib/social-caption";
import { pickCandidates } from "../../src/lib/social-candidates";
import type { PublishedRecord } from "../../src/lib/social-rotation";
import type { ProductLine, SocialTopic } from "../../src/lib/social-schema";
import { socialTopics } from "../../src/lib/social-topics";
import { outputName, renderTopic } from "./render";

const BUCKET = "social-posts";
const TEMPLATE_DIR = join(__dirname, "templates");

/**
 * A spent bank is not a crash. Spec §7 gives it its own exit code so the
 * workflow can open ONE "queue is empty" issue instead of reporting a failure
 * every morning, and so a genuine break still reads as a break.
 */
export const EXIT_BANK_SPENT = 2;

/**
 * Exactly the columns social_posts has. Not a copy of the whole row: the
 * database fills id, status defaults, the per-platform columns and created_at.
 *
 * The two repos share no TypeScript. A column invented here is rejected by
 * PostgREST at 8am in a job nobody is watching, so the key list is pinned by a
 * test and the status CHECK in the migration catches the rest.
 */
export type SocialPostRow = {
  scheduled_for: string;
  slot: number;
  topic_id: string;
  line: ProductLine;
  template: string;
  image_path: string;
  caption_li: string;
  caption_fb: string;
  caption_ig: string;
  alt_text: string;
  status: "pending";
};

/**
 * The IST calendar date for an instant.
 *
 * GitHub Actions runs in UTC and OZZO's day is Indian Standard Time, which is
 * UTC+5:30 with no daylight saving. Shifting by 5.5 hours and reading the UTC
 * date of the result is correct and needs no timezone database. Stamping the
 * UTC date instead would file every post made between 18:30 and 00:00 IST
 * under the previous day.
 */
export function istDate(now: Date): string {
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

/** Where the day's image sits inside the private bucket. */
export function storagePath(date: string, topicId: string): string {
  return `${date}/${topicId}.jpg`;
}

/** The row this job inserts. Pure — no I/O, so the tests can read it. */
export function buildRow(topic: SocialTopic, slot: number, date: string): SocialPostRow {
  return {
    scheduled_for: date,
    slot,
    topic_id: topic.id,
    line: topic.line,
    template: topic.template,
    image_path: storagePath(date, topic.id),
    caption_li: buildCaption(topic, "linkedin"),
    caption_fb: buildCaption(topic, "facebook"),
    caption_ig: buildCaption(topic, "instagram"),
    alt_text: topic.altText,
    status: "pending",
  };
}

/**
 * Every topic already spent, read from the posts table.
 *
 * A SKIPPED candidate counts as spent. He looked at it and said no, so offering
 * it again tomorrow would waste the one decision this whole system asks of him.
 * A candidate that was merely an unchosen ALTERNATE does not count: he never
 * ruled on it, so it may lead another day.
 */
async function readHistory(db: SupabaseClient): Promise<PublishedRecord[]> {
  const { data, error } = await db
    .from("social_posts")
    .select("topic_id, line, scheduled_for, status")
    .in("status", ["approved", "published", "skipped"])
    .order("scheduled_for", { ascending: false });

  if (error) throw new Error(`could not read post history: ${error.message}`);

  const byId = new Map(socialTopics.map((t) => [t.id, t]));

  return (data ?? []).map((r) => ({
    topicId: r.topic_id as string,
    line: r.line as ProductLine,
    // The A-series rule reads sourceScript, which lives in the bank, not in the
    // database. A topic retired from the bank keeps its row but stops voting.
    sourceScript: byId.get(r.topic_id as string)?.sourceScript ?? "",
    date: r.scheduled_for as string,
  }));
}

/**
 * The client, or null, for a dry run only.
 *
 * In a dry run the database is OPTIONAL. The point of --dry-run is to see
 * tomorrow's post, and that has to work before the tables exist — which is
 * exactly the state this repo is in until the migration is pasted. Without a
 * database the rotation starts from an empty history, so the preview may not
 * be the post that will really go out. That is announced, never assumed.
 */
function clientOrNull(): SupabaseClient | null {
  try {
    return client();
  } catch {
    return null;
  }
}

function client(): SupabaseClient {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  // Named here, not aliased. Unlike Vercel — where the key was re-added as
  // `service_role` and broke every service-role route for five days — these
  // secret names are mine to choose, so there is nothing to alias. Fail loudly
  // if either is missing: a job that runs green and posts nothing is worse
  // than one that goes red.
  if (!url) throw new Error("SUPABASE_URL is not set");
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set");

  return createClient(url, key, { auth: { persistSession: false } });
}

export async function main(argv: string[] = []): Promise<number> {
  // Renders and prints the exact captions that would post, writing nothing.
  // The only way to see tomorrow's post without committing to it.
  const dryRun = argv.includes("--dry-run");

  const db = dryRun ? clientOrNull() : client();
  const date = istDate(new Date());

  if (db && !dryRun) {
    const { data: already, error: existsError } = await db
      .from("social_posts")
      .select("id")
      .eq("scheduled_for", date)
      .limit(1);

    if (existsError) throw new Error(`could not check today: ${existsError.message}`);
    if (already && already.length > 0) {
      console.log(`${date}: already drawn, nothing to do`);
      return 0;
    }
  }

  let history: PublishedRecord[] = [];
  if (db) {
    try {
      history = await readHistory(db);
    } catch (err) {
      // Only a dry run may carry on without history, and only out loud.
      if (!dryRun) throw err;
      console.error(
        `NOT READ: post history — ${err instanceof Error ? err.message : err}. ` +
          `Previewing from an empty history, so this may not be the post that ` +
          `really goes out.`,
      );
    }
  } else {
    console.error(
      "NOT READ: post history — no SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY. " +
        "Previewing from an empty history, so this may not be the post that " +
        "really goes out.",
    );
  }

  const candidates = pickCandidates(socialTopics, history);

  if (candidates.length === 0) {
    // Not an error. The bank is editorial content and it runs out; the founder
    // writes more. Its own exit code so the workflow can say so once.
    console.log(`${date}: the topic bank is spent — no post today`);
    return EXIT_BANK_SPENT;
  }

  const outDir = mkdtempSync(join(tmpdir(), "ozzo-social-"));
  const rows: SocialPostRow[] = [];

  for (const [slot, topic] of candidates.entries()) {
    // renderTopic throws if the picture contradicts its own headline, or if
    // anything overflows the frame. A failed assertion must stop the day rather
    // than upload a broken image: a wrong picture is worse than none.
    await renderTopic(topic, { date, outDir, templateDir: TEMPLATE_DIR });

    const file = join(outDir, outputName(topic, date));
    const bytes = readFileSync(file);
    const path = storagePath(date, topic.id);

    if (dryRun) {
      console.log(`\n--- slot ${slot}: ${topic.id} (${topic.line}) ---`);
      console.log(buildCaption(topic, "linkedin"));
      console.log(`[image ${bytes.length} bytes at ${file}]`);
      continue;
    }

    // Not a dry run, so db came from client(), which throws rather than
    // returning null. Stated as a real check, not a cast: if client() is ever
    // made nullable, this fails here rather than at 8am in a silent job.
    if (!db) throw new Error("a real run reached the upload with no database client");

    const { error } = await db.storage
      .from(BUCKET)
      .upload(path, bytes, { contentType: "image/jpeg", upsert: true });

    if (error) throw new Error(`upload failed for ${path}: ${error.message}`);

    rows.push(buildRow(topic, slot, date));
    console.log(`${date}: slot ${slot} — ${topic.id} (${topic.line})`);
  }

  if (dryRun) {
    console.log(`\n${date}: dry run — nothing uploaded, nothing written`);
    return 0;
  }

  if (!db) throw new Error("a real run reached the insert with no database client");

  // One insert, so a failure half way leaves no partial day for the review page
  // to show.
  const { error } = await db.from("social_posts").insert(rows);
  if (error) throw new Error(`insert failed: ${error.message}`);

  console.log(`${date}: ${rows.length} candidate(s) ready for review`);
  return 0;
}

if (require.main === module) {
  main(process.argv.slice(2))
    .then((code) => process.exit(code))
    .catch((err) => {
      console.error(err instanceof Error ? err.message : err);
      process.exit(1);
    });
}
