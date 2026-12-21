import type { SocialTopic } from "./social-schema";

export type Platform = "linkedin" | "facebook" | "instagram";

/**
 * Hashtag counts per platform. LinkedIn punishes hashtag stuffing; Facebook
 * tolerates more; Instagram's go in the first comment, so the caption itself
 * carries none.
 */
export const HASHTAG_RANGE: Record<Platform, { min: number; max: number }> = {
  linkedin: { min: 3, max: 5 },
  facebook: { min: 5, max: 8 },
  instagram: { min: 3, max: 20 },
};

/** Practical caption ceilings, well inside each platform's hard limit. */
export const CAPTION_MAX: Record<Platform, number> = {
  linkedin: 2800,
  facebook: 2000,
  instagram: 1500,
};

const SITE = "https://ozzo.co.in";

export function buildLink(topic: SocialTopic, platform: Platform): string {
  return `${SITE}${topic.caption.link}?utm_source=${platform}&utm_medium=social&utm_campaign=daily`;
}

/**
 * The first sentence is always `caption.lead` — the keywords, not the shock.
 * Since 10 July 2025 Google indexes public posts from professional accounts and
 * often takes the first sentence as the result title. The IMAGE carries the
 * hook: on a phone it loads above the caption and stops the scroll by itself.
 */
export function buildCaption(topic: SocialTopic, platform: Platform): string {
  const { lead, body, cta } = topic.caption;
  const link = buildLink(topic, platform);

  if (platform === "instagram") {
    // Short hook. Hashtags are posted as the first comment, not here.
    return `${lead}\n\n${cta} → ${link}`;
  }

  const tags = topic.hashtags[platform].join(" ");
  return `${lead}\n\n${body}\n\n${cta} → ${link}\n\n${tags}`;
}
