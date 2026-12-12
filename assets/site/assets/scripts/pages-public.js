/* Zion Miracle Harvest Church | ZIGO Ministries — public pages. */
const leaveHooks = [];
const onLeave = (fn) => leaveHooks.push(fn);
const runLeave = () => { while (leaveHooks.length) { try { leaveHooks.pop()(); } catch (e) { /* ignore */ } } };

function pageHead(eyebrow, title, lead) {
  return h("header", { class: "page-head" }, eyebrow ? h("span", { class: "eyebrow" }, eyebrow) : null, h("h1", { class: "page-title" }, title), lead ? h("p", { class: "lead" }, lead) : null);
}
function tabbed(page, sub, tabs, head) {
  const cur = tabs.find((x) => x.id === sub) || tabs[0];
  const panel = h("div", { class: "tab-panel", role: "tabpanel", id: "panel-" + cur.id });
  const root = h("div", { class: "container section" }, pageHead(head.eyebrow, head.title, head.lead),
    tabsBar(tabs, cur.id, (id) => { location.hash = "#" + page + "/" + id; }, head.title), panel);
  const node = cur.render();
  panel.append(node);
  return root;
}
function loginPrompt(what) {
  return h("div", { class: "card pastel-lav center-card" }, h("h3", null, "Members only"), h("p", null, "Please log in or create a free member account to " + what + "."),
    h("div", { class: "cta-row center" }, h("a", { class: "btn primary", href: "#login" }, "Log in"), h("a", { class: "btn ghost", href: "#register" }, "Create account")));
}
function socialLinks(cls) {
  const names = { youtube: "YouTube", facebook: "Facebook", instagram: "Instagram", whatsapp: "WhatsApp", telegram: "Telegram", x: "X" };
  const wrap = h("div", { class: "social " + (cls || "") });
  Object.keys(names).forEach((k) => { const url = CONFIG.social[k]; if (url) wrap.append(h("a", { class: "social-link " + k, href: url, target: "_blank", rel: "noopener noreferrer", "aria-label": names[k] }, h("span", { class: "s-dot" }, names[k].slice(0, 1)), names[k])); });
  return wrap;
}

/* ---------- announcements ---------- */
function announcementActive(a, now) {
  const nowT = now.getTime();
  if (a.starts_at && new Date(a.starts_at).getTime() > nowT) return false;
  if (a.ends_at && new Date(a.ends_at).getTime() < nowT) return false;
  if (a.repeat === "weekly" && a.repeat_day) return DAYS[istNow().getUTCDay()] === a.repeat_day;
  return true;
}
async function loadAnnouncements() {
  const aud = DB.user ? (DB.isStaff() ? ["public", "members", "leaders"] : ["public", "members"]) : ["public"];
  const rows = await safeList("announcements", { filter: { audience: aud }, order: ["created_at", false] });
  const now = new Date();
  return rows.filter((a) => announcementActive(a, now)).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
}

/* ---------- next gathering countdown ---------- */
const DAYMS = 864e5;
function occurrence(s, now) {
  const ist = CONFIG.timezoneOffsetMinutes * 60000, wall = new Date(now + ist);
  const dayStart = Date.UTC(wall.getUTCFullYear(), wall.getUTCMonth(), wall.getUTCDate());
  let start = dayStart + ((s.day - wall.getUTCDay() + 7) % 7) * DAYMS + (s.h * 60 + s.m) * 60000;
  if (start + 90 * 60000 <= wall.getTime()) start += 7 * DAYMS;
  return start - ist;
}
function pickNext(now) {
  let live = null, next = null;
  D.schedule.forEach((s) => { const start = occurrence(s, now), it = { s, start }; if (start <= now) { if (!live || start > live.start) live = it; } else if (!next || start < next.start) next = it; });
  return live ? Object.assign({ live: true }, live) : Object.assign({ live: false }, next);
}
function nextGatheringCard() {
  const name = h("h3", null), meta = h("p", { class: "muted" }), act = h("div", { class: "cta-row" });
  const nums = ["d", "h", "m", "s"].map((k) => h("b", { id: "cd-" + k }, "0"));
  const labels = ["Days", "Hours", "Minutes", "Seconds"];
  const cd = h("div", { class: "countdown", role: "timer", "aria-label": "Time until the next gathering" }, nums.map((n, i) => h("div", { class: "cd" }, n, h("span", null, labels[i]))));
  const liveBox = h("div", { class: "live-now", hidden: true }, h("span", { class: "pulse" }), "Happening now — join us");
  let key = "";
  function tick() {
    if (!name.isConnected) return;
    const now = Date.now(), g = pickNext(now), k = g.s.id + g.start + g.live;
    if (k !== key) {
      key = k;
      name.textContent = t(g.s.nameKey);
      meta.textContent = t("day." + g.s.day) + " · " + fmtTime(g.s) + " · " + (g.s.online ? t("online") : D.locations[g.s.loc].place);
      clear(act);
      act.append(g.s.online ? ctaBtn({ label: "Join online", href: "#pray/room", kind: "soft" }) : ctaBtn({ label: t("next.dirs"), href: D.locations[g.s.loc].map, kind: "soft" }), ctaBtn({ label: "Watch live", href: "#watch/live", kind: "ghost", icon: "video" }));
    }
    cd.hidden = g.live; liveBox.hidden = !g.live;
    if (!g.live) {
      const diff = Math.max(0, g.start - now);
      nums[0].textContent = Math.floor(diff / DAYMS); nums[1].textContent = pad(Math.floor(diff % DAYMS / 36e5));
      nums[2].textContent = pad(Math.floor(diff % 36e5 / 6e4)); nums[3].textContent = pad(Math.floor(diff % 6e4 / 1e3));
    }
  }
  const timer = setInterval(tick, 1000); onLeave(() => clearInterval(timer));
  const card = h("div", { class: "card next-card pastel-sky" }, h("div", null, h("span", { class: "eyebrow" }, t("next.tag")), name, meta, act), cd, liveBox);
  setTimeout(tick, 0);
  return card;
}

/* ---------- welcome ---------- */
function welcomePage() {
  const times = h("div", { class: "list-card" });
  D.schedule.forEach((s) => times.append(h("div", { class: "list-row" }, h("div", null, h("b", null, t(s.nameKey)), h("small", null, s.online ? t("online") : D.locations[s.loc].place)), h("strong", { class: "accent" }, t("day." + s.day) + " · " + fmtTime(s)))));
  const locs = h("div", { class: "list-card" });
  Object.values(D.locations).forEach((l) => locs.append(h("a", { class: "list-row link-row", href: l.map, target: "_blank", rel: "noopener noreferrer" }, h("div", null, h("b", null, l.name), h("small", null, l.city)), h("span", { class: "accent" }, t("contact.dirs")))));
  return h("section", { class: "welcome" }, h("div", { class: "container" },
    h("img", { class: "w-logo", src: "assets/media/brand/zigo-ministries-logo.webp", alt: "ZIGO Ministries logo", width: 84, height: 84 }),
    h("span", { class: "eyebrow" }, t("welcome.tag")), h("h1", { html: t("welcome.h1") }), h("p", { class: "lead" }, t("welcome.p")),
    h("div", { class: "grid g2 w-grid" }, h("div", { class: "card" }, h("h2", null, t("welcome.times")), times), h("div", { class: "card" }, h("h2", null, t("contact.locations")), locs)),
    h("a", { class: "btn primary lg", href: "#home" }, t("welcome.more"), icon("arrow", 18))));
}

/* ---------- home ---------- */
function homePage() {
  const yt = CONFIG.yearTheme;
  /* verse card */
  let vi = 0;
  const vt = h("blockquote"), vr = h("figcaption");
  const showVerse = (i) => { vi = (i + D.verses.length) % D.verses.length; vt.textContent = "“" + D.verses[vi][0] + "”"; vr.textContent = D.verses[vi][1] + " · KJV"; };
  showVerse(0);
  const vtimer = setInterval(() => showVerse(vi + 1), 9000); onLeave(() => clearInterval(vtimer));
  const verse = h("figure", { class: "verse card", "aria-live": "polite" }, h("span", { class: "eyebrow" }, t("verse.kicker")), vt, vr,
    h("div", { class: "verse-nav" }, h("button", { class: "icon-btn", type: "button", "aria-label": "Previous verse", onclick: () => showVerse(vi - 1) }, "←"), h("button", { class: "icon-btn", type: "button", "aria-label": "Next verse", onclick: () => showVerse(vi + 1) }, "→")));

  const hero = h("section", { class: "hero" }, h("div", { class: "container hero-grid" },
    h("div", null, h("span", { class: "eyebrow" }, "ZIGO MINISTRIES · BENGALURU"), h("h1", { html: t("hero.h1") }), h("p", { class: "lead" }, t("hero.p")),
      h("div", { class: "cta-row" }, h("a", { class: "btn primary lg", href: "#visit" }, t("hero.visit"), icon("arrow", 18)), h("a", { class: "btn ghost lg", href: "#watch/live" }, icon("video", 18), "Watch live"))),
    verse));

  const banner = h("section", { class: "year-banner", "aria-label": "Theme for the year" }, h("div", { class: "container yb-inner" },
    h("div", { class: "yb-text" }, h("span", { class: "yb-lead" }, yt.lead), h("span", { class: "yb-title" }, yt.title), h("span", { class: "yb-year" }, yt.year)),
    h("figure", { class: "yb-verse" }, h("blockquote", null, "“" + yt.verse + "”"), h("figcaption", null, yt.ref))));

  /* ticker */
  const tickerTrack = h("div", { class: "ticker-track" });
  const ticker = h("div", { class: "ticker", role: "region", "aria-label": t("ticker.aria") }, h("span", { class: "ticker-label" }, t("ticker.label")), h("div", { class: "ticker-view" }, tickerTrack));
  (async () => {
    const items = [];
    (await loadAnnouncements()).filter((a) => a.audience === "public").forEach((a) => items.push({ text: a.title, href: "#events", ann: true }));
    const evs = await safeList("events", { filter: { is_public: true }, order: ["starts_at", true] });
    evs.filter((e) => new Date(e.starts_at) > new Date()).slice(0, 4).forEach((e) => items.push({ text: fmtDateTime(e.starts_at) + " · " + e.title, href: "#events", ann: true }));
    const now = Date.now();
    D.schedule.map((s) => ({ s, start: occurrence(s, now) })).sort((a, b) => a.start - b.start).forEach(({ s }) => items.push({ text: t("day." + s.day) + " " + fmtTime(s) + " · " + t(s.nameKey) + " · " + (s.online ? t("online") : D.locations[s.loc].place), href: s.online ? "#pray/room" : "#visit/plan-visit" }));
    const group = (hidden) => h("div", { class: "ticker-group", "aria-hidden": hidden ? "true" : null }, items.map((it) => h("a", { class: "ticker-item" + (it.ann ? " ann" : ""), href: it.href, tabindex: hidden ? "-1" : null }, it.text)));
    tickerTrack.append(group(false), group(true));
    tickerTrack.style.animationDuration = Math.max(28, Math.round(items.reduce((n, i) => n + i.text.length, 0) * 0.22)) + "s";
  })();

  /* quick actions */
  const quick = [["Plan your visit", "New here? Everything you need.", "#visit", "pastel-lav", "map"], ["Watch & listen", "Live, sermons, songs and notes.", "#watch", "pastel-sky", "video"], ["Prayer", "Request prayer or join the prayer room.", "#pray", "pastel-rose", "heart"], ["Give", "Tithes, offerings and missions.", "#give", "pastel-butter", "gift"], ["Ministries", "Find your place to serve.", "#ministries", "pastel-mint", "users"], ["Member portal", "Your profile, groups and giving.", "#portal", "pastel-peach", "id"]].filter((q) => q[2] !== "#portal" || (CONFIG.features.portal && DB.mode !== "none"));
  const quickGrid = h("div", { class: "grid g3" }, quick.map(([ti, de, href, tone, ic]) => h("a", { class: "card link tile " + tone, href }, h("span", { class: "tile-ico" }, icon(ic, 22)), h("h3", null, ti), h("p", null, de))));

  /* watch strip */
  const strip = h("div", { class: "grid g3 sermon-strip" });
  safeList("sermons", { filter: { is_published: true }, order: ["preached_on", false], limit: 3 }).then((rows) => rows.slice(0, 3).forEach((s) => strip.append(sermonCard(s))));

  /* testimonies banner */
  const tb = h("div", { class: "tb-body", "aria-live": "polite" });
  let tbIdx = 0, tbTimer = null;
  const drawTb = (list) => {
    clear(tb);
    if (!list.length) { tb.append(h("p", { class: "tb-quote" }, t("tb.empty"))); return; }
    const x = list[tbIdx % list.length];
    tb.append(h("blockquote", { class: "tb-quote" }, "“" + x.text + "”"), h("cite", null, "— " + [x.name || "A church member", x.place].filter(Boolean).join(", ")));
    if (list.length > 1) tb.append(h("div", { class: "verse-nav" }, h("button", { class: "icon-btn", type: "button", "aria-label": t("tb.prev"), onclick: () => { tbIdx = (tbIdx - 1 + list.length) % list.length; drawTb(list); } }, "←"), h("button", { class: "icon-btn", type: "button", "aria-label": t("tb.next"), onclick: () => { tbIdx++; drawTb(list); } }, "→")));
  };
  drawTb([]);
  safeList("testimonies", { filter: { status: "approved" }, order: ["created_at", false], limit: 8 }).then((list) => { drawTb(list); if (list.length > 1) { tbTimer = setInterval(() => { tbIdx++; drawTb(list); }, 10000); onLeave(() => clearInterval(tbTimer)); } });

  const social = h("section", { class: "section tight" }, h("div", { class: "container card social-band pastel-lav" }, h("div", null, h("span", { class: "eyebrow" }, "Stay connected"), h("h2", null, "Follow Zion online"), h("p", null, "Sermons, announcements and moments from church life.")), socialLinks("big")));

  return h("div", null, hero, banner, ticker,
    h("section", { class: "section" }, h("div", { class: "container" }, quickGrid)),
    h("section", { class: "section tight" }, h("div", { class: "container" }, nextGatheringCard())),
    h("section", { class: "section" }, h("div", { class: "container" },
      h("div", { class: "split two" }, h("div", null, h("span", { class: "eyebrow" }, t("nav.live")), h("h2", null, t("watch.h2")), h("p", { class: "lead" }, t("watch.p")), h("div", { class: "cta-row" }, h("a", { class: "btn primary", href: "#watch/live" }, "Open the Watch page", icon("arrow", 16)), h("a", { class: "btn ghost", href: CONFIG.social.youtube, target: "_blank", rel: "noopener noreferrer" }, "YouTube channel", icon("ext", 16)))), createPlayer(null, { label: "Watch the latest service", title: "Zion livestream", channel: true })),
      h("h3", { class: "strip-h" }, "Recent messages"), strip)),
    h("section", { class: "section tight" }, h("div", { class: "container" }, h("div", { class: "tb card pastel-peach" }, h("span", { class: "eyebrow" }, t("nav.testimonies")), h("h2", null, t("tb.h2")), tb,
      h("div", { class: "cta-row center" }, h("a", { class: "btn primary", href: "#pray/testimonies" }, t("testi.form"), icon("arrow", 16)), h("a", { class: "btn ghost", href: "#pray/testimonies" }, t("tb.all")))))),
    social);
}

/* ---------- Watch ---------- */
function sermonThumb(s) { const id = youtubeId(s.video_url); return id ? "https://img.youtube.com/vi/" + id + "/hqdefault.jpg" : ""; }
function openVideo(title, url, extra) {
  const id = youtubeId(url), list = youtubeList(url);
  const src = list && !id ? "https://www.youtube-nocookie.com/embed/videoseries?list=" + list + "&autoplay=1" : "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
  const body = h("div", null, (id || list) ? h("div", { class: "player" }, h("iframe", { src, title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin" })) : h("p", null, "This video cannot be shown here."), extra || null, h("div", { class: "cta-row" }, ctaBtn({ label: "Open on YouTube", href: url, kind: "ghost", icon: "ext" })));
  modal({ title, body, wide: true });
}
function sermonCard(s) {
  const th = sermonThumb(s);
  const meta = [s.preached_on ? fmtDate(s.preached_on) : "", s.speaker, s.category].filter(Boolean).join(" · ");
  return h("article", { class: "card media-card" },
    h("button", { class: "thumb", type: "button", "aria-label": "Play " + s.title, onclick: () => openVideo(s.title, s.video_url, s.description ? h("p", { class: "muted" }, s.description) : null) }, th ? h("img", { src: th, alt: "", loading: "lazy", width: 480, height: 360 }) : null, h("span", { class: "play-ico" }, icon("play", 22))),
    h("div", { class: "media-body" }, h("h3", null, s.title), meta ? h("p", { class: "muted small" }, meta) : null,
      s.notes_url ? h("a", { class: "link", href: s.notes_url, target: "_blank", rel: "noopener noreferrer", download: true }, icon("download", 14), " Sermon notes") : null));
}
function sermonLibrary() {
  let rows = [], q = "", cat = "All", sort = "new", shown = 9;
  const root = h("div");
  const search = h("input", { type: "search", id: "sermon-search", placeholder: "Search by title, speaker, topic or date…", "aria-label": "Search sermons", oninput: debounce((e) => { q = e.target.value.trim().toLowerCase(); shown = 9; draw(); }, 150) });
  const catBox = h("div", { class: "chips" });
  const sortSel = h("select", { "aria-label": "Sort sermons", onchange: (e) => { sort = e.target.value; draw(); } }, h("option", { value: "new" }, "Newest first"), h("option", { value: "old" }, "Oldest first"), h("option", { value: "title" }, "Title A–Z"));
  const results = h("div"), more = h("div", { class: "cta-row center" }), count = h("p", { class: "muted small", role: "status" });
  root.append(h("div", { class: "toolbar" }, h("div", { class: "search-box grow" }, icon("search", 16), search), sortSel), catBox, count, results, more);
  function draw() {
    const cats = ["All"].concat([...new Set(rows.map((r) => r.category).filter(Boolean))]);
    clear(catBox); cats.forEach((c) => catBox.append(h("button", { class: "chip-btn" + (c === cat ? " on" : ""), type: "button", "aria-pressed": c === cat ? "true" : "false", onclick: () => { cat = c; shown = 9; draw(); } }, c)));
    let list = rows.filter((r) => (cat === "All" || r.category === cat) && (!q || [r.title, r.speaker, r.tags, r.description, r.category, r.preached_on, r.preached_on ? fmtDate(r.preached_on) : ""].some((v) => String(v || "").toLowerCase().includes(q))));
    list.sort((a, b) => sort === "title" ? String(a.title).localeCompare(b.title) : ((String(a.preached_on || "") < String(b.preached_on || "")) ? -1 : 1) * (sort === "new" ? -1 : 1));
    count.textContent = list.length + (list.length === 1 ? " sermon" : " sermons") + (q ? ' matching “' + q + '”' : "");
    clear(results); clear(more);
    if (!list.length) { results.append(emptyState("No sermons found", "Try a different word, or clear the search.")); return; }
    results.append(h("div", { class: "grid g3" }, list.slice(0, shown).map(sermonCard)));
    if (list.length > shown) more.append(h("button", { class: "btn ghost", type: "button", onclick: () => { shown += 9; draw(); } }, "Show more"));
  }
  safeList("sermons", { filter: { is_published: true }, order: ["preached_on", false] }).then((r) => { rows = r; draw(); });
  return root;
}
function mediaGrid(kinds, emptyText, channelPath) {
  return lazy(async () => {
    const rows = await safeList("media_items", { filter: { kind: kinds, is_published: true }, order: ["created_at", false] });
    if (!rows.length) return emptyState(emptyText, "In the meantime, you can find everything on our YouTube channel.", ctaBtn({ label: "Open YouTube", href: CONFIG.social.youtube + (channelPath || ""), kind: "ghost", icon: "ext" }));
    return h("div", { class: "grid g3" }, rows.map((m) => {
      const id = youtubeId(m.url), th = id ? "https://img.youtube.com/vi/" + id + "/hqdefault.jpg" : "";
      return h("article", { class: "card media-card" }, h("button", { class: "thumb", type: "button", "aria-label": "Open " + m.title, onclick: () => (id || youtubeList(m.url)) ? openVideo(m.title, m.url, m.description ? h("p", { class: "muted" }, m.description) : null) : window.open(m.url, "_blank", "noopener") }, th ? h("img", { src: th, alt: "", loading: "lazy", width: 480, height: 360 }) : null, h("span", { class: "play-ico" }, icon("play", 22))), h("div", { class: "media-body" }, h("h3", null, m.title), m.description ? h("p", { class: "muted small" }, m.description) : null));
    }));
  });
}
function notesList() {
  return lazy(async () => {
    const rows = (await safeList("sermons", { filter: { is_published: true }, order: ["preached_on", false] })).filter((s) => s.notes_url);
    if (!rows.length) return emptyState("Sermon notes are coming", "Downloadable notes will appear here after each message.");
    return h("div", { class: "card list-card" }, rows.map((s) => h("div", { class: "list-row" }, h("div", null, h("b", null, s.title), h("small", null, [s.preached_on ? fmtDate(s.preached_on) : "", s.speaker].filter(Boolean).join(" · "))), h("a", { class: "btn soft sm", href: s.notes_url, target: "_blank", rel: "noopener noreferrer", download: true }, icon("download", 14), "Download"))));
  });
}
function liveTab() {
  const yt = h("div", { class: "card" }, h("span", { class: "eyebrow" }, "YouTube Live"), h("h3", null, "Watch on YouTube"), createPlayer(null, { label: "Play live service", title: "Zion YouTube live", channel: true }),
    h("div", { class: "cta-row" }, ctaBtn({ label: "Open on YouTube", href: CONFIG.social.youtube, kind: "ghost", icon: "ext" })));
  const fbUrl = CONFIG.live.facebookUrl;
  const fb = h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Facebook Live"), h("h3", null, "Watch on Facebook"),
    fbUrl ? h("div", { class: "player" }, h("iframe", { src: "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(fbUrl) + "&show_text=false&width=560", title: "Zion Facebook live", loading: "lazy", allow: "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen", allowFullscreen: true }))
      : h("div", { class: "note-card" }, h("p", null, CONFIG.social.facebook ? "Join us live on our Facebook page." : "Our Facebook Live will appear here once the church adds its Facebook page.")),
    CONFIG.social.facebook ? h("div", { class: "cta-row" }, ctaBtn({ label: "Open Facebook", href: CONFIG.social.facebook, kind: "ghost", icon: "ext" })) : null);
  const sched = h("div", { class: "card" }, h("h3", null, "When we go live"), serviceRows(onsite()), h("p", { class: "muted small" }, "Services are streamed live when possible. Recordings are added to the Sermons tab."));
  return h("div", { class: "stack" }, h("div", { class: "grid g2" }, yt, fb), sched);
}
function watchPage(sub) {
  const tabs = [{ id: "live", label: "Live", render: liveTab }, { id: "sermons", label: "Sermons", render: sermonLibrary }, { id: "songs", label: "Songs & playlists", render: () => mediaGrid(["song", "playlist"], "Songs and playlists are coming", "/playlists") },
    { id: "notes", label: "Sermon notes", render: notesList }, { id: "inspire", label: "Inspiration", render: () => mediaGrid(["inspiration"], "Short inspirational videos are coming", "/shorts") }];
  return tabbed("watch", sub, tabs.map((x) => Object.assign({}, x)), { eyebrow: t("nav.watch"), title: "Watch, listen and grow", lead: "Join our livestream, search every sermon, and find songs, notes and short encouragements." });
}

/* ---------- Pray ---------- */
function prayerRequestForm() {
  return publicForm({
    heading: "Send a prayer request", intro: "Share what you are carrying. Our prayer team reads every request.", table: "prayer_requests", submit: "Send prayer request",
    fields: [f("name", "Your name (optional)", "text"), f("request", "Prayer request", "textarea", { req: 1 }), f("is_public", "Show this on the public prayer wall (after approval, first name only)", "bool")],
    consent: "I agree that the prayer team may read this request.",
    row: (v) => { const nm = v.name || (DB.profile ? DB.profile.full_name : ""); return { name: v.is_public ? nm.split(/\s+/)[0] : nm, request: v.request, is_public: !!v.is_public, status: "pending", answered_note: "", profile_id: DB.user ? DB.user.id : null }; },
    wa: (v) => "Prayer request — " + (v.name || "Anonymous") + "\n\n" + v.request,
    successTitle: "We are praying with you", success: "Your request has been received. Our prayer team will pray over it."
  });
}
function testimonyForm() {
  return publicForm({
    heading: "Share your testimony", table: "testimonies", submit: "Submit testimony",
    fields: [f("name", "Name (optional)", "text"), f("place", "Place (optional)", "text"), f("text", "What has God done?", "textarea", { req: 1, rows: 5 })],
    consent: "I agree that the church may share this testimony on the website after review.",
    row: (v) => ({ name: v.name || (DB.profile ? DB.profile.full_name : ""), place: v.place, text: v.text, status: "pending", profile_id: DB.user ? DB.user.id : null }),
    wa: (v) => "Testimony — " + (v.name || "Anonymous") + "\n\n" + v.text,
    successTitle: "Thank you for sharing", success: "Your testimony will be reviewed by our team and, once approved, shared to encourage others."
  });
}
function prayerWall(kind) {
  return lazy(async () => {
    const rows = await safeList("prayer_requests", { filter: { status: kind === "answered" ? "answered" : "approved", is_public: true }, order: ["created_at", false], limit: 60 });
    if (!rows.length) return emptyState(kind === "answered" ? "Answered prayers will appear here" : "No public requests yet", kind === "answered" ? "When God answers, we celebrate together." : "Approved prayer requests are shown here so we can pray together.");
    return h("div", { class: "grid g2" }, rows.map((r) => h("article", { class: "card " + (kind === "answered" ? "pastel-mint" : "") },
      h("span", { class: "eyebrow" }, (r.name || "A church member").split(" ")[0] + " · " + fmtDate(r.created_at)), h("p", null, r.request),
      kind === "answered" && r.answered_note ? h("div", { class: "answered" }, h("b", null, "God answered: "), r.answered_note) : null)));
  });
}
function prayTabs() {
  const prayerOnly = (x) => x.type === "schedule" ? x.s.id === "yp" : (x.e.ministry === "prayer" || /prayer/i.test(x.e.title));
  return [
    { id: "request", label: "Prayer request", render: () => h("div", { class: "split two" }, prayerRequestForm(), h("div", { class: "stack" }, h("div", { class: "card pastel-rose" }, h("h3", null, "You don't have to pray alone"), h("p", null, "Our prayer team reads every request. Requests are never made public unless you ask us to.")), h("div", { class: "card" }, h("h3", null, "Need to talk?"), h("div", { class: "cta-row" }, h("a", { class: "btn soft sm", href: "#pray/pastor" }, "Talk to a pastor"), h("a", { class: "btn soft sm", href: "#pray/counselling" }, "Counselling"))))) },
    { id: "wall", label: "Prayer wall", render: () => h("div", { class: "stack" }, h("p", { class: "muted" }, "Approved public requests. Please pray for these as you read."), prayerWall("approved")) },
    { id: "answered", label: "Answered prayers", render: () => h("div", { class: "stack" }, h("p", { class: "muted" }, "Celebrate what God has done."), prayerWall("answered")) },
    { id: "testimonies", label: "Testimonies", render: () => h("div", { class: "stack" }, testimoniesList(30), testimonyForm()) },
    { id: "pastor", label: "Talk to a pastor", render: () => h("div", { class: "split two" }, requestForm("pastor", { heading: "Talk to a pastor", intro: "A pastor will contact you. Choose how you would like to be reached.", fields: [f("how", "How should we reach you?", "select", { options: ["Phone call", "WhatsApp", "Visit me", "Meet at church"] })], messageLabel: "What would you like to talk about?" }), h("div", { class: "card pastel-lav" }, h("h3", null, "A listening ear"), h("p", null, "Whatever you are facing, you are welcome to reach out. What you share is treated with care and respect."))) },
    { id: "counselling", label: "Spiritual counselling", render: () => h("div", { class: "split two" }, requestForm("counselling", { heading: "Request spiritual counselling", intro: "Counselling from a pastoral and biblical perspective, in confidence.", fields: [f("topic", "What is it about?", "select", { options: ["Family", "Marriage", "Grief and loss", "Faith and doubt", "Anxiety or stress", "Other"] }), f("mode", "Preferred way to meet", "select", { options: ["In person", "Phone call", "Video call"] })], messageLabel: "Anything you would like us to know first? (optional)" }), h("div", { class: "card pastel-mint" }, h("h3", null, "Confidential and caring"), h("p", null, "Your request is seen only by our pastoral team. If you are in immediate danger or crisis, please call your local emergency number right away."))) },
    { id: "resources", label: "Bible study resources", render: () => h("div", { class: "grid g3" }, [
      ["This week's Bible Study", "Join our online Bible study every Wednesday night.", "#gatherings/bible-study", "pastel-lav"],
      ["Sermon notes", "Download notes from recent messages to study at home.", "#watch/notes", "pastel-sky"],
      ["Bible reading plans", "Free daily reading plans from YouVersion.", "https://www.bible.com/reading-plans", "pastel-mint"],
      ["Read the Bible online", "Search and read Scripture in many languages and versions.", "https://www.biblegateway.com", "pastel-butter"],
      ["Discipleship", "How we grow together through the Word, prayer and serving.", "#about/discipleship", "pastel-peach"],
      ["Life Groups", "Study the Bible with friends in a small group.", "#connect/life-groups", "pastel-rose"]
    ].map(([ti, de, href, tone]) => h("a", { class: "card link " + tone, href, target: /^http/.test(href) ? "_blank" : null, rel: /^http/.test(href) ? "noopener noreferrer" : null }, h("h3", null, ti), h("p", null, de), h("span", { class: "go" }, icon(/^http/.test(href) ? "ext" : "arrow", 16))))) },
    { id: "calendar", label: "Prayer calendar", render: () => h("div", { class: "stack" }, h("p", { class: "muted" }, "Weekly prayer and special prayer events. Select a day to see details."), calendarWidget(prayerOnly)) },
    { id: "meeting", label: "Prayer meeting sign-up", render: () => h("div", { class: "split two" }, requestForm("prayer_meeting", { heading: "Register for an online prayer meeting", fields: [f("meeting", "Which meeting?", "select", { options: ["Youth Prayer (Mondays, 9:30 PM)", "Next special prayer night", "Any prayer meeting"] }), f("remind", "Send me a reminder by", "select", { options: ["WhatsApp", "Phone call", "Email"] })], messageLabel: "Notes (optional)", success: "You are registered. We will send you the meeting details and a reminder." }), prayerRoomCard()) },
    { id: "room", label: "Live prayer room", render: () => h("div", { class: "split two" }, prayerRoomCard(true), h("div", { class: "card" }, h("h3", null, "Prayer room guidelines"), h("ul", { class: "blk-list" }, ["Join a few minutes early and test your sound.", "Keep your microphone muted unless you are leading or sharing.", "Keep requests respectful and confidential.", "Use your real name so we can pray with you."].map((x) => h("li", null, x))), h("a", { class: "btn soft sm", href: "#pray/meeting" }, "Register for reminders"))) }
  ];
}
function prayerRoomCard(full) {
  const z = CONFIG.zoom;
  return h("div", { class: "card pastel-sky room-card" }, h("span", { class: "eyebrow" }, "Zoom"), h("h3", null, "Live prayer room"), h("p", null, z.schedule),
    z.url ? h("div", null, h("div", { class: "cta-row" }, h("a", { class: "btn primary lg", href: z.url, target: "_blank", rel: "noopener noreferrer" }, icon("video", 18), "Join the prayer room")),
      z.meetingId ? h("p", { class: "muted" }, "Meeting ID: ", h("b", null, z.meetingId), z.passcode ? [" · Passcode: ", h("b", null, z.passcode)] : null) : null)
      : h("div", { class: "note-card" }, h("p", null, "The prayer room link will be shared here soon. Register for a prayer meeting and we will send you the link."), h("a", { class: "link", href: "#pray/meeting" }, "Register now")));
}
function prayPage(sub) {
  return tabbed("pray", sub, prayTabs(), { eyebrow: t("nav.prayer"), title: "Pray with us", lead: "Ask for prayer, pray for others and celebrate answered prayers." });
}

/* ---------- Events ---------- */
function eventsPage(sub) {
  const upcoming = () => lazy(async () => {
    const evs = (await safeList("events", { filter: { is_public: true }, order: ["starts_at", true] })).filter((e) => new Date(e.starts_at) > new Date(Date.now() - 36e5));
    const wrap = h("div", { class: "stack" });
    const ann = (await loadAnnouncements()).filter((a) => a.audience === "public");
    if (ann.length) wrap.append(h("div", { class: "card pastel-butter" }, h("h3", null, "Announcements"), ann.map((a) => h("div", { class: "list-row" }, h("div", null, h("b", null, a.title), a.body ? h("small", null, a.body) : null)))));
    wrap.append(h("h3", { class: "hub-h" }, "Upcoming events"));
    if (!evs.length) wrap.append(emptyState("No special events scheduled right now", "Check back soon. Our weekly services and online gatherings continue as usual."));
    else wrap.append(h("div", { class: "grid g2" }, evs.map((e) => h("article", { class: "card" }, h("span", { class: "eyebrow" }, fmtDateTime(e.starts_at)), h("h3", null, e.title), e.location ? h("p", { class: "muted" }, e.location) : null, e.description ? h("p", null, e.description) : null,
      h("div", { class: "cta-row" }, h("button", { class: "btn primary sm", type: "button", onclick: () => registerForEvent(e) }, "Register"))))));
    wrap.append(h("h3", { class: "hub-h" }, "Every week"), h("div", { class: "grid g3" }, D.schedule.map((s) => h("div", { class: "card pastel-" + (s.online ? "lav" : "sky") }, h("span", { class: "eyebrow" }, t("day." + s.day)), h("h3", null, t(s.nameKey)), h("p", { class: "muted" }, fmtTime(s) + " · " + (s.online ? t("online") : D.locations[s.loc].place))))));
    return wrap;
  });
  const gallery = () => lazy(async () => {
    const extra = (await safeList("media_items", { filter: { kind: "gallery", is_published: true } })).map((m) => ({ src: m.url, alt: m.title, caption: m.title }));
    const items = D.gallery.concat(extra);
    return h("div", { class: "grid g3" }, items.map((it) => h("button", { class: "card gal", type: "button", "aria-label": "View " + it.caption, onclick: () => modal({ title: it.caption, wide: true, body: h("img", { class: "gal-img", src: it.src, alt: it.alt }) }) }, h("img", { src: it.src, alt: it.alt, loading: "lazy" }), h("span", null, it.caption))));
  });
  const tabs = [{ id: "upcoming", label: "Upcoming", render: upcoming }, { id: "calendar", label: "Calendar", render: () => calendarWidget() }, { id: "gallery", label: "Gallery", render: gallery }];
  return tabbed("events", sub, tabs, { eyebrow: t("nav.events"), title: "Events and gatherings", lead: "See what's coming up, register to attend and browse photos from church life." });
}
function registerForEvent(e) {
  const me = DB.profile;
  const form = buildForm([f("name", "Your name", "text", { req: 1 }), f("phone", "Phone", "tel", { req: 1 })], { name: me ? me.full_name : "", phone: me ? me.phone : "" });
  const err = h("p", { class: "note bad-text", role: "alert" });
  const m = modal({ title: "Register: " + e.title, body: h("form", { novalidate: true, onsubmit: async (ev) => {
    ev.preventDefault(); err.textContent = "";
    if (!form.validate()) { err.textContent = "Please fill in your name and phone."; return; }
    const v = form.values();
    try { await DB.insert("event_registrations", { event_id: e.id, profile_id: DB.user ? DB.user.id : null, name: v.name, phone: v.phone }); m.close(); toast("You are registered for " + e.title, "ok"); }
    catch (ex) { if (ex.message === "no-backend") { m.close(); window.open(waLink("Event registration — " + e.title + "\n" + v.name + " " + v.phone), "_blank", "noopener"); } else err.textContent = "Could not register. Please try again."; }
  } }, h("p", { class: "muted" }, fmtDateTime(e.starts_at) + (e.location ? " · " + e.location : "")), form.el, err, h("div", { class: "row end" }, h("button", { class: "btn primary", type: "submit" }, "Register"))) });
}

/* ---------- Give ---------- */
function printReceipt(d) {
  const row = (a, b) => h("tr", null, h("th", null, a), h("td", null, b));
  const body = h("div", { class: "receipt" }, h("div", { class: "receipt-head" }, h("h2", null, CONFIG.churchName), h("p", null, CONFIG.tagline), h("h3", null, "Donation receipt")),
    h("table", null, row("Receipt no.", d.receipt_no || "—"), row("Date", fmtDate(d.donated_on)), row("Received from", d.donor_name), row("Fund", cap((D.funds.find((x) => x.id === d.fund) || { label: d.fund }).label)), row("Amount", money(d.amount)), row("Payment method", cap(d.method)), d.reference ? row("Reference", d.reference) : null),
    CONFIG.give.receiptNote ? h("p", { class: "muted small" }, CONFIG.give.receiptNote) : null, h("p", null, "Thank you for your generous gift. “God loveth a cheerful giver.” (2 Corinthians 9:7)"));
  modal({ title: "Receipt", wide: true, body: h("div", null, body, h("div", { class: "row end no-print" }, h("button", { class: "btn primary", type: "button", onclick: () => window.print() }, icon("download", 16), "Print or save as PDF"))) });
}
function loadRazorpay() {
  return new Promise((res, rej) => { if (window.Razorpay) return res(); const s = h("script", { src: "https://checkout.razorpay.com/v1/checkout.js" }); s.onload = res; s.onerror = () => rej(new Error("Could not load the payment window. Please check your connection.")); document.head.append(s); });
}
function giveTab() {
  const st = { fund: "tithe", amount: 1000 };
  const me = DB.profile;
  const fundBox = h("div", { class: "fund-grid", role: "radiogroup", "aria-label": "Choose a fund" });
  const amtBox = h("div", { class: "chips", role: "group", "aria-label": "Amount" });
  const custom = h("input", { type: "number", min: "1", step: "1", placeholder: "Other amount (₹)", "aria-label": "Other amount in rupees", oninput: (e) => { st.amount = Number(e.target.value) || 0; paintAmt(); upi(); } });
  const info = h("p", { class: "muted small" });
  const paintFunds = () => { clear(fundBox); D.funds.forEach((fd) => fundBox.append(h("button", { class: "fund" + (st.fund === fd.id ? " on" : ""), type: "button", role: "radio", "aria-checked": st.fund === fd.id ? "true" : "false", onclick: () => { st.fund = fd.id; paintFunds(); upi(); } }, h("b", null, fd.label), h("small", null, fd.note)))); };
  const paintAmt = () => { clear(amtBox); [500, 1000, 2500, 5000, 10000].forEach((a) => amtBox.append(h("button", { class: "chip-btn" + (st.amount === a ? " on" : ""), type: "button", "aria-pressed": st.amount === a ? "true" : "false", onclick: () => { st.amount = a; custom.value = ""; paintAmt(); upi(); } }, money(a)))); };
  const donor = buildForm([f("donor_name", "Your name", "text", { req: 1, ac: "name" }), f("email", "Email (for your receipt)", "email", { ac: "email" }), f("phone", "Phone", "tel", { ac: "tel" })], { donor_name: me ? me.full_name : "", email: me ? me.email : "", phone: me ? me.phone : "" });
  const status = h("p", { class: "note", role: "status" });
  const g = CONFIG.give;
  const payBtn = h("button", { class: "btn primary lg block", type: "button", onclick: pay }, icon("heart", 18), "Give online (card, UPI, net banking)");
  const upiBox = h("div", { class: "upi-box" });
  function upi() {
    clear(upiBox);
    if (!g.upiId) { upiBox.append(h("div", { class: "note-card" }, h("p", null, "The church UPI QR code will appear here once the UPI ID is added."))); return; }
    const fd = D.funds.find((x) => x.id === st.fund);
    const uri = "upi://pay?pa=" + encodeURIComponent(g.upiId) + "&pn=" + encodeURIComponent(g.upiName) + (st.amount > 0 ? "&am=" + st.amount : "") + "&cu=INR&tn=" + encodeURIComponent(fd.label);
    upiBox.append(qrSvg(uri, 190), h("p", { class: "muted small" }, "Scan with any UPI app (GPay, PhonePe, Paytm, BHIM)."), h("p", null, h("b", null, g.upiId)), h("a", { class: "btn soft sm", href: uri }, "Open in UPI app"));
  }
  async function pay() {
    status.textContent = "";
    if (!(st.amount > 0)) { status.textContent = "Please choose an amount."; return; }
    if (!donor.validate()) { status.textContent = "Please enter your name."; return; }
    const v = donor.values(), fd = D.funds.find((x) => x.id === st.fund);
    if (g.razorpayKeyId) {
      try {
        await loadRazorpay();
        const rz = new window.Razorpay({ key: g.razorpayKeyId, amount: Math.round(st.amount * 100), currency: "INR", name: CONFIG.churchName, description: fd.label, prefill: { name: v.donor_name, email: v.email, contact: v.phone }, notes: { fund: st.fund, donor_name: v.donor_name, member_id: DB.user ? DB.user.id : "", email: v.email }, theme: { color: "#6a5bb5" },
          handler: (r) => { status.textContent = ""; thanks("Payment received (ref " + r.razorpay_payment_id + "). Your receipt will be ready shortly" + (DB.user ? " in your member portal." : " by email.")); } });
        rz.open();
      } catch (e) { status.textContent = e.message; }
    } else if (g.razorpayLinks && g.razorpayLinks[st.fund]) window.open(g.razorpayLinks[st.fund], "_blank", "noopener");
    else if (DB.mode === "demo") {
      const d = await DB.insert("donations", { profile_id: DB.user ? DB.user.id : null, donor_name: v.donor_name, email: v.email, phone: v.phone, amount: st.amount, fund: st.fund, method: "razorpay", reference: "demo_" + Date.now(), status: "paid", donated_on: todayIST() });
      thanks("Demo payment recorded. In the live site this step opens Razorpay.", d);
    } else status.textContent = "Online card payments will be available soon. Please use the UPI QR code, or contact the church office.";
  }
  function thanks(msg, d) { form.replaceChildren(formSuccess("Thank you for giving", msg, d ? h("div", { class: "cta-row" }, h("button", { class: "btn soft sm", type: "button", onclick: () => printReceipt(d) }, "View receipt")) : null)); }
  const form = h("div", { class: "card form-card" }, h("h3", null, "Give online"), h("p", { class: "muted" }, "“Every man according as he purposeth in his heart, so let him give.” 2 Corinthians 9:7"),
    h("h4", null, "1. Choose a fund"), fundBox, h("h4", null, "2. Choose an amount"), amtBox, custom, h("h4", null, "3. Your details"), donor.el, payBtn, status, info);
  paintFunds(); paintAmt(); upi();
  return h("div", { class: "split two top" }, form, h("div", { class: "stack" }, h("div", { class: "card pastel-butter center-card" }, h("h3", null, "Give by UPI"), upiBox), h("div", { class: "card" }, h("h3", null, "Your giving"), h("p", null, "Your gifts support worship, outreach and missions. Members can see receipts and project updates after logging in."), g.receiptNote ? h("p", { class: "muted small" }, g.receiptNote) : null, h("div", { class: "cta-row" }, h("a", { class: "btn soft sm", href: "#give/receipts" }, "My receipts"), h("a", { class: "btn soft sm", href: "#give/transparency" }, "Transparency")))));
}
function receiptsTab() {
  if (!DB.user) return loginPrompt("see your donation receipts");
  return lazy(async () => {
    const rows = await safeList("donations", { filter: { profile_id: DB.user.id, status: "paid" }, order: ["donated_on", false] });
    if (!rows.length) return emptyState("No donations yet", "Your receipts will appear here after you give.");
    const total = rows.reduce((n, r) => n + Number(r.amount), 0);
    return h("div", { class: "stack" }, h("div", { class: "card pastel-mint" }, h("span", { class: "eyebrow" }, "Total given"), h("h2", null, money(total))),
      h("div", { class: "card list-card" }, rows.map((d) => h("div", { class: "list-row" }, h("div", null, h("b", null, money(d.amount) + " · " + ((D.funds.find((x) => x.id === d.fund) || {}).label || d.fund)), h("small", null, fmtDate(d.donated_on) + " · " + cap(d.method) + (d.receipt_no ? " · " + d.receipt_no : ""))), h("button", { class: "btn soft sm", type: "button", onclick: () => printReceipt(d) }, "Receipt")))));
  });
}
function transparencyTab() {
  if (!DB.user) return loginPrompt("see financial reports and project updates");
  return lazy(async () => {
    const rows = await safeList("transparency_reports", { order: ["created_at", false] });
    if (!rows.length) return emptyState("Reports coming soon", "Financial summaries and project updates will be shared here for our members.");
    return h("div", { class: "stack" }, rows.map((r) => {
      const pct = r.goal_amount ? Math.min(100, Math.round(Number(r.raised_amount || 0) / Number(r.goal_amount) * 100)) : null;
      return h("article", { class: "card" }, h("span", { class: "eyebrow" }, cap(r.kind) + (r.period ? " · " + r.period : "")), h("h3", null, r.title), h("p", null, r.body),
        pct !== null ? h("div", null, h("div", { class: "progress", role: "progressbar", "aria-valuenow": pct, "aria-valuemin": 0, "aria-valuemax": 100 }, h("span", { style: { width: pct + "%" } })), h("p", { class: "muted small" }, money(r.raised_amount) + " raised of " + money(r.goal_amount) + " (" + pct + "%)")) : null,
        r.file_url ? h("a", { class: "btn soft sm", href: r.file_url, target: "_blank", rel: "noopener noreferrer" }, icon("download", 14), "Download report") : null);
    }));
  });
}
function givePage(sub) {
  return tabbed("give", sub, [{ id: "online", label: "Give", render: giveTab }, { id: "receipts", label: "My receipts", render: receiptsTab }, { id: "transparency", label: "Transparency & projects", render: transparencyTab }],
    { eyebrow: t("nav.give"), title: "Give with purpose", lead: "Tithes, offerings and gifts for missions and outreach. Give only as you are led." });
}

/* ---------- Contact ---------- */
function contactPage() {
  const cards = Object.entries(D.locations).map(([id, l]) => {
    const svc = D.schedule.filter((s) => s.loc === id).map((s) => h("li", null, t(s.nameKey) + " · " + t("day." + s.day) + " " + fmtTime(s)));
    return h("article", { class: "card" }, h("span", { class: "eyebrow" }, l.place), h("h3", null, l.name), h("p", { class: "muted" }, l.city), svc.length ? h("ul", { class: "blk-list" }, svc) : null, ctaBtn({ label: t("contact.dirs").replace(" ↗", ""), href: l.map, kind: "soft", icon: "map" }));
  });
  return h("div", { class: "container section" }, pageHead(t("nav.contact"), "We would love to hear from you", t("contact.p")),
    h("div", { class: "grid g3" }, cards),
    h("div", { class: "split two top section tight" }, requestForm("contact", { heading: "Send us a message", messageLabel: "Message" }),
      h("div", { class: "stack" }, h("div", { class: "card pastel-lav" }, h("h3", null, "Reach us"), h("p", null, CONFIG.phones.map((p) => h("a", { class: "link block-link", href: "tel:" + p }, p.replace("+91", "+91 "))), CONFIG.email ? h("a", { class: "link block-link", href: "mailto:" + CONFIG.email }, CONFIG.email) : null), h("div", { class: "cta-row" }, ctaBtn({ label: "WhatsApp us", href: "https://wa.me/" + CONFIG.whatsapp, kind: "primary", icon: "chat" }))), h("div", { class: "card" }, h("h3", null, "Follow us"), socialLinks()))));
}
