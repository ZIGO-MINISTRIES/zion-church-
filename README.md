# Zion Miracle Harvest Church | ZIGO Ministries — website and church platform

One website that is both a **public church website** and a **church management platform**.
It is plain HTML, CSS and JavaScript (no build step), so it still works on GitHub Pages. The database part uses **Supabase**.

| Phase | What it is | Needs a database? |
|---|---|---|
| **1. Public website** | Welcome page, home (with *The Year of* banner, ticker, social links), About, New Here, Watch (YouTube + Facebook live, sermon library, songs, notes, inspiration), Pray, Ministries, Events, Give (UPI QR + Razorpay), Contact, AI helper chat | **No.** Works the moment you upload it. |
| **2. Community** | Member sign-up and login, profile, family, directory with privacy controls, attendance, groups, events, prayers, volunteering, birthdays, notifications, digital church ID | **Yes** (Supabase) |
| **3. Church management** | Admin dashboard for pastors, administrators and ministry leaders: members, visitors and follow-up, attendance, prayer and testimony approval, events, sermons, media, ministries, Andrews cell groups, donations, volunteers, monthly reports, announcements, roles | **Yes** (Supabase) |

Until you connect Supabase, the member portal and dashboard stay hidden from the public (visitors see "coming soon" if they open the link) and every form on the public site sends its message to your WhatsApp instead. Nothing is broken, it is simply waiting for its database.

---

## 1. Put the site online (Phase 1)

1. Copy this folder into your GitHub Pages repository. **Keep your existing `assets/media/` folder** (logo, hero and event posters). The images are not part of this download.
2. Open `assets/scripts/config.js`. This is the one file you edit for settings. Each setting has a comment.
3. Fill in what you have:
   - `yearTheme`: the *The Year of …* banner (year, title and verse). **The current text ("Harvest", Galatians 6:9) is only a placeholder. Please replace it.**
   - `social`: YouTube, Facebook, Instagram, Telegram, X. Leave a link empty to hide that button.
   - `live.youtubeVideoId` and, ideally, `live.youtubeChannelId` (starts with `UC…`) so the Watch page always shows your current live stream.
   - `live.facebookUrl`: the link of a Facebook video or live video. Facebook only embeds public videos.
   - `zoom.url`: your permanent Zoom meeting link for the live prayer room (Zoom cannot be embedded, so the page links out to it).
   - `give.upiId`: your church UPI ID. The QR code on the Give page appears automatically.
   - `email`: the church email.
4. Add your own words in `assets/scripts/content.js`: pastor name, message and testimony, the church story and the team are in the `PROFILE` block at the top. Until then those pages show a friendly "coming soon" note. **Nothing about the pastor, team, governance or the Build to Impact project was invented.**

> The *Statement of Faith*, *Membership*, *Accountability* and ministry descriptions are **drafts written from general Christian practice**. Please have your pastors review and edit them before you rely on them.

## 2. Turn on the member portal and dashboard (Phases 2 and 3)

1. Create a free project at <https://supabase.com>.
2. In Supabase open **SQL Editor → New query**, paste the whole of `supabase/schema.sql`, and press **Run**. This creates every table, the privacy rules, member numbers (ZMHC-000001…), receipt numbers (ZMHC-R-0001…) and your starter sermons.
3. In **Project Settings → API** copy the *Project URL* and the *anon public* key into `config.js`:
   ```js
   supabase: { url: "https://xxxx.supabase.co", anonKey: "eyJ..." },
   ```
   The anon key is meant to be public. The database rules (row level security) are what protect your data. **Never** put the `service_role` key in this site.
4. In Supabase **Authentication → URL Configuration**, set *Site URL* to your website address. In **Authentication → Providers → Email**, keep "Confirm email" on.
5. Open your website and **register an account** with your own email.
6. Make yourself the first pastor. In the SQL Editor run (with your email):
   ```sql
   update public.profiles set role = 'pastor' where email = 'you@example.com';
   ```
   After this you can promote others from **Admin dashboard → Roles and access**. Nobody can promote themselves.
7. Reload the site. You will now see **Admin dashboard** in your portal sidebar.

**Roles.** *Member*: own portal only. *Leader* (ministry leader): visitors, attendance, prayer requests and testimonies, requests inbox, events, cell groups, volunteers, outreach and monthly reports. *Administrator* and *Pastor*: everything, including members, roles, sermons, media, announcements, notifications and finance. The database enforces this, not just the screen.

**Digital church ID.** Every member has an ID card (PNG download) with a QR code holding only their member number. On the dashboard, **Attendance → Mark attendance**, type or scan the number (a USB or phone barcode scanner that types text works) and press Enter.

**Automatic announcements.** Each announcement can have a start time, an end time, or repeat weekly on a chosen day; the site shows and hides them by itself. For birthday and anniversary greetings press the button in **Send notifications**, or schedule it every morning with the optional `pg_cron` snippet at the bottom of `schema.sql`.

**Sermon files.** *Admin → Sermon uploads* accepts a YouTube link, and can upload audio and PDF notes (stored in your Supabase `media` bucket, created by the SQL).

## 3. Accept online donations (Razorpay)

There are two ways. You can use either or both.

**UPI QR (no setup beyond the UPI ID).** Fill in `give.upiId`. Gifts made this way are recorded by the finance team in *Admin → Donations → Add donation*.

**Razorpay card, UPI and net banking.**
1. Create a Razorpay account and complete KYC. Start with **Test mode** keys.
2. Put the public **Key ID** (`rzp_test_…`, later `rzp_live_…`) into `give.razorpayKeyId`. Never put the Key *Secret* anywhere in the site.
3. In Razorpay **Settings → Payment capture**, set payments to *capture automatically*.
4. Deploy the webhook that records each paid gift (needs the [Supabase CLI](https://supabase.com/docs/guides/cli)):
   ```bash
   supabase functions deploy razorpay-webhook --no-verify-jwt
   supabase secrets set RAZORPAY_WEBHOOK_SECRET=choose_a_long_random_secret
   ```
5. In Razorpay **Settings → Webhooks** add the function URL, use the same secret, and tick **payment.captured**.
6. Make a small test payment. It should appear in *Admin → Donations* with a receipt number, and under *Give → My receipts* for a logged-in member.

Why a webhook? The browser can be tampered with, so it is never trusted to say "paid". Only Razorpay's signed message (checked in `functions/razorpay-webhook/handler.ts`) creates a donation. A gift is attached to a member only if the payer's email matches the member's email.

No card details ever touch this website or the database. Razorpay handles them.

*No Supabase yet but have Razorpay Payment Pages?* Put the links in `give.razorpayLinks` (one per fund) and the Give button opens them. Those gifts then need to be entered manually.

## 4. The church assistant ("Ask Zion")

It works on its own. It answers from the website's information (service times, locations, prayer, giving, how to visit) and says so when it does not know, pointing to WhatsApp. It does not give counselling or invent facts.

To connect a real AI later, set `chatbot.endpoint` to a URL **you** host that accepts `POST {message, history, language}` and replies `{reply: "...", links: [{label, href}]}`. If it is slow or fails, the built-in answers are used. Keep any AI key on your server, never in this website.

## 5. Try it before you connect anything (demo mode)

Open the site from your own computer (`index.html`, or `python3 -m http.server`). Because the address is local, a **demo mode** switches on with sample data kept only in your browser. It never switches on at your real web address.

Demo logins (password for all: `demo1234`): `member@zion.demo`, `leader@zion.demo`, `admin@zion.demo` (pastor). Set `demo: false` in `config.js` to turn demo mode off completely.

## 6. Languages

Navigation and the main interface are available in English, Kannada, Tamil and Malayalam. Longer new text (the new visitor guides, prayer and giving pages and the admin screens) is English only and falls back to English. **The translations were written by an AI and should be reviewed by native speakers** before you depend on them.

## What was tested, and what was not

Tested in a real browser (desktop and phone sizes), in demo mode: all pages and tabs, every form, the sermon search, login, registration, every portal section, every dashboard module, leader versus pastor access, moderation and publishing flowing through to the public pages, the digital ID, the UPI QR, the Razorpay hand-off (with a stand-in for Razorpay), no-backend fallback, all four languages, keyboard menus and basic accessibility.

The database file was run on a real PostgreSQL engine with 54 checks of the privacy rules (visitors cannot read members or approve their own posts, members cannot promote themselves or read others' data, leaders cannot see finance, and so on). The webhook's signature and replay logic was tested on its own.

**Not tested, because it needs your live accounts:** Supabase email confirmation and password reset emails, the live Razorpay payment window and webhook delivery, YouTube and Facebook playback, Zoom, and WhatsApp links. Please do one full test of each after setting up, in Razorpay test mode first.

## File map

```
index.html                     page shell
assets/styles/main.css         the pastel design system
assets/scripts/config.js       <- your settings
assets/scripts/content.js      <- your pastor/team/story text, and the About / New Here / Ministries pages
assets/scripts/data.js         service times, locations, funds, seed sermons
assets/scripts/schema.js       table and form definitions (match supabase/schema.sql)
assets/scripts/pages-*.js      public, member portal and admin pages
assets/scripts/chatbot.js      Ask Zion
supabase/schema.sql            run once in Supabase
supabase/functions/razorpay-webhook/   payment webhook (deploy with the Supabase CLI)
```
