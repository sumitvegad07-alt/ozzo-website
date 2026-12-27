# OZZO website: the AI revamp

Written 28 December 2026. Private branch `ai-revamp-sample`. Nothing here is live.
**Founder, 28 December 2026: "everything is ready ... just do it don't wait for anything".** So: build all of it without step-by-step
approvals, and treat the AI Bundle, Smart Selling, Targets and Multiple Shifts as ready. It is built on the private branch;
he earlier said nothing goes live, so publishing waits for his word.

## Part 1. For the founder

### The idea

The website should show OZZO working, with few words. Every main feature gets a short moving picture.
A visitor should understand it without reading.

**Main line:** The AI SFA that fills itself.
We do not write "India's first AI SFA". Other companies already sell voice orders, and one already says "first AI".

### What changes

| Page | What happens |
|---|---|
| **Home** | Built again. 10 long sections become 7 short ones. |
| **SFA** | Built again around the new features. |
| **OZZO AI** (new page, `/ai`) | One page for everything the AI does, its price and its limits. |
| **Plans** | AI Bundle, Smart Selling, Targets and Multiple Shifts are added. The price calculator stays. |
| **Products, CRM, DMS** | New look at the top, AI added where it is true. Most text stays. |
| **WhatsApp CRM, FMCG software, Distributor software** | New look. Text and the enquiry form they already have stay. |
| **Industries, Compare, Alternatives, Blog** | New colours, menu and footer only. The text stays, because Google already knows these pages. |

No page address changes, so no Google result breaks.

### Home page, top to bottom

1. **The film.** Plays by itself, one sound icon. (Done.)
2. **"Say it. Snap it."** Six forms: customer, lead, order, quotation, expense, payment. Tap one and its clip plays.
3. **"It knows what the shop needs."** Smart Selling: what the shop usually buys, what is due, Add in one tap.
4. **"Everyone sees the target."** The ring fills up to 100%.
5. **"See the whole field."** Live map, visits, attendance and shifts.
6. **Three products and the price.** CRM, SFA, DMS. "Plans from Rs 100 per user per month".
7. **Questions and the demo form.**

### SFA page, top to bottom

1. Top: a phone books an order by voice.
2. **AI entry:** order, expense and payment, by photo and by voice.
3. **Smart Selling:** due orders, late orders, usual products, Repeat last order.
4. **Target vs Achievement:** 16 kinds of target, such as order value, one product, visits or secondary sales. Monthly, quarterly or yearly. The salesman sees it on the phone's home screen.
5. **Multiple Shifts:** day, night and office teams, each with its own time, weekly off and holidays. Extra hours are counted.
6. Route and live map.
7. Order checks and schemes.
8. Payments and outstanding.
9. Distributors and secondary sales.
10. Reports, plans, questions, demo form.

### The clips (what you called GIFs)

They look like GIFs but are small silent videos. They are sharper and load faster than real GIFs.
Each is about 5 seconds, in the same style as the film, with the OZZO phone screen.

| # | Clip | What it shows |
|---|---|---|
| 1 | Voice to order | "8 peti sabun" becomes an order |
| 2 | Photo to order | handwritten list becomes an order |
| 3 | Photo to expense | petrol bill becomes an expense |
| 4 | Voice to expense | "350 rupees petrol" becomes an expense |
| 5 | Photo to customer | shop board becomes a customer |
| 6 | Photo to lead | visiting card becomes a lead |
| 7 | Photo to quotation | list becomes a quotation |
| 8 | Voice to payment | "5,000 cash" becomes a payment |
| 9 | Smart Selling | product is due, tap Add 10 |
| 10 | Target vs Achievement | ring fills |
| 11 | Multiple Shifts | day and night teams change over |

All names, shops and amounts are invented. No real brands.

### What we will say honestly

- OZZO fills the form. **The person checks it and presses Save.** We never say it saves by itself.
- Reading a photo or voice needs internet. Normal typing still works without internet.
- Voice works in Hindi, Gujarati and English.
- The AI Bundle is a **paid extra**. Smart Selling is **free with SFA** and is not part of the AI Bundle. It is built on the shop's past orders, so we do not call it AI.
- CRM already has a WhatsApp AI assistant. It is a different thing, so the site calls that one "WhatsApp AI assistant" and the new one "AI Bundle".
- No accuracy number such as "99% correct".

### Going live

The site goes live when the founder says "put it live". The privacy policy gets its words about photos and voice in the same change.

The AI Bundle price is shown: Rs 2,000 per user per year, 150 entries per user per month. One line in the code changes it.

## Part 2. How it is built

### Approaches considered

- **A. Rebuild Home, SFA, Plans and a new `/ai`; restyle the rest (chosen).** New story where buyers decide, no risk to pages Google already ranks.
- **B. Rewrite all 85 pages.** Rejected: search impressions sit on long-tail pages, and rewriting them all makes any ranking loss impossible to trace.
- **C. Home page only.** Rejected: the SFA page would contradict the film.

### Units

| Unit | Job | Depends on |
|---|---|---|
| `src/lib/ai-features.ts` (new) | The six forms, plan line each needs, input kinds, example, clip name; AI Bundle price and limits; honesty sentences | nothing |
| `src/components/clip.tsx` (new) | One silent looping clip with poster; loads near view, plays in view, pauses out of view | `useInView` |
| `src/components/ai-forms.tsx` (new) | Six-form selector showing one clip at a time | `ai-features`, `clip` |
| `src/components/film-hero.tsx` (exists) | Home top | film files |
| `src/app/ai/page.tsx` (new) | The AI page | `ai-features`, `ai-forms` |
| `src/components/pages/sfa-product.tsx`, `src/lib/sfa-page.ts` | Rebuilt SFA page | above |
| `src/app/page.tsx`, `src/lib/plans.ts`, `src/lib/routes.ts` | Home, plan rows, page list | above |

Prices and limits are written once, in `ai-features.ts`. Pages, FAQ, schema and `/llms.txt` read them from there.
Nothing is published until the branch is merged.

### Plan lines the pages must respect

| Feature | Needs |
|---|---|
| AI customer | any plan |
| AI lead, AI quotation | CRM |
| AI order, AI payment | SFA |
| AI expense | WFA or SFA |
| Smart Selling, Target Management | SFA |
| Multiple Shifts | WFA or SFA |

Smart Selling, Target Management and Multiple Shifts are switched on by the company in settings. The AI Bundle is switched on by OZZO.

Never claimed, because not built: incentives or payouts, overtime pay, shift rotation, punched breaks, targets by territory,
AI on the web dashboard, editing an old record by AI, Smart Manager.

### Clips

Made with the film's three.js scene and `render.js`; source goes to `docs/marketing/video/brand-film-3d/`.
Screens copy the real app's fields and button words, taken from the `ai-bundle` phone branch and the approved Smart Selling screenshots.
Each clip: 5 seconds, seamless loop, no audio track, H.264, 900 px on the long side, at most 900 KB, WebP poster of at most 50 KB.
Never more than one clip playing on a phone.

### Speed and access

- Phone, first view: the poster is the largest item and shows within 2.5 seconds on a throttled 4G test.
- With data saver on, or reduced motion on, only posters load. This needs adding to `film-hero.tsx` for data saver.
- Clips are fetched only when near the screen. Every clip has a text description. The form selector works by keyboard.
- No sideways scrolling at 360, 390, 768, 1024 and 1440 px.

### Search

- Addresses, titles and descriptions of existing pages stay, except Home, SFA and Plans. Titles at most 60 characters, descriptions at most 155.
- The home top gets one small line above the headline naming the category ("Sales force automation for field teams"), because the headline alone does not say it to Google.
- The 20 SFA questions stay. New ones cover AI entry, languages, internet, price, Smart Selling, targets and shifts. The answer about shifts is updated for Multiple Shifts.
- `/ai` gets FAQ and product schema, a sitemap entry and an `/llms.txt` entry at launch.
- The blog post on distributor systems and `/distributor-management-software` open with the same definition. The post's opening is changed to a different angle.

### Faults to fix on the way

1. The menu does not fit at 768 px wide.
2. The film's order cards are cut at the right edge at 1024 x 768.
3. React error 418 with reduced motion. It is on the live site too.
4. The header comment in `sfa-page.ts` says geo-fencing is not built. It is.
5. The CRM page says "We won't promise AI features that aren't yet shipped". Replaced, because the AI Bundle is the answer to it.

### Checks

Type check, `tests/site`, full build with its title and image checks, screenshots at the five widths, clip play and pause,
keyboard use, enquiry form reaching the lead list (test entry deleted after), and a search of the built pages for "first AI SFA",
real brand names and any price that differs from `ai-features.ts` or `plans.ts`. New unit tests cover `ai-features.ts`
(plan line of each form, one price).

### Launch and undo

Merge to `main` on the founder's yes, then check the live pages, the form and the store links.
Undo is one revert of the merge. Compare form leads and search clicks for the 28 days before and after.
