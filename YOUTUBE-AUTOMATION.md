# ZIGO Ministries — automatic YouTube feed

This upgrade is limited to the existing Watch workspace. It does not change Supabase,
church records, private drafts, payments, or the homepage SEO. The existing
sermon notes, speaker/category search, Facebook Live and editor preview remain.

## One-time activation

1. In Google Cloud Console, enable **YouTube Data API v3** in a project controlled
   by ZIGO Ministries. Create an API key and restrict its API access to YouTube
   Data API v3. Do not put the key into HTML, JavaScript, GitHub variables, a commit
   or a chat. GitHub-hosted runners do not have a fixed IP; the key is used only
   inside the workflow secret environment.
2. In the GitHub repository **Settings → Secrets and variables → Actions → Secrets**,
   create a repository secret named **YOUTUBE_API_KEY**. Check the Google Cloud
   quota page; the workflow makes one live search per normal run.
3. The existing configured channel is **UCNv9BRJap2ZK0UCWByTefmQ**
   ([channel](https://www.youtube.com/@ZionChurchBanglore1999)).
   The runner obtains the uploads playlist from the channel API. It finds exactly
   one public playlist titled **Sermons** and **Worship & Praise** (case-insensitive;
   ampersand and “and” equivalent). The real channel currently has no exact
   Worship & Praise playlist, so the two verified public playlists Sunday Worship
   (PL6lEg6IAlJw1Cn8FVuyc9K271XNwWu5PH) and SUNDAY KANNADA WORSHIP
   (PL6lEg6IAlJw2vtJwN3uBFmXPMNOb6C35E) are combined and deduplicated.
   An exact Worship & Praise playlist or explicit override takes priority.
   To override the selections or resolve ambiguous matches, create Actions repository variables
   **YOUTUBE_SERMONS_PLAYLIST_ID** and/or **YOUTUBE_WORSHIP_PLAYLIST_ID** using
   the exact value after `list=` in each corresponding playlist URL. Do not
   guess IDs. The workflow prints verified IDs and warns about unresolved playlists.
   Public videos owned by this channel are included; private/unlisted videos,
   external-channel playlist entries and upcoming streams are omitted.
4. Merge the reviewed change into main after configuring the secret. GitHub
   Pages must remain set to **GitHub Actions** (the existing deployment source).
   The existing verified Pages workflow will build the JSON into its public
   artifact, publish, and run the existing live SEO gate. Use Actions →
   Deploy verified GitHub Pages release → Run workflow if needed.
5. Confirm the job's playlist statuses and verify Watch → Live, Sermons and
   Songs & playlists on the live site. Inspect the served assets/youtube-feed.json
   for metadata only, never a credential.

## Operation

- GitHub Actions refreshes the snapshot at minutes 17 and 47 of each hour (UTC),
  and on deployment/manual dispatch. A visitor refreshes the same-origin
  snapshot on entering a Watch tab, every five minutes while visible, and when
  returning to the browser tab. Discovery is near-periodic, not instantaneous;
  GitHub can delay or drop scheduled runs. Public repositories can have scheduled
  workflows disabled after 60 days without activity; check Actions if updates
  stop and re-enable the schedule if needed.
- The exact rolling cutoff is calculated in India Standard Time (inclusive
  calendar date), and actual video publication timestamps, never dates added to
  playlists, are used. Future publications, private/unlisted and duplicate
  videos are excluded. For leap day, the cutoff is February 28 two years before.
  The website independently reapplies the cutoff each time it refreshes.
- Latest shows the six newest videos, and the gallery continues with the
  remaining eligible channel videos. Sermons and worship use their respective
  playlists. Inspiration remains curated, with the same date filter.
- Playback uses existing website player patterns and YouTube links; nonembeddable
  videos link to YouTube. Existing published CMS sermon records enrich matching
  videos with notes and speaker/category fields without adding manual video rows.
- If a playlist cannot be uniquely resolved, only that section reports it.
  Archive API failure stops publication, leaving the last successful site intact.
  After 75 minutes an unchanged snapshot is labeled stale and a live status is
  not represented as current. After 24 hours, metadata expires and a channel
  link is displayed. Live API failure is shown as unknown rather than offline.
- No video entry or API key is stored in browser code or localStorage. No media
  downloads, notifications, new paid provider, or database migration.
- The scheduled workflow is quota-conscious (one search per run, at most 150
  API requests per refresh); actual quotas and GitHub runner availability must
  be monitored. No additional billing service has been provisioned.

## Tests and rollback

```sh
python3 -m unittest discover -s .github/scripts -p test_youtube_feed.py
node .github/scripts/test_youtube_browser.cjs
python3 .github/scripts/seo_gate.py --directory .
```

Unit tests use synthetic public metadata, not actual church records. Confirm
a real upload, the two playlist IDs, and a real active broadcast after the API
is enabled. To roll back, revert the change commit(s) in main and run the prior
existing Pages workflow; the manual CMS data has not been deleted or changed.
