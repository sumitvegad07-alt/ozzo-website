/**
 * Which database a lead is written to, and a loud complaint when it is the
 * wrong one.
 *
 * WHY THIS FILE EXISTS
 *
 * On 27 September 2026 the Supabase project moved from Singapore to Mumbai.
 * This site's `NEXT_PUBLIC_SUPABASE_URL` was never changed, so from 15
 * October to 25 November 2026 every lead the site took — 30 of them, 29 in
 * the last thirty days — was inserted into the old project. The insert
 * succeeded. The alert email arrived. The lead was simply in a database that
 * nothing reads any more, and nothing anywhere said so.
 *
 * A console error would not have helped: nobody reads Vercel logs, which is
 * precisely how two months went by. So the warning goes into the lead alert
 * itself — the email, the WhatsApp message, the Telegram message — because
 * that is the one thing somebody definitely looks at when a lead comes in.
 *
 * The ref is hard-coded on purpose. It is a public hostname, not a secret,
 * and the point of the check is to disagree with the environment: a constant
 * that is also read from the environment can only ever agree with it.
 */

/** The live project. Mumbai (ap-south-1), named "OZZO Production". */
export const LEAD_DB_REF = "ltigfpywdbfilsagtpyd";

/** The project leads used to go to, kept by name so the warning can say so. */
const OLD_SINGAPORE_REF = "gxurqwpfvfktmreqmzqb";

/** `https://abcdef.supabase.co` → `abcdef`. Null when it is not a Supabase URL. */
export function supabaseRefFromUrl(url: string | undefined): string | null {
  if (!url) return null;
  const match = /^https?:\/\/([a-z0-9]+)\.supabase\.(co|in)/i.exec(url.trim());
  return match ? match[1].toLowerCase() : null;
}

/**
 * One line to put in front of a lead alert, or null when all is well.
 *
 * Deliberately says what to do rather than what is wrong: the person reading
 * it is holding a lead they want to ring, not debugging a deployment.
 */
export function leadDbWarning(
  url: string | undefined = process.env.NEXT_PUBLIC_SUPABASE_URL,
): string | null {
  const ref = supabaseRefFromUrl(url);

  if (ref === LEAD_DB_REF) return null;

  if (ref === OLD_SINGAPORE_REF) {
    return (
      "⚠ THIS LEAD IS NOT IN THE PARTNER PORTAL. The website is still saving " +
      "leads to the old Singapore database. Fix: Vercel → ozzo-site → Settings " +
      "→ Environment Variables → point NEXT_PUBLIC_SUPABASE_URL and " +
      "NEXT_PUBLIC_SUPABASE_ANON_KEY at the Mumbai project, then redeploy."
    );
  }

  if (!ref) {
    return (
      "⚠ THIS LEAD MAY NOT BE IN THE PARTNER PORTAL. The website has no " +
      "readable Supabase URL configured, so where it was saved is unknown."
    );
  }

  return (
    `⚠ THIS LEAD IS NOT IN THE PARTNER PORTAL. The website is saving leads to ` +
    `Supabase project "${ref}", but the portal reads "${LEAD_DB_REF}".`
  );
}
