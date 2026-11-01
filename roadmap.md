# abimisme — Product Roadmap

> **Owner:** Febri · **Written by:** Product · **Date:** 1 Nov 2026 · **Horizon:** Nov 2026 – Jun 2027
> Supersedes the roadmap part of [`plan.md`](./plan.md). Content rules in [`claude.md`](./claude.md) still apply.

---

## 0. TL;DR for the owner

abimisme already has something most content sites never get: **583 bait, 44 kisah, and a ready-made share card for every bait** (1080×1080, light + dark). The product is good. What it lacks is a way for people to **find** what they need, a reason to **come back**, and a steady flow of **new people**.

This roadmap fixes that in three moves, in this order:

| # | Move | What it does for the business | Ships |
|---|---|---|---|
| 1 | **Cari** — one search across Kitab, Kutipan and Kisah | Turns "nice site I saw once" into "the place I go when I need a bapak line". Search is the #1 return trigger for reference content. | Nov 2026 |
| 2 | **Auto-post** to Instagram, Threads, Facebook and X + **Admin page** | A free, daily acquisition engine. 583 cards = **19 months of one post a day** without writing anything new. You approve or fire posts in one click. | Nov–Dec 2026 |
| 3 | **Retention, then money — no ads** | Bookmarks, daily nasihat, quiz streaks keep people; tips, AI credits, a personalised print book and seasonal products pay for it. | Dec 2026 → |

**Why no ads is the right call, not just a preference:** our value is the *warm, kitab-like* reading experience. Banner ads make it look like every other quote site, pay very little at our traffic, and kill the "send this to the family WA group" moment. People pay for things they feel attached to; we sell attachment (a book with *their* father's words in it), not attention.

---

## 1. Where we are today (baseline)

| Area | Today |
|---|---|
| Content | `kutipan.md` (583 sayings) → `kitab.md` (4 jilid, poetic `jilid:bab:bait:baris`) → `kisah.md` (44 stories quoting the kitab) |
| App | React Router 7, pre-rendered static SPA, Storybook, PWA, light/dark. Hosted on GitHub Pages at `abimisme.situs.id` |
| Features | Kitab reader with line selection + share link, `/bait/...` page per bait with picture card, Kutipan flip cards, Kisah list/reader, Tebak quiz, Acak, Nasihat hari ini |
| Assets | `public/assets/kitab/{j}-{b}-{bait}.jpg` and `-dark.jpg` — 1,166 share cards |
| Backend | **None.** No accounts, no database, no analytics |
| IP | Five characters (Pak Abi, Ibu, Raka, Dinda, Bima) with profiles and art in `manga/` |

**Gaps:** no search, no way to know who reads what, no reason to return tomorrow, nothing that brings new readers on its own, no revenue.

---

## 2. Who we serve and why they stay

### 2.1 Audiences

| Persona | Who | Job they hire abimisme for | What makes them return |
|---|---|---|---|
| **Anak Rantau** (core) | 20–32, works away from home, misses bapak | "Laugh and feel homesick for 2 minutes" | Daily nasihat, new kisah, sharing to siblings |
| **Admin Grup WA Keluarga** | 30–50, the one who forwards things | "Something warm & funny to send the family this morning" | A good card every day, easy WA format |
| **The Bapak himself** | 45–65, receives the forwards | "Feel seen" | Being sent cards by his kids |
| **The Gift Buyer** | Any age, Hari Ayah / birthday / Lebaran | "A meaningful gift for my dad" | Personalised book, cards, merch |
| **Content Creator** | Makes Reels/TikTok | "Ready material with a hook" | Search + share cards |

### 2.2 The growth loop we are building

```
Auto-post card on IG/Threads/FB/X ──► person laughs, taps link in bio / link
        ▲                                         │
        │                                         ▼
 new card tomorrow                     lands on /bait/... page (card + kutipan asli + kisah)
        │                                         │
        │                                         ▼
 follows account ◄── shares card to WA group ◄── searches "hp", "hutang", "masuk angin" (Cari)
                                                  │
                                                  ▼
                                      bookmarks, daily return, quiz streak
                                                  │
                                                  ▼
                                tip / AI credits / personalised book (money)
```

Every feature below is placed on this loop. If a proposed feature does not move a step of the loop, it waits.

### 2.3 How we measure (North Star + guardrails)

- **North Star:** *Weekly Returning Readers* — unique devices that visit on ≥2 different days in a week.
- **Acquisition:** visits from social referrers; follower growth per platform; clicks per auto-post.
- **Engagement:** searches per visit, % searches with zero results, shares per 100 visits, kisah read-to-end rate.
- **Monetization:** tip conversion, AI credit buyers, book pre-orders.
- **Guardrail:** page load (LCP) < 2.0 s on a mid Android over 4G; zero third-party trackers.

Analytics must be **cookieless** (Cloudflare Web Analytics for page views) plus our own tiny `/api/event` endpoint for the handful of product events in §8.4. No Google Analytics, no Facebook Pixel.

---

## 3. Product principles (read before building anything)

1. **Kitab first.** Every screen should still feel like reading a warm old book. Paper `#f7f1e6`, ink `#2a2118`, terracotta `#b5532c`, lantern `#ffe3a3`.
2. **Static first.** Reading, search, quiz, bookmarks stay 100% client-side and work offline. A backend is only for things that *must* be server-side (posting to social media, login, payments, AI).
3. **No ads, no dark patterns.** No banners, no popups, no interstitials. Kitab, kutipan, kisah and search never need login. The one exception is the later part of the comic (FM5), which only asks for a free Google sign-in. Paid things are *extra*, never a wall in front of the kitab.
4. **Free stays generous.** Everything that exists today stays free forever. Freemium caps only apply to things that cost us money per use (AI, print, storage).
5. **Content rules are law.** Follow `claude.md`: reference format, parentheses for added context, 2–4 references per kisah, and **never change the first 3 bab**.
6. **Bahasa Indonesia UI**, warm and short, in Pak Abi's voice ("Belum ketemu, Nak. Coba kata lain.").
7. **Every new public page goes in the sitemap** (`scripts/site-paths.ts`) in the same change. Private pages (`/admin`) never do.

---

## 4. Feature tiers — definitions

| Tier | Meaning | Login? | Who pays |
|---|---|---|---|
| **Free** | Available to everyone, unlimited, forever | No | Nobody — this is the growth engine |
| **Freemium** | Free with a generous daily/size limit; more with credits or Premium | Only when the user hits a limit, wants sync, or opens later comic episodes | Heavy users |
| **Monetization** | A thing people buy (or tip) | At checkout only | Buyers / supporters |
| **Owner tools** | Internal, only Febri sees them | Google SSO, allowlist | — (feeds the Free funnel) |

---

## 5. Feature catalogue

Priority: **P0** = must ship this phase, **P1** = next, **P2** = later.
Each feature has: **Why (owner)** · **What (spec)** · **Design notes** · **Done when (acceptance)**.

### 5.1 FREE

#### F1. Cari — search across Kitab, Kutipan and Kisah · **P0** · owner priority

**Why (owner):** Readers arrive with a *situation* ("my dad keeps saying the HP will explode", "friend borrowed money"), not a bab number. Today they must scroll 44 bab. Search turns abimisme from something you browse once into a **reference you return to**, and every search result is a card ready to share — so search feeds the growth loop directly. Zero-result searches also tell us exactly what content to write next.

**What (spec):**

- **Route:** `/cari` with query in URL: `/cari?q=hp&tab=semua`. Pre-render the empty `/cari` shell and **add `/cari` to `scripts/site-paths.ts`** (sitemap). Query pages are not pre-rendered.
- **Entry points:** search icon in `AppBar` (all pages), search field on home under the hero, keyboard `/` to focus on desktop.
- **Scope:** searches all three sources:
  - **Kitab** — each bait (all its baris joined) + bab/jilid title.
  - **Kutipan** — each saying (`jilid:bab:bait`).
  - **Kisah** — title + each paragraph, so we can deep-link to the paragraph.
- **Grouping by bait address — the key idea.** Kutipan `1:3:3` and Kitab `1:3:3` are the same nasihat in two voices, and Kisah references point to them too. A query for **"hp"** matches the kutipan ("HP di-charge…") even though the kitab says "gawai". So results are grouped **per bait**: one result card shows the kutipan asli, the kitab lines, and "Muncul di 2 kisah". Kisah paragraphs that matched get their own section below.
- **Tabs / filters:** `Semua` · `Kitab` · `Kutipan` · `Kisah`, plus optional jilid filter. Counts per tab.
- **Matching:**
  - Normalise: lowercase, strip punctuation and diacritics, collapse whitespace, ignore the parenthetical/italic markup.
  - Prefix match while typing (`kop` → kopi), light fuzzy (1 typo for words ≥5 letters).
  - **Indonesian synonym/slang map** (`app/lib/search-synonyms.ts`, hand-curated, ~100 entries to start): `hp ↔ gawai, ponsel, handphone`; `ac ↔ pendingin ruangan`; `motor ↔ tunggangan, kendaraan`; `duit ↔ uang`; `bapak ↔ ayah, bokap`; `nyokap ↔ ibu`; `utang ↔ hutang`; `kerokan ↔ masuk angin`. Many pairs can be mined from the existing `(…)` glosses in `kisah.md`, e.g. `gawai (HP)`.
  - Ranking: exact phrase > all words > some words; kutipan/kitab title hits boosted; ties broken by jilid/bab order.
- **Implementation:** build the index at build time from the already-parsed content (`app/lib/content.ts`), ship as a lazily loaded chunk, query with [MiniSearch](https://github.com/lucaong/minisearch) (small, supports prefix + fuzzy + boosting) or a hand-rolled inverted index if we want zero deps. Debounce 120 ms. Highlight matched words with `<mark>`.
- **Situation chips** (curated, `app/lib/topics.ts`): *Hutang Teman · Titah Ibu · Masuk Angin · Motor & Jalan · Kopi · Uang Darurat · Anak Merantau · Ronda & Tetangga*. A chip is just a saved query.
- **Empty state:** Pak Abi line + chips + "Coba Acak" button. Log the query (see §8.4) so we can write content for it.
- **Every result is actionable:** open bait, copy, share card, bookmark (once F4 exists).

**Design notes:** full-width field at top, sticky on scroll; results as the existing `BaitCard` look with the kutipan asli in a smaller italic line above; matched words in lantern-yellow highlight, not blue. Mobile-first: results must be readable at 360 px. Needs `SearchField`, `SearchResult`, `TopicChips` components, each with a Storybook story (empty, typing, results, no results, long text).

**Done when:**
- "hp" returns 1:3:3 with kutipan + kitab + its kisah; "kerokan", "utang" and "terserah" return sensible results.
- Results update < 50 ms per keystroke on a mid Android; index chunk ≤ 150 KB gzipped; works offline after first visit.
- `/cari` is in `sitemap.xml`; URL with `?q=` is shareable and restores the results.
- `npm run typecheck && npm run lint` pass; stories added.

---

#### F2. Share cards 2.0 · **P0**

**Why:** WA groups and IG Stories are where we spread. We already have 1:1 cards; Stories need 9:16, and WA works best with formatted text.

**What:** add a 9:16 Story card variant (same generator `tools/make_baik_images.py`, output `{code}-story.jpg`); **WA format** copy button: `*bait kitab*` in bold, `_"kutipan asli"_` italic, `(1:3:3)` and link. Small `abimisme.situs.id` watermark on every card (it is our free marketing; never remove it, even for Premium).

**Done when:** share sheet on a bait offers *Kartu 1:1 · Kartu Story · Teks WA · Salin tautan*.

---

#### F3. Nasihat Hari Ini that people come back for · **P1**

**Why:** a daily reason to open the site is the cheapest retention there is.

**What:** one bait per day, same for everyone (deterministic by date, WIB), on home and at `/hari-ini` (add to sitemap). Optional reminders: **free Telegram channel / WhatsApp Channel** fed by the same auto-post queue (no extra content work), and later Web Push via the worker.

**Done when:** everyone sees the same bait on the same WIB day; yesterday's is reachable.

---

#### F4. Simpanan Bapak — bookmarks & reading progress · **P1**

**Why:** collecting is attachment; attachment is retention (and later, the input to the personalised book).

**What:** heart/bookmark on bait and kisah, stored in `localStorage` via `app/lib/storage.ts`; `/simpanan` page lists them; "lanjut baca" on kisah resumes scroll position. No login needed. Sync across devices is a Freemium extra (FM3).

---

#### F5. Tebak 2.0 — streaks & titles · **P1**

**Why:** games give a daily habit and a shareable brag.

**What:** new mode *Sambung Baris* (show baris 1, pick baris 2); daily 5-question round; streak count in `localStorage`; titles by streak: *Anak Kemarin Sore → Pemegang Senter Bapak → Penjaga Remot TV → Tetua Pos Ronda*; shareable result card ("Aku Tetua Pos Ronda, 7 hari beruntun").

---

#### F6. Kisah by character · **P2**

Filter `/kisah` by Pak Abi, Ibu, Raka, Dinda, Bima using the profiles in `manga/characters/`. Character page with portrait, short bio, their kisah in order. Builds attachment to the IP we will later sell (book, merch, comic).

---

### 5.2 FREEMIUM

Freemium needs light **user accounts** (Google sign-in, same mechanism as the admin but open to anyone). Accounts are asked for only when the user hits a limit, wants sync, or reaches the later part of the comic (FM5) — never to read the kitab, kutipan, kisah or search.

#### FM1. Sabda Bapak — AI translator · **P1 (Phase 3)**

**Why:** the single most viral mechanic we have. Everyone has a dad quote ("Matikan keran kalau ember sudah penuh"). Type it, get it back as a kitab-style bait with a fake address and a share card. People will test their own dad's lines and post the result — free content marketing made by users.

**What:**
- Input: the saying (≤ 200 chars) + optional context (who said it).
- Output: 2–4 baris in kitab style, a fake address like `(5:∞:12)` marked *Kitab Warga*, and a 1:1 + 9:16 card.
- Model: Claude (`claude-haiku-5-5` for cost), few-shot prompt built from 10 real kutipan → kitab pairs; refuse/soften hateful or private content; output must follow `claude.md` style.
- **Free:** 3 per day per device (anonymous), 5 per day when logged in. **Paid:** credit packs (M2).
- Cost guardrail: hard daily spend cap in the worker; track cost per generation (target < Rp 50).

#### FM2. Kitab Bapakku — your father's own kitab · **P1 (Phase 3)**

**Why:** this is the emotional core and the bridge to our best product (the personalised printed book, M3). Users save their own father's sayings, turned into kitab style with FM1, into a private collection with a cover: *"Kitab Nasihat Bapak Rian"*.

**What:** **Free** up to 10 entries and a shareable web page; **Premium** unlimited entries, cover themes, PDF export, and one-click "Cetak jadi buku" (M3).

#### FM3. Sync & backup · **P2**
Bookmarks, streaks and Kitab Bapakku synced across devices when logged in. Free with login (it is cheap); it is the reason to make an account.

#### FM4. Suara Pak Abi — audio · **P2**
Narrated bait/kisah with a soft "beranda sore" ambience. **Free:** today's nasihat. **Premium:** everything, plus offline download. Start with pre-recorded voice for the top 50 bait (a real warm bapak voice beats TTS); evaluate TTS only for the long tail.

#### FM5. Komik Pak Abi — weekly 2×2 comic, free with login · **P1 (pilot in Phase 2)**

**Why (owner):** the kisah are already scripts for a comic, and the characters (Pak Abi, Ibu, Raka, Dinda, Bima) already have profiles and art in `manga/`. A comic is the most shareable format we have: each panel is a ready-made social post and each new episode is a reason to come back every week. Using the comic to ask for a **free Google login** turns anonymous visitors into known returning readers, whom we can later tell about new episodes and the Kitab Bapakku and book pre-orders. It is also the cheapest way to build the account base that FM1, FM2 and FM3 need. Nobody pays for the comic; they just sign in.

**What (spec):**
- **Format:** the existing plan in `manga/plan/kisah-1.md`: 2×2 grid, 4 panels per page, 4:5 (1080×1350). One episode = one kisah, so the 44 kisah give **44 episodes**. Each page ends with the bait reference `(1:1:5)` linking to the bait page.
- **Routes:** `/komik` (episode list) and `/komik/:slug` (reader, same slug as the kisah). Both public, both added to `scripts/site-paths.ts` (sitemap). Each episode links to its kisah ("Baca versi tulisnya") and the kisah links back to the comic.
- **Access rule:**

  | | Not logged in | Logged in (free Google account) |
  |---|---|---|
  | Episodes 1–4 (`FREE_EPISODES = 4`, a config value) | Full read | Full read |
  | Episode 5 onwards (including each new weekly episode) | **Page 1 only**, then a soft fade and "Masuk dengan Google untuk lanjut baca. Gratis." | **Full read, from release day** |
  | Share any panel or page card | Yes, page 1 of any episode | Yes, all pages |
  | Reading progress, "lanjut baca", bookmarks (F4) synced | Device only | Synced (FM3) |

  Page 1 of **every** episode is public, indexed and used as the social teaser, so search engines and social platforms always see something. The login prompt is a quiet inline block, never a modal and never before page 1.
- **Enforcement:** the worker serves pages 2+ of episodes beyond `FREE_EPISODES` only to a valid session. Hiding them in the frontend is not enough. Free episodes (1–4) and every page 1 are plain static files.
- **Login:** the same Google sign-in as the admin (O2), open to anyone, with no email allowlist. The worker verifies the ID token, creates the user (`users(id, email, name, created_at)`) and sets the session cookie. We store only email and name from Google, nothing else. No passwords, no other login methods. Add a short privacy note on the sign-in screen ("Kami hanya simpan email dan nama untuk membuka komik dan menyimpan bacaanmu. Tanpa iklan.") and a "Hapus akun saya" button that deletes the row and the user's synced data.
- **Reading the rest of the site never needs login.** Kitab, kutipan, kisah, search, quiz and share cards stay open to everyone. The comic is the only content with a login prompt.
- **Auto-post (O1) integration:** a new post kind *Komik*: page 1 as the Instagram/Facebook carousel cover, panels as a swipeable carousel (up to 4 images on X). The link goes to `/komik/:slug`, where the rest needs a login. Posted on release day.
- **Production pipeline (per episode):** script from `kisah.md` → panel breakdown in `manga/plan/kisah-N.md` (copy the `kisah-1.md` template) → art → lettering in Bahasa Indonesia → export 4:5 pages to `public/assets/komik/{slug}/{page}.jpg` (episodes 1–4 and every page 1) or to the worker's storage (the gated pages). Character look must follow `manga/characters/*.md`.
- **Art generation is the owner's call.** The roadmap does not authorise generating any art. Before the first episode is drawn with an image model, the engineer asks the owner for a go-ahead and states the cost (Cloudflare FLUX is free; Gemini costs about Rp 620–720 per redraw). The pilot episode is Kisah 1 (*Ban Kempis di Tikungan Senja*), where the panel plan already exists.

**Done when:** the pilot episode is live at `/komik/ban-kempis-di-tikungan-senja`; a visitor who is not logged in can read episodes 1–4 fully and only page 1 of episode 5+; after Google sign-in the full episode opens without reload; the gated pages return 401 without a session; the episode list shows an open / "login to read" badge; page cards share to WhatsApp and social; every episode is in `sitemap.xml`; "Hapus akun saya" removes the account.

#### Premium bundle ("Anak Berbakti")
FM2 unlimited + FM4 all audio + extra card themes + 50 AI credits/month. The comic is **not** part of Premium: it is free for anyone who logs in. Suggested **Rp 19.000/bulan or Rp 149.000/tahun** — validate with a fake-door test (button that measures clicks before we build payments).

---

### 5.3 MONETIZATION (no ads)

| # | Product | Model | Suggested price | Margin | When |
|---|---|---|---|---|---|
| M1 | **Traktir Pak Abi Kopi** — tip jar | Trakteer / Saweria / QRIS link | Rp 10.000 per "kopi" | ~90% | **Now (before Hari Ayah, 12 Nov)** |
| M2 | **AI credits** for Sabda Bapak | Pay-as-you-go | Rp 10.000 / 30 generations | ~75% | Phase 3 |
| M3 | **Buku Kitab Bapakku** — personalised printed book (their dad's sayings + our kitab + their name on the cover) | Print-on-demand, pre-order | Rp 199.000–249.000 | ~40% | Pre-order Jan 2027 for **Lebaran 2027** (~10 Mar 2027) |
| M4 | **Kitab Nasihat Bapak-Bapak** — standard edition book | Print run / POD | Rp 129.000 | ~45% | With M3 |
| M5 | **Digital packs** — WA sticker pack, wallpapers, printable **Kalender 2027** | One-time download | Rp 15.000–35.000 | ~90% | Calendar: **Dec 2026** |
| M6 | **Premium "Anak Berbakti"** | Subscription | Rp 19.000/bln | ~80% | Phase 3 |
| M7 | **Merch** — enamel mug `2:11:9`, kaos, stiker perkakas | POD partner | Rp 59.000–129.000 | ~35% | Phase 4 |
| M8 | **Komik print & IP licensing** — printed *Komik Pak Abi Vol. 1* (first 12 episodes, after FM5 is live), then licensing | Print-on-demand / licensing | Rp 79.000 | ~45% | Phase 4+ |

**Why these and in this order:** M1 needs no code and catches goodwill from the auto-post traffic immediately. M5 calendar rides the year-end window. M2/M6 only make sense once FM1/FM2 have usage. M3 is the hero product — personal, giftable, high ticket, and seasonal (Lebaran, Hari Ayah 12 Nov, Father's Day June) — but needs FM2 data first.

**Payments:** start with links (Trakteer, Lynk.id/Mayar for digital goods) = zero integration. Move to Midtrans or Xendit (QRIS, e-wallet, VA) only when M2/M6 launch.

**Considered and parked:** banner/programmatic ads (owner preference + hurts the product); native brand sponsorship and affiliate links (too close to ads; revisit only if a brand fits the story *and* the owner wants it).

---

### 5.4 OWNER TOOLS (internal)

#### O1. Auto-post to Instagram, Threads, Facebook and X · **P0** · owner priority

**Why (owner):** this is the acquisition engine. It costs nothing per post, works while you sleep, and we already have 583 finished cards — **one post a day for 19 months** before a single repeat, and kisah/kutipan posts on top of that. Consistent daily posting is what grows an account; doing it by hand is what makes people stop.

**What (spec):**

- **Platforms & APIs** (engineer: verify current limits, permissions and pricing before building — these change often):
  | Platform | API | Notes |
  |---|---|---|
  | Instagram | Instagram Graph API content publishing (Business/Creator account) | 2-step: create media container from a **public JPEG URL** → publish. Daily publish limit per account. Captions: links not clickable → "link di bio". |
  | Threads | Threads API | 2-step container → publish, image via public URL, 500-char text. |
  | Facebook | Graph API, Page photos/feed | Needs a Facebook **Page** and a Page token. |
  | X | X API v2 (`POST /2/tweets` + media upload) | Write access is **paid**; get the current price first. If too costly, X becomes "manual": admin shows a *Copy caption + download image* button instead. |
  - One Meta app covers IG, Threads and FB. Since only the owner's own accounts post, check whether the app can stay in development mode and avoid full App Review.
- **Content for posts** (rotation, no repeats until the pool is used up):
  - **Bait card** (default, daily): image `https://abimisme.situs.id/assets/kitab/{j}-{b}-{bait}.jpg`.
  - **Kutipan vs Kitab** (2×/week): kutipan asli as the hook, kitab as the punchline.
  - **Kisah teaser** (1×/week): first paragraph + link; carousel later.
  - **Komik** (1×/week, once FM5 ships): episode page 1 as the carousel cover, remaining panels as the swipe, link to `/komik/:slug`.
  - Bab 1–3 may be posted like any other bab; their text is never edited.
- **Caption templates per platform** (`worker/src/captions.ts`), respecting limits (X 280 with link = 23 chars, Threads 500, IG 2,200). Example IG:
  ```
  "HP di-charge jangan sambil dipakai, nanti baterainya hamil." — kata bapak

  Kitab 1:3:3 —
  sebagaimana raga, gawai pun butuh jeda…

  Baca selengkapnya: link di bio 👉 abimisme.situs.id
  #nasihatbapak #bapakbapak #abimisme
  ```
- **Schedule:** default 1 post/day at **19:30 WIB** (hypothesis; test 06:30 and 12:00). Queue is generated 14 days ahead; owner can edit.
- **Architecture:** a Cloudflare Worker `abimisme-api` + D1 (same setup as our other worker sites) with a **Cron Trigger every 5 min** that publishes due posts. Per-platform status so a failure on X never re-posts to IG. Up to 3 retries with backoff, then `failed` and shown in admin.
- **Tokens:** stored encrypted in D1 (key in Worker secret). IG/Threads long-lived tokens expire (~60 days): a daily cron refreshes them and the admin warns 7 days before expiry.
- **Data model (D1):**
  ```
  posts(id, kind, bait_code, story_slug, image_url, scheduled_at, created_by, created_at)
  post_targets(post_id, platform, caption, status[queued|posting|posted|failed|skipped],
               remote_id, remote_url, error, attempts, posted_at)
  connections(platform, account_name, token_enc, expires_at, enabled)
  used_content(kind, ref, last_posted_at)   -- rotation memory
  ```
- **Link tracking:** every link carries `?src=ig|th|fb|x` (no personal data) so we can see which platform brings readers.

**Done when:** a scheduled post goes out to all 4 platforms (or 3 + X manual) with no human action; a failure on one platform is visible in admin and retried; tokens refresh automatically; 14 days of queue are always present.

#### O2. Admin page with Google SSO · **P0** · owner priority

**Why (owner):** you stay in control without touching code: see what goes out, change it, and **post instantly in one click** when something is timely (e.g. on Hari Ayah).

**What (spec):**

- **Route:** `/admin` in the SPA. Not pre-rendered, `noindex`, **not in sitemap**, blocked in `robots.txt`.
- **Login:** "Masuk dengan Google" (Google Identity Services). The browser sends the Google ID token to `POST /api/auth/google`; the **worker** verifies signature, `aud` = our client ID, `iss`, `exp`, `email_verified`, and **`email` ∈ `ADMIN_EMAILS`** (Worker secret, initially `febri.init@gmail.com`). Then it sets an `HttpOnly; Secure; SameSite=Lax` session cookie (7 days). Every `/api/admin/*` call checks the session. The frontend hiding buttons is *not* security — the worker check is.
  - Prefer serving the API on the same site (e.g. `abimisme.situs.id/api/*` via a Cloudflare route) so the cookie just works; otherwise use `api.abimisme.situs.id` with strict CORS to the site origin.
- **Screens:**
  1. **Antrian (Queue)** — next 14 days as a list: date/time, card thumbnail, caption preview, a chip per platform (`queued / posted ✓ / failed !`).
     - **"Posting sekarang"** — one click posts that item to all enabled platforms immediately. Button turns into live per-platform progress (IG ✓ · Threads ✓ · FB ✓ · X …). A 5-second "Batal" toast right after the click is the only safety net (no confirm dialog — the owner asked for one click).
     - Edit caption (per platform), change time, swap bait (opens search from F1), skip, delete.
  2. **Riwayat (History)** — what was posted, with links to the live posts and click counts from `?src=`.
  3. **Koneksi (Connections)** — each platform: connected account, token expiry, enable/disable toggle, "Hubungkan ulang".
  4. **Global pause** — one switch to stop all auto-posting (e.g. during a sensitive national moment).
- **Audit:** every admin action is logged (who, what, when).

**Design notes:** admin uses the same paper/ink theme but denser; mobile-first, because the owner will use it from a phone. Thumbnails 64 px; the "Posting sekarang" button is the only terracotta primary button on each row.

**Done when:** logging in as `febri.init@gmail.com` shows the queue; any other Google account sees "Bukan admin" and gets 403 from the API; one click posts to all platforms and the row updates without reload.

---

## 6. Phased plan

Dates are targets; scope wins over dates.

| Phase | Window | Goal | Ships |
|---|---|---|---|
| **0. Foundation** | 2–8 Nov 2026 | Can measure; has a backend | Cloudflare Web Analytics; `abimisme-api` worker + D1 skeleton; `/api/event`; M1 tip-jar link in footer + end of kisah |
| **1. Find & Grow** | 9 Nov – 13 Dec | Search live; daily auto-posting live | **F1 Cari**, **O2 Admin + SSO**, **O1 Auto-post** (IG, Threads, FB first; X after cost check), F2 Story card + WA text |
| **2. Come back** | 14 Dec – 31 Jan 2027 | Habit | F3 Nasihat Hari Ini + Telegram/WA channel, F4 bookmarks, F5 Tebak 2.0, M5 Kalender 2027 (Dec), **user login (open Google sign-in, reuses the admin login)** and **FM5 comic** (`/komik`, Kisah 1 as pilot, episodes 1–4 open, rest need login) |
| **3. Freemium** | Jan – Mar 2027 | First recurring revenue | FM1 Sabda Bapak + M2 credits, FM2 Kitab Bapakku, M3/M4 book **pre-order opens early Jan for Lebaran**, Premium fake-door → M6 |
| **4. Expand** | Apr – Jun 2027 | Diversify | FM3 sync, FM4 audio, F6 character pages, M7 merch, M8 printed comic volume |

**Quick win this week:** Hari Ayah Nasional is **12 Nov**. Before then: tip jar live, and a manually posted "Hari Ayah" card series (the admin won't be ready; post by hand).

---

## 7. Owner checklist (things only you can do)

- [ ] Create a **Google Cloud OAuth client** (Web) for `abimisme.situs.id` and send the client ID to the engineer.
- [ ] Switch Instagram to a **Business/Creator** account; create/confirm a **Facebook Page**; set up **Threads** on the same IG.
- [ ] Create a **Meta developer app** and add the engineer as developer.
- [ ] Create an **X developer account**; decide whether the paid API is worth it (else X = manual).
- [ ] Open **Trakteer/Saweria** (and later Midtrans/Xendit) accounts.
- [ ] Decide prices (§5.3) and approve Premium fake-door test.
- [ ] Pick a voice for "Suara Pak Abi" (Phase 4).

---

## 8. Notes for the AI engineer

### 8.1 Repo conventions (do not break)
- `app/routes.ts` and `scripts/site-paths.ts` move together. **New public route ⇒ add to `site-paths.ts` (sitemap).** `/admin` is the exception: never pre-rendered, never in the sitemap.
- Content is parsed from Markdown in `app/lib/parse.ts`; reuse `content.ts` (`baits`, `kutipan`, `stories`, `usedIn`, `asliOf`, `baitCode`) — don't re-parse.
- Every component in `app/components/` has a `.stories.tsx`.
- `npm run typecheck && npm run lint` before every PR; `npm run build:local` to check under the `/for-fun/abimisme/` base path (search URLs and assets must respect `import.meta.env.BASE_URL`).
- Never edit bab 1–3 in any content file.

### 8.2 New code layout
```
app/lib/search.ts            build + query index (lazy chunk)
app/lib/search-synonyms.ts   slang/synonym map
app/lib/topics.ts            situation chips
app/routes/cari.tsx          search page
app/routes/admin.tsx         admin SPA (client only)
app/routes/komik-list.tsx    episode list (free / locked state)
app/routes/komik.tsx         comic reader (pages 2+ of locked episodes come from the worker)
app/components/SearchField, SearchResult, TopicChips, AdminQueueRow, PlatformChip (+ stories)
worker/                      Cloudflare Worker "abimisme-api"
  src/index.ts               router: /api/auth, /api/admin/*, /api/event
  src/auth.ts                Google ID token verification, sessions
  src/publish/{instagram,threads,facebook,x}.ts   one adapter per platform, same interface
  src/captions.ts            per-platform caption templates
  src/cron.ts                every 5 min: publish due; daily: refresh tokens, top up queue
  migrations/*.sql           D1 schema
```
Platform adapter interface: `publish(post, caption, token) → { remoteId, remoteUrl }` and throw a typed error (`RateLimited | AuthExpired | Rejected | Transient`) so the cron knows whether to retry.

### 8.3 Security
- Secrets (`GOOGLE_CLIENT_ID`, `ADMIN_EMAILS`, `TOKEN_ENC_KEY`, platform app secrets) only in Worker secrets, never in the repo or the static bundle.
- Verify Google tokens server-side; allowlist by email; CSRF: `SameSite=Lax` cookie + require `Content-Type: application/json` on mutating calls.
- Rate-limit `/api/event` and the future AI endpoint per IP.

### 8.4 Events to track (`POST /api/event`, no personal data, no cookies)
`search` (query, result count) · `share` (kind, format) · `bookmark` · `quiz_finished` (score) · `tip_click` · `post_click` (`src`) · `komik_read` (slug, last page) · `komik_login_prompt_view` / `komik_login_click` / `komik_login_done`. Store aggregated per day in D1.

---

## 9. Notes for the AI designer

- **Keep the kitab feel.** Paper, ink, terracotta, lantern palette; serif for kitab text, clean sans for UI; generous line height. Dark mode for everything.
- **Comic screens (FM5):** episode list with *open / login to read* badges, comic reader (4:5 page, swipe or scroll, panel-by-panel zoom on mobile), login-gate fade with the soft "Masuk dengan Google, gratis" line, page share card with the bait reference `(1:1:5)` in the footer. Lettering must stay readable at 360 px wide; keep speech in Bahasa Indonesia, kitab quote panels styled like the web (serif, terracotta underline).
- **New screens to design:** Cari (empty, typing, results grouped by bait, no results), share sheet with 4 options, 9:16 Story card template, Simpanan, Tebak streak + title card, Admin (Queue, History, Connections, login), Sabda Bapak input/result card, Kitab Bapakku cover themes, tip jar block ("Traktir Pak Abi kopi").
- **Search result card anatomy:** small italic kutipan asli (with quote marks) → kitab baris (serif, highlight matches in lantern yellow) → footer: `1:3:3 · Bab 3: Kesehatan dan Pola Hidup · Muncul di 2 kisah` → actions (Buka, Bagikan, Simpan).
- **Tone:** Pak Abi speaks in microcopy — empty states, errors, loading ("Sebentar, Bapak cari kacamata dulu…").
- **Monetization UI is quiet:** one warm block at the end of a kisah or in the footer; never a modal, never above the content.
- **Accessibility:** 4.5:1 contrast in both themes, tap targets ≥ 44 px, focus states visible, search fully keyboard-operable. Storybook a11y addon must pass.
- **Social cards:** keep the URL watermark legible at thumbnail size; test cards on IG grid (cropped to 4:5 preview) and X timeline (cropped 16:9).

---

## 10. Risks

| Risk | Mitigation |
|---|---|
| Platform API rules/prices change (esp. X, Meta review) | Adapter per platform; manual-copy fallback in admin; X last |
| Tokens expire silently, posting stops | Daily refresh cron + admin warning + email to owner on failure |
| Same card repeated / feels spammy | Rotation table, mix of post kinds, max 1–2 posts/day |
| AI produces offensive or off-style text | Few-shot prompt from real pairs, moderation, daily spend cap, report button |
| Search misses slang | Synonym map + zero-result log reviewed monthly |
| Physical book logistics | Pre-order only, POD partner, clear delivery dates before Lebaran |
| Comic needs weekly art and falls behind | Build 6 episodes before launch; skip a week openly rather than ship rushed art; every episode has a plan file first |
| Login gate annoys readers or leaks | Page 1 of every episode and episodes 1–4 stay open, nothing else on the site needs login, the gate is enforced by the worker, one-tap Google sign-in |
| Storing user accounts adds privacy duty | Store only email and name, privacy note on sign-in, "Hapus akun saya", no trackers |
