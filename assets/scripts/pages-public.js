/* Zion Miracle Harvest Church | ZIGO Ministries — public pages. */
const leaveHooks = [];
const onLeave = (fn) => leaveHooks.push(fn);
const runLeave = () => { while (leaveHooks.length) { try { leaveHooks.pop()(); } catch (e) { /* ignore */ } } };

function pageHead(eyebrow, title, lead) {
  return h("header", { class: "page-head" }, eyebrow ? h("span", { class: "eyebrow" }, eyebrow) : null, h("h1", { class: "page-title" }, title), lead ? h("p", { class: "lead" }, lead) : null);
}
function tabbed(page, sub, tabs, head) {
  tabs=tabs.filter(tab=>Site.available(page+"/"+tab.id)).map(tab=>{
    const route=page+"/"+tab.id;
    return {...tab,href:"#"+route,label:Site.pageLabel(route,tab.label)};
  });
  if(!tabs.length)return notFound();
  const cur = tabs.find((x) => x.id === sub) || tabs[0];
  const panel = h("div", { class: "tab-panel", role: "tabpanel", id: "panel-" + cur.id });
  const root = h("div", { class: "container section" }, pageHead(head.eyebrow, head.title, head.lead),
    head.navigation ? head.navigation(tabs, cur.id) : tabsBar(tabs, cur.id, (id) => { location.hash = "#" + page + "/" + id; }, head.title), panel);
  if (head.navigation) panel.removeAttribute("role");
  const node = cur.render();
  panel.append(node);
  return root;
}
function socialLinks(cls) {
  const names = { youtube: "YouTube", facebook: "Facebook", instagram: "Instagram", whatsapp: "WhatsApp", telegram: "Telegram", x: "X" };
  const wrap = h("div", { class: "social " + (cls || "") });
  const fields={facebook:"Facebook",youtube:"YouTube",whatsapp:"WhatsApp digits"};
  Object.keys(names).forEach((k) => { const url = CONFIG.social[k]; if (url) wrap.append(h("a", { class: "social-link " + k,...Site.sharedField(fields[k]), href: url, target: "_blank", rel: "noopener noreferrer", "aria-label": names[k] }, h("span", { class: "s-dot" }, names[k].slice(0, 1)), names[k])); });
  if(!CONFIG.social.facebook) wrap.append(h("span",{class:"social-link facebook",...Site.sharedField("Facebook"),"aria-disabled":"true",title:"Official page pending"},h("span",{class:"s-dot"},"F"),"Facebook · Coming soon"));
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
  const labels=ds(["Days","Hours","Minutes","Seconds"],["ದಿನಗಳು","ಗಂಟೆಗಳು","ನಿಮಿಷಗಳು","ಸೆಕೆಂಡುಗಳು"],["दिन","घंटे","मिनट","सेकंड"]);
  const cd = h("div", { class: "countdown", role: "timer", "aria-label":ds("Time until the next gathering","ಮುಂದಿನ ಕೂಟಕ್ಕೆ ಉಳಿದ ಸಮಯ","अगली सभा तक का समय") }, nums.map((n, i) => h("div", { class: "cd" }, n, h("span", null, labels[i]))));
  const liveBox = h("div", { class: "live-now", hidden: true }, h("span", { class: "pulse" }), ds("Happening now — join us","ಈಗ ನಡೆಯುತ್ತಿದೆ — ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ","अभी चल रहा है — जुड़ें"));
  let key = "";
  function tick() {
    if (!D.schedule.length){card.hidden=true;return} if(!name.isConnected)return;
    const now = Date.now(), g = pickNext(now), k = g.s.id + g.start + g.live;
    if (k !== key) {
      key = k;
      if(Site.frame)card.dataset.service=g.s.id;
      name.textContent = t(g.s.nameKey);
      meta.textContent = t("day." + g.s.day) + " · " + fmtTime(g.s) + " · " + (g.s.online ? t("online") : D.locations[g.s.loc].place);
      clear(act);
      act.append(g.s.online ? ctaBtn({ label:ds("Join online","ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸೇರಿ","ऑनलाइन जुड़ें"), href: g.s.join || "#pray/meeting", kind: "soft" }) : ctaBtn({ label: t("next.dirs"), href: D.locations[g.s.loc].map, kind: "soft" }), ctaBtn({ label:t("nav.live"), href: "#watch/live", kind: "ghost", icon: "video" }));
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
  const contact = h("div", {class:"welcome-contact"}, h("h2", null, t("nav.contact")), h("div", {class:"cta-row"}, CONFIG.phones.map(p => h("a", {class:"btn ghost", href:"tel:"+p}, p)), h("a", {class:"btn ghost", href:"https://wa.me/"+CONFIG.whatsapp, target:"_blank", rel:"noopener noreferrer"}, "WhatsApp"), CONFIG.email ? h("a", {class:"btn ghost", href:"mailto:"+CONFIG.email}, CONFIG.email) : null));
  return h("div", { class: "welcome-page" },
    h("section", { class: "welcome welcome-photo" }, h("div", { class: "container" },
      h("span", { class: "eyebrow" }, "ZIGO MINISTRIES · BENGALURU"),
      h("h1", { html: t("welcome.h1") }), h("p", { class: "lead" }, t("welcome.p")),
      h("div", { class: "cta-row welcome-actions" },
        h("a", { class: "btn primary lg", href: "#home" }, t("welcome.new"), icon("arrow", 18)),
        h("a", { class: "btn ghost lg", href: "#about/membership" }, ({en:"Membership",kn:"ಸದಸ್ಯತ್ವ",hi:"सदस्यता"})[lang])))),
    h("section", { class: "container welcome-details" },
      h("div", { class: "grid g2 w-grid" }, h("div", { class: "card" }, h("h2", null, t("welcome.times")), times), h("div", { class: "card" }, h("h2", null, t("contact.locations")), locs, contact))));

}

/* ---------- home ---------- */
const IST_DAY_MS=86400000, IST_OFFSET_MS=19800000;
function dailyVerseDay(now=Date.now()){
  return Math.floor((now+IST_OFFSET_MS)/IST_DAY_MS);
}
function dailyVerseForDate(now=Date.now()){
  const day=dailyVerseDay(now);
  const index=((day%DAILY_VERSES.length)+DAILY_VERSES.length)%DAILY_VERSES.length;
  return DAILY_VERSES[index];
}
function dailyVerseBanner(){
  const title=h("figcaption",{class:"eyebrow daily-verse-label"},t("verse.kicker"));
  const text=h("span",{class:"daily-verse-text"}),ref=h("cite",{class:"daily-verse-reference"});
  const first=h("div",{class:"daily-verse-item","aria-live":"polite"},text,ref);
  const repeatedText=h("span",{class:"daily-verse-text"}),repeatedRef=h("cite",{class:"daily-verse-reference"});
  const repeated=h("div",{class:"daily-verse-item daily-verse-repeat","aria-hidden":"true"},repeatedText,repeatedRef);
  const track=h("div",{class:"daily-verse-track"},first,repeated);
  const viewport=h("div",{class:"daily-verse-window"},track);
  let paused=false,lastDay,rollover,observer,active=true;
  const pauseLabel=ds("Pause verse banner","ವಚನದ ಚಲನೆಯನ್ನು ನಿಲ್ಲಿಸಿ","वचन बैनर रोकें");
  const resumeLabel=ds("Resume verse banner","ವಚನದ ಚಲನೆಯನ್ನು ಮುಂದುವರಿಸಿ","वचन बैनर फिर चलाएँ");
  const toggle=h("button",{class:"daily-verse-toggle",type:"button","aria-label":pauseLabel,"aria-pressed":"false",title:pauseLabel},ds("Pause","ವಿರಾಮ","रोकें"));
  const verse=h("figure",{class:"verse card daily-verse-banner"},title,viewport,toggle);
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  function measure(){
    if(!active||!viewport.isConnected||paused||motion.matches||Site.frame)return;
    const width=Math.round(viewport.getBoundingClientRect().width);
    if(width<1)return;
    track.style.setProperty("--verse-window",width+"px");
    const distance=first.getBoundingClientRect().width;
    if(distance>0)track.style.setProperty("--verse-duration",Math.max(12,distance/48)+"s");
  }
  function refresh(){
    if(!active)return;
    const now=Date.now(),day=dailyVerseDay(now);
    if(day!==lastDay){
      lastDay=day;
      const [value,reference]=dailyVerseForDate(now);
      text.textContent=repeatedText.textContent="“"+value+"”";
      ref.textContent=repeatedRef.textContent=reference+" · KJV";
      verse.dataset.verseDay=String(day);
      requestAnimationFrame(measure);
    }
    clearTimeout(rollover);
    rollover=setTimeout(refresh,Math.max(1000,(day+1)*IST_DAY_MS-IST_OFFSET_MS-now+100));
  }
  toggle.addEventListener("click",()=>{
    paused=!paused;
    verse.classList.toggle("is-paused",paused);
    toggle.setAttribute("aria-pressed",String(paused));
    toggle.setAttribute("aria-label",paused?resumeLabel:pauseLabel);
    toggle.title=paused?resumeLabel:pauseLabel;
    toggle.textContent=paused?ds("Resume","ಮುಂದುವರಿಸಿ","चलाएँ"):ds("Pause","ವಿರಾಮ","रोकें");
    requestAnimationFrame(measure);
  });
  if(Site.frame){verse.classList.add("is-preview");toggle.hidden=true}
  observer=new ResizeObserver(measure);
  observer.observe(viewport);observer.observe(first);
  motion.addEventListener("change",measure);
  document.addEventListener("visibilitychange",refresh);
  window.addEventListener("focus",refresh);
  onLeave(()=>{
    active=false;clearTimeout(rollover);observer.disconnect();
    document.removeEventListener("visibilitychange",refresh);
    window.removeEventListener("focus",refresh);
    motion.removeEventListener("change",measure);
  });
  refresh();
  return verse;
}
function homePage() {
  const yt = CONFIG.yearTheme;
  const verse=dailyVerseBanner();
  const hero = h("section", { class: "hero" }, h("div", { class: "container hero-grid" },
    h("div", null, h("span", { class: "eyebrow" }, "ZIGO MINISTRIES · BENGALURU"), h("h1", { html: t("hero.h1") }), h("p", { class: "lead" }, t("hero.p")),
      h("div", { class: "cta-row" }, h("a", { class: "btn primary lg", href: "#visit" }, t("hero.visit"), icon("arrow", 18)), h("a", { class: "btn ghost lg", href: "#watch/live" }, icon("video", 18), t("nav.live")))),
    h("figure",{class:"gather-photo"}, h("img",{src:"assets/media/backgrounds/home-hero.jpg",alt:"Worship at Zion Miracle Harvest Church",fetchPriority:"high"})),
    verse));


  // Keep the original CMS index reserved for the optional annual theme.
  const banner = yt.title ? h("section",{class:"year-banner"},
    h("div",{class:"container yb-text"},yt.lead?h("span",Site.sharedField("Annual introduction"),yt.lead):null,h("span",{class:"yb-title",...Site.sharedField("Annual theme")},yt.title),yt.year?h("span",Site.sharedField("Year"),yt.year):null)) : h("template");
  
  /* ticker */
  const tickerTrack = h("div", { class: "ticker-track" });
  const ticker = h("div", { class: "ticker", role: "region", "aria-label": t("ticker.aria") }, h("span", { class: "ticker-label" }, t("ticker.label")), h("div", { class: "ticker-view" }, tickerTrack));
  // The homepage calendar and upcoming list use the same public event snapshot.
  const events=calendarEvents();
  ticker.publicEvents=events;
  const notices=loadAnnouncements();
  ticker.refreshFeed=async rows=>{
    const titles=(await notices).filter(x=>x.audience==="public").map(x=>x.title);
    const upcoming=rows.filter(e=>Date.parse(e.starts_at)>Date.now()).slice(0,4);
    tickerTrack.replaceChildren(...[...new Set(titles),...upcoming.map(e=>fmtDateTime(e.starts_at)+" · "+e.title)]
      .map(text=>h("a",{href:"#events"},text)));
    if(Site.frame){
      const noticesByTitle=(await notices).filter(x=>x.audience==="public");
      for(const a of tickerTrack.children){
        const announcement=noticesByTitle.find(x=>x.title===a.textContent);
        const rec=announcement||upcoming.find(e=>fmtDateTime(e.starts_at)+" · "+e.title===a.textContent);
        if(rec){a.dataset.managed=announcement?"announcements":"events";a.dataset.record=rec.id}
      }
    }
  };
  events.then(ticker.refreshFeed);

  /* quick actions */
  const quick = [[t("b2.visit"), t("b2.visit.desc"), "#visit", "pastel-lav", "map"], [t("b2.watch"), t("b2.watch.desc"), "#watch", "pastel-sky", "video"], [t("nav.prayer"), t("b2.pray.desc"), "#pray", "pastel-rose", "heart"], [t("nav.give"), t("giving.off"), "#give", "pastel-butter", "gift"], [t("nav.ministries"), t("b2.min.desc"), "#ministries", "pastel-mint", "users"]];
  const quickGrid = h("div", { class: "grid g3" }, quick.map(([ti, de, href, tone, ic]) => h("a", { class: "card link tile " + tone, href }, h("span", { class: "tile-ico" }, icon(ic, 22)), h("h3", null, ti), h("p", null, de))));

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
  safeList("testimonies", { filter: { status: "approved" }, order: ["created_at", false], limit: 8 }).then((list) => { drawTb(list); /* Testimonies advance only on visitor request. */ });

  const social = h("section", { class: "section tight" }, h("div", { class: "container card social-band pastel-lav" }, h("div", null, h("span", { class: "eyebrow" }, t("b2.stay")), h("h2", null, t("b2.social")), h("p", null, t("b2.social.desc"))), socialLinks("big")));

  return h("div", {class:"home-story"}, hero, ticker,
    h("section", { class: "section" }, h("div", { class: "container" },
      h("div", { class: "split two" }, h("div", null, h("span", { class: "eyebrow" }, t("nav.live")), h("h2", null, t("watch.h2")), h("p", { class: "lead" }, t("watch.p")), h("div", { class: "cta-row" }, h("a", { class: "btn primary", href: "#watch/live" }, "Open the Watch page", icon("arrow", 16)), h("a", { class: "btn ghost", href: CONFIG.social.youtube, target: "_blank", rel: "noopener noreferrer" }, "YouTube channel", icon("ext", 16)))), createPlayer(null, { label: "Watch the latest service", title: "Zion livestream", channel: true })))),
    h("section", { class: "section" }, h("div", { class: "container" }, h("h2", {class:"b2-section-title"}, t("b2.explore")), quickGrid)),
    h("section", { class: "section tight" }, h("div", { class: "container" }, nextGatheringCard())),
    h("section", { class: "section tight" }, h("div", { class: "container" }, h("div", { class: "tb card pastel-peach" }, h("span", { class: "eyebrow" }, t("nav.testimonies")), h("h2", null, t("tb.h2")), tb,
      h("div", { class: "cta-row center" }, h("a", { class: "btn primary", href: "#pray/testimonies" }, t("testi.form"), icon("arrow", 16)), h("a", { class: "btn ghost", href: "#pray/testimonies" }, t("tb.all")))))),
    banner, h("section",{id:"home-wall"}), social);
}

/* ---------- Watch ---------- */
function sermonThumb(s) { const id = youtubeId(s.video_url); return id ? "https://img.youtube.com/vi/" + id + "/hqdefault.jpg" : ""; }
function openVideo(title, url, extra) {
  const id = youtubeId(url), list = youtubeList(url);
  const src = list && !id ? "https://www.youtube-nocookie.com/embed/videoseries?list=" + list + "&autoplay=1" : "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
  const body = h("div", null, (id || list) ? h("div", { class: "player" }, h("iframe", { src, title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin" })) : h("p", null, "This video cannot be shown here."), extra || null, h("div", { class: "cta-row" }, ctaBtn({ label: "Open on YouTube", href: url, kind: "ghost", icon: "ext" })));
  modal({ title, body, wide: true });
}
function sermonNotesAction(path,kind="btn soft"){
  if(/^https:\/\//i.test(path||""))return h("a",{class:kind,href:path,rel:"noopener noreferrer",target:"_blank"},
    ds("Open notes","ಟಿಪ್ಪಣಿಗಳನ್ನು ತೆರೆಯಿರಿ","नोट्स खोलें"));
  if(!/^notes\/[a-f0-9-]{36}\.(pdf|txt|jpg|png|webp)$/.test(path||""))return null;
  const button=h("button",{type:"button",class:kind,onclick:async()=>{
    if(button.disabled)return;
    button.disabled=true;
    try{
      const blob=await DB.downloadNotes(path);
      const url=URL.createObjectURL(blob);
      h("a",{href:url,download:"sermon-notes."+path.split(".").pop()}).click();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
    }catch{
      toast(ds("Could not download these notes.","ಈ ಟಿಪ್ಪಣಿಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲಾಗಲಿಲ್ಲ.","ये नोट्स डाउनलोड नहीं हो सके।"),"bad");
    }finally{button.disabled=false}
  }},ds("Download notes","ಟಿಪ್ಪಣಿಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ","नोट्स डाउनलोड करें"));
  return button
}
function sermonCard(s) {
  const th = sermonThumb(s);
  const meta = [s.preached_on ? fmtDate(s.preached_on) : "", s.speaker, s.category].filter(Boolean).join(" · ");
  return h("article", { class: "card media-card",...(Site.frame?{"data-managed":"sermons","data-record":s.id}:{}) },
    s.video_url ? h("button", { class: "thumb", type: "button", "aria-label": "Play " + s.title, onclick: () => s.youtubeEmbeddable===false?window.open(s.video_url,"_blank","noopener"):dsTheater(s) }, th ? h("img", { src: th, alt: "", loading: "lazy", width: 480, height: 360 }) : null, h("span", { class: "play-ico" }, icon("play", 22))) : null,
    h("div", { class: "media-body" }, h("h3", null, s.title), meta ? h("p", { class: "muted small" }, meta) : null,
      s.video_url ? null : sermonAudio(s.audio_url), sermonNotesAction(s.notes_url,"btn ghost sm")));
}
function sermonLibrary() {
  let rows = [], q = "", cat = "All", sort = "new", shown = 9;
  const root = h("div");
  const search = h("input", { type: "search", id: "sermon-search", placeholder:ds("Search by title, speaker, topic or date…","ಶೀರ್ಷಿಕೆ, ವಕ್ತಾರ, ವಿಷಯ ಅಥವಾ ದಿನಾಂಕದಿಂದ ಹುಡುಕಿ…","शीर्षक, वक्ता, विषय या तारीख से खोजें…"), "aria-label":ds("Search sermons","ಪ್ರಸಂಗಗಳನ್ನು ಹುಡುಕಿ","उपदेश खोजें"), oninput: debounce((e) => { q = e.target.value.trim().toLowerCase(); shown = 9; draw(); }, 150) });
  const speakers=h("select",{"aria-label":ds("Speaker","ವಕ್ತಾರ","वक्ता"),onchange:()=>{shown=9;draw()}},h("option",{value:""},ds("All speakers","ಎಲ್ಲ ವಕ್ತಾರರು","सभी वक्ता")));
  const catBox = h("div", { class: "chips" });
  const sortSel = h("select", { "aria-label":ds("Sort sermons","ಪ್ರಸಂಗಗಳ ಕ್ರಮ","उपदेशों का क्रम"), onchange: (e) => { sort = e.target.value; draw(); } }, h("option", { value: "new" }, ds("Newest first","ಹೊಸವು ಮೊದಲು","नए पहले")), h("option", { value: "old" }, ds("Oldest first","ಹಳೆಯವು ಮೊದಲು","पुराने पहले")), h("option", { value: "title" }, ds("Title A–Z","ಶೀರ್ಷಿಕೆಯ ಕ್ರಮ","शीर्षक के अनुसार")));
  const results = h("div"), more = h("div", { class: "cta-row center" }), count = h("p", { class: "muted small", role: "status" });
  root.append(h("div", { class: "toolbar" }, h("div", { class: "search-box grow" }, icon("search", 16), search), speakers, sortSel), catBox, count, results, more);
  function draw() {
    for(const button of catBox.children){
      const active=button.dataset.topic===cat;
      button.classList.toggle("on",active);
      button.setAttribute("aria-pressed",String(active))
    }
    let list = rows.filter((r) => (!speakers.value || speakers.value===r.speaker) && (cat === "All" || r.category === cat) && (!q || [r.title, r.speaker, r.tags, r.description, r.category, r.preached_on, r.preached_on ? fmtDate(r.preached_on) : ""].some((v) => String(v || "").toLowerCase().includes(q))));
    list.sort((a, b) => sort === "title" ? String(a.title).localeCompare(b.title) : ((String(a.preached_on || "") < String(b.preached_on || "")) ? -1 : 1) * (sort === "new" ? -1 : 1));
    count.textContent=ds(list.length+(list.length===1?" sermon":" sermons"),list.length+" ಪ್ರಸಂಗಗಳು",list.length+" उपदेश");
    clear(results); clear(more);
    if (!list.length) { results.append(emptyState(ds("No sermons found","ಯಾವುದೇ ಪ್ರಸಂಗಗಳು ಸಿಗಲಿಲ್ಲ","कोई उपदेश नहीं मिला"),ds("Try a different word, or clear the search.","ಬೇರೆ ಪದ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಹುಡುಕಾಟವನ್ನು ತೆರವುಗೊಳಿಸಿ.","दूसरा शब्द आज़माएँ या खोज साफ़ करें।"))); return; }
    results.append(h("div", { class: "grid g3" }, list.slice(0, shown).map(sermonCard)));
    if (list.length > shown) more.append(h("button", { class: "btn ghost", type: "button", onclick: () => { shown += 9; draw(); } }, ds("Show more","ಇನ್ನಷ್ಟು ತೋರಿಸಿ","और दिखाएँ")));
  }
  function setRows(r) {
    rows=r;
    const speaker=speakers.value;
    while(speakers.options.length>1)speakers.remove(1);
    catBox.replaceChildren();
    for(const name of new Set(r.map(x=>x.speaker).filter(Boolean)))speakers.append(h("option",{value:name},name));
    speakers.value=[...speakers.options].some(o=>o.value===speaker)?speaker:"";
    const topics=new Set(["All",...r.map(x=>x.category).filter(Boolean)]);
    if(!topics.has(cat))cat="All";
    for(const topic of topics){
      catBox.append(h("button",{class:"chip-btn",type:"button","data-topic":topic,
        onclick:()=>{cat=topic;shown=9;draw()}},topic==="All"?ds("All","ಎಲ್ಲ","सभी"):topic))
    }
    draw()
  }
  const cms=safeList("sermons",{filter:{is_published:true},order:["preached_on",false]}).catch(()=>[]);
  if(Site.frame)cms.then(setRows);
  else {
    const status=h("p",{class:"muted small",role:"status"},ds("Loading sermons from YouTube…","YouTube ನಿಂದ ಪ್ರಸಂಗಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…","YouTube से उपदेश लोड हो रहे हैं…"));
    root.prepend(status);
    let last="", result=null, curated=[];
    function refresh(){
      if(!result)return;
      status.textContent=ytStatus(result,"sermons");
      const byId=new Map(curated.map(s=>[youtubeId(s.video_url),s]));
      const next=YouTubeFeed.list(result.feed,"sermons").map(v=>({
        ...byId.get(v.id),id:byId.get(v.id)?.id||v.id,title:v.title,
        preached_on:YouTubeFeed.day(v.publishedAt),video_url:"https://www.youtube.com/watch?v="+v.id,
        youtubeEmbeddable:v.embeddable
      }));
      const signature=JSON.stringify(next);
      if(signature!==last){last=signature;setRows(next)}
    }
    cms.then(r=>{curated=r;refresh()});
    YouTubeFeed.subscribe(value=>{result=value;refresh()});
    root.append(h("div",{class:"cta-row"},ytChannelLink()));
  }
  return root;
}
function mediaGrid(kinds, emptyText, channelPath) {
  return lazy(async () => {
    const rows = await safeList("media_items", { filter: { kind: kinds, is_published: true }, order: ["created_at", false] });
    if (!rows.length) return emptyState(emptyText, "In the meantime, you can find everything on our YouTube channel.", ctaBtn({ label: "Open YouTube", href: CONFIG.social.youtube + (channelPath || ""), kind: "ghost", icon: "ext" }));
    return h("div", { class: "grid g3" }, rows.map((m) => {
      const id = youtubeId(m.url), th = id ? "https://img.youtube.com/vi/" + id + "/hqdefault.jpg" : "";
      return h("article", { class: "card media-card",...(Site.frame?{"data-managed":"media","data-record":m.id}:{}) }, h("button", { class: "thumb", type: "button", "aria-label": "Open " + m.title, onclick: () => (id || youtubeList(m.url)) ? openVideo(m.title, m.url, m.description ? h("p", { class: "muted" }, m.description) : null) : window.open(m.url, "_blank", "noopener") }, th ? h("img", { src: th, alt: "", loading: "lazy", width: 480, height: 360 }) : null, h("span", { class: "play-ico" }, icon("play", 22))), h("div", { class: "media-body" }, h("h3", null, m.title), m.description ? h("p", { class: "muted small" }, m.description) : null));
    }));
  });
}
function notesList() {
  return lazy(async () => {
    const rows = (await safeList("sermons", { filter: { is_published: true }, order: ["preached_on", false] })).filter((s) => s.notes_url || s.notes_text);
    if (!rows.length) return emptyState("Sermon notes are coming", "Downloadable notes will appear here after each message.");
    return h("div",{class:"stack"},rows.map(s=>{
      const body=h("article",{class:"card stack",...(Site.frame?{"data-managed":"sermons","data-record":s.id}:{})},h("h3",null,s.title),
        h("small",null,[s.speaker,s.preached_on?fmtDate(s.preached_on):""].filter(Boolean).join(" · ")),
        s.notes_text?h("p",{style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}},s.notes_text):null);
      const notes=sermonNotesAction(s.notes_url);
      if(notes)body.append(notes);
      return body;
    }));
  });
}
function liveTab() {
  const yt = h("div", { class: "card" }, h("span", { class: "eyebrow" }, "YouTube Live"), h("h3", null, "Watch on YouTube"), Site.frame?createPlayer(null, { label: "Play live service", title: "Zion YouTube live", channel: true }):ytLivePanel(),
    h("div", { class: "cta-row" }, ctaBtn({ label: "YouTube", href: CONFIG.social.youtube, sharedField:"YouTube", kind: "ghost", icon: "ext" })));
  const fbUrl = CONFIG.live.facebookUrl;
  const fb = h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Facebook Live"), h("h3", null, "Watch on Facebook"),
    fbUrl ? h("div", { class: "player" }, h("iframe", { src: "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(fbUrl) + "&show_text=false&width=560", title: "Zion Facebook live", loading: "lazy", allow: "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen", allowFullscreen: true }))
      : h("div", { class: "note-card" }, h("p", null, CONFIG.social.facebook ? "Join us live on our Facebook page." : "Our Facebook Live will appear here once the church adds its Facebook page.")),
    CONFIG.social.facebook ? h("div", { class: "cta-row" }, ctaBtn({ label: "Open Facebook", href: CONFIG.social.facebook, sharedField:"Facebook", kind: "ghost", icon: "ext" })) : null);
  const sched = h("div", { class: "card" }, h("h3", null, "When we go live"), serviceRows(onsite()), h("p", { class: "muted small" }, "Services are streamed live when possible. Recordings are added to the Sermons tab."));
  return h("div", { class: "stack" }, h("div", { class: "grid g2" }, yt, fb), sched,
    Site.frame?null:h("section",{class:"stack"},h("h2",null,ds("Latest uploads","ಇತ್ತೀಚಿನ ವೀಡಿಯೊಗಳು","नवीनतम वीडियो")),ytVideoGrid("uploads",{limit:6})),
    Site.frame?null:h("section",{class:"stack"},h("h2",null,ds("Video gallery","ವೀಡಿಯೊ ಗ್ಯಾಲರಿ","वीडियो गैलरी")),h("p",{class:"muted small"},ds("More channel videos from the last two years.","ಕಳೆದ ಎರಡು ವರ್ಷಗಳ ಇನ್ನಷ್ಟು ವೀಡಿಯೊಗಳು.","पिछले दो वर्षों के और वीडियो।")),ytVideoGrid("uploads",{skip:6})));
}
function watchPage(sub) {
  const tabs = [{ id: "live", label: "Live", render: liveTab }, { id: "sermons", label: "Sermons", render: sermonLibrary }, { id: "songs", label: "Songs & playlists", render: () => Site.frame?mediaGrid(["song", "playlist"], "Songs and playlists are coming", "/playlists"):ytVideoGrid("worship") },
    { id: "notes", label: "Sermon notes", render: notesList }, { id: "inspire", label: "Inspiration", render: () => Site.frame?mediaGrid(["inspiration"], "Short inspirational videos are coming", "/shorts"):ytInspiration() }];
  return tabbed("watch", sub, tabs.map((x) => Object.assign({}, x)), { eyebrow: t("nav.watch"), title: "Watch, listen and grow", lead: "Join our livestream, search every sermon, and find songs, notes and short encouragements." });
}

/* ---------- Pray ---------- */
function prayerRequestForm() {
  return publicForm({
    confidential:true, heading: null, intro: ds("Private by default. Sharing on the wall is optional and requires approval.","ನಿಮ್ಮ ವಿನಂತಿ ಖಾಸಗಿಯಾಗಿದೆ. ಅನುಮೋದನೆಯ ನಂತರ ಮಾತ್ರ ಹಂಚಲಾಗುತ್ತದೆ.","आपका अनुरोध निजी है। साझा करने के लिए स्वीकृति ज़रूरी है।"), table: "prayer_requests", submit: sendPrayerLabel(),
    fields: [f("name", ds("Your name (optional)","ಹೆಸರು (ಐಚ್ಛಿಕ)","नाम (वैकल्पिक)"), "text"), f("topic",ds("Prayer category","ಪ್ರಾರ್ಥನೆಯ ವಿಭಾಗ","प्रार्थना श्रेणी"),"select",{options:["General","Family","Health","Work","Studies","Guidance","Thanksgiving"],def:"General"}), f("request", ds("Prayer request","ಪ್ರಾರ್ಥನಾ ವಿನಂತಿ","प्रार्थना अनुरोध"), "textarea", { req: 1, rows:5 }), f("is_public", ds("Optional — share on the wall after review, with my first name only","ಐಚ್ಛಿಕ — ಪರಿಶೀಲನೆಯ ನಂತರ ನನ್ನ ಮೊದಲ ಹೆಸರಿನೊಂದಿಗೆ ಹಂಚಿ","वैकल्पिक — समीक्षा के बाद केवल मेरे पहले नाम के साथ साझा करें"), "bool")],
    consent: ds("Required — I agree that the prayer team may read my request.","ಅಗತ್ಯ — ಪ್ರಾರ್ಥನಾ ತಂಡ ನನ್ನ ವಿನಂತಿಯನ್ನು ಓದಲು ಒಪ್ಪುತ್ತೇನೆ.","आवश्यक — मैं प्रार्थना टीम को अपना अनुरोध पढ़ने की अनुमति देता हूँ।"),
    row: (v) => { const nm = v.name || (DB.profile ? DB.profile.full_name : ""); return { name: v.is_public ? nm.split(/\s+/)[0] : nm, request: (v.topic&&v.topic!=="General"?"["+v.topic+"] ":"")+v.request, is_public: !!v.is_public, status: "pending", answered_note: "", profile_id: DB.user ? DB.user.id : null }; },
    wa: (v) => "Prayer request — " + (v.name || "Anonymous") + "\n\n" + v.request,
    successTitle: ds("We are praying with you","ನಾವು ನಿಮ್ಮೊಂದಿಗೆ ಪ್ರಾರ್ಥಿಸುತ್ತೇವೆ","हम आपके साथ प्रार्थना कर रहे हैं"), success: ds("Your request was received. It stays private unless you chose to share it and the prayer team approves it.","ನಿಮ್ಮ ವಿನಂತಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಒಪ್ಪಿಗೆ ಮತ್ತು ತಂಡದ ಅನುಮೋದನೆಯ ನಂತರ ಮಾತ್ರ ಹಂಚಲಾಗುತ್ತದೆ.","आपका अनुरोध मिल गया है। आपकी अनुमति और टीम की स्वीकृति के बाद ही साझा किया जाएगा।")
  });
}
function testimonyForm() {
  return publicForm({
    heading: "Share an answered prayer or testimony", table: "testimonies", submit: "Submit testimony",
    fields: [f("story","What are you sharing?","select",{options:["Testimony","Answered prayer"],def:"Testimony"}), f("name", "Name (optional)", "text"), f("place", "Place (optional)", "text"), f("text", "What has God done?", "textarea", { req: 1, rows: 5 })],
    consent: "I agree that the church may share this testimony on the website after review.",
    row: (v) => ({ name: v.name || (DB.profile ? DB.profile.full_name : ""), publication_consent:true, place: v.place, text: (v.story==="Answered prayer" ? "Answered prayer · " : "") + v.text, status: "pending", profile_id: DB.user ? DB.user.id : null }),
    wa: (v) => "Testimony — " + (v.name || "Anonymous") + "\n\n" + v.text,
    successTitle: "Thank you for sharing", success: "Your testimony will be reviewed by our team and, once approved, shared to encourage others."
  });
}
function prayerWall(kind) {
  return lazy(async () => {
    const rows = await DB.list("prayer_requests", { filter: { status: kind === "answered" ? "answered" : "approved", is_public: true }, order: ["created_at", false], limit: 60 });
    if(kind==="approved")return dsWall(rows.filter(r=>r.id&&r.request&&r.is_public===true&&r.status==="approved"));
    if (!rows.length) return emptyState(kind === "answered" ? "Answered prayers will appear here" : "No public requests yet", kind === "answered" ? "When God answers, we celebrate together." : "Approved prayer requests are shown here so we can pray together.");
    return h("div", { class: "grid g2" }, rows.map((r) => h("article", { class: "card " + (kind === "answered" ? "pastel-mint" : "") },
      h("span", { class: "eyebrow" }, (r.name || "A church member").split(" ")[0] + " · " + fmtDate(r.created_at)), h("p", null, r.request),
      kind === "answered" && r.answered_note ? h("div", { class: "answered" }, h("b", null, "God answered: "), r.answered_note) : null)));
  });
}
function prayTabs() {
  const prayerOnly = (x) => x.type === "schedule" ? x.s.id === "yp" : (x.e.ministry === "prayer" || /prayer/i.test(x.e.title));
  return [
    { id:"request",label:wallLabel(),render:()=>h("section",{id:"home-wall",class:"section tight"},
      dsFormDrawer(sendPrayerLabel(),prayerRequestForm()),
      prayerWall("approved")) },
    { id: "testimonies", label: ds("Answered prayers and testimonies","ಉತ್ತರಿಸಲ್ಪಟ್ಟ ಪ್ರಾರ್ಥನೆಗಳು ಮತ್ತು ಸಾಕ್ಷ್ಯಗಳು","प्रार्थनाओं के उत्तर और गवाहियाँ"), render: () => h("div", { class: "stack" }, testimonyForm(), prayerWall("answered"), testimoniesList(30)) },
    { id: "pastor", label: ds("Pastoral care and counselling","ಪಾಸ್ಟರ್ ಆರೈಕೆ ಮತ್ತು ಸಮಾಲೋಚನೆ","पास्टरीय देखभाल और परामर्श"), render: () => h("div", { class: "split two" }, requestForm("pastor", { heading: "Talk to a pastor or request counselling", intro: "A pastor will contact you. Choose how you would like to be reached.", fields: [f("care","How can we help?","select",{options:["Talk to a pastor","Spiritual counselling"],req:1}), f("how", "How should we reach you?", "select", { options: ["Phone call", "WhatsApp", "Visit me", "Meet at church"] })], messageLabel: "What would you like to talk about?" }), h("div", { class: "card pastel-lav" }, h("h3", null, "A listening ear"), h("p", null, "Whatever you are facing, you are welcome to reach out. What you share is treated with care and respect."))) },
    { id: "resources", label: ds("Bible study resources","ಬೈಬಲ್ ಅಧ್ಯಯನ ಸಂಪನ್ಮೂಲಗಳು","बाइबल अध्ययन सामग्री"), render: () => h("div", { class: "grid g3" }, [
      
      ["Sermon notes", "Download notes from recent messages to study at home.", "#watch/notes", "pastel-sky"],
      ["Bible reading plans", "Free daily reading plans from YouVersion.", "https://www.bible.com/reading-plans", "pastel-mint"],
      ["Read the Bible online", "Search and read Scripture in many languages and versions.", "https://www.biblegateway.com", "pastel-butter"],
      ["Discipleship", "How we grow together through the Word, prayer and serving.", "#about/discipleship", "pastel-peach"],
  
    ].map(([ti, de, href, tone]) => h("a", { class: "card link " + tone, href, target: /^http/.test(href) ? "_blank" : null, rel: /^http/.test(href) ? "noopener noreferrer" : null }, h("h3", null, ti), h("p", null, de), h("span", { class: "go" }, icon(/^http/.test(href) ? "ext" : "arrow", 16))))) },
    { id: "calendar", label: ds("Prayer calendar","ಪ್ರಾರ್ಥನಾ ಕ್ಯಾಲೆಂಡರ್","प्रार्थना कैलेंडर"), render: () => h("div", { class: "stack" }, h("p", { class: "muted" }, "Weekly prayer and special prayer events. Select a day to see details."), calendarWidget(prayerOnly)) },
    { id: "meeting", label: ds("Live prayer room & registration","ನೇರ ಪ್ರಾರ್ಥನಾ ಕೊಠಡಿ ಮತ್ತು ನೋಂದಣಿ","लाइव प्रार्थना कक्ष और पंजीकरण"), render: () => h("div", { class: "split two" }, requestForm("prayer_meeting", { heading: "Register for an online prayer meeting", fields: [f("meeting", "Which meeting?", "select", { options: [...D.schedule.filter(s=>s.online).map(s=>t(s.nameKey)+" ("+t("day."+s.day)+", "+fmtTime(s)+")"), "Any prayer meeting"] }), f("remind", "Send me a reminder by", "select", { options: ["WhatsApp", "Phone call", "Email"] })], messageLabel: "Notes (optional)", success: "You are registered. We will send you the meeting details and a reminder." }), h("aside",{class:"stack"},Site.available("pray/room")?prayerRoomCard():null, h("div", { class: "card" }, h("h3", null, "Prayer room guidelines"), h("ul", { class: "blk-list" }, ["Join a few minutes early and test your sound.", "Keep your microphone muted unless you are leading or sharing.", "Keep requests respectful and confidential.", "Use your real name so we can pray with you."].map((x) => h("li", null, x)))))) }
  ];
}
function prayerRoomCard() {
  const z = CONFIG.zoom;
  return h("div", { class: "card pastel-sky room-card" }, h("span", { class: "eyebrow" }, "Zoom"), h("h3", null, "Live prayer room"), h("p", null, z.schedule),
    z.url ? h("div", null, h("div", { class: "cta-row" }, h("a", { class: "btn primary lg", href: z.url, target: "_blank", rel: "noopener noreferrer" }, icon("video", 18), "Join the prayer room")),
      z.meetingId ? h("p", { class: "muted" }, "Meeting ID: ", h("b", null, z.meetingId), z.passcode ? [" · Passcode: ", h("b", null, z.passcode)] : null) : null)
      : h("div", { class: "note-card" }, h("p", null, "The prayer room link will be shared here soon. Register for a prayer meeting and we will send you the link.")));
}
function wallLabel(){return ds("Prayer wall & requests","ಪ್ರಾರ್ಥನಾ ಗೋಡೆ ಮತ್ತು ವಿನಂತಿಗಳು","प्रार्थना दीवार और अनुरोध")}
function sendPrayerLabel(){return ds("Send prayer request","ಪ್ರಾರ್ಥನಾ ವಿನಂತಿ ಕಳುಹಿಸಿ","प्रार्थना अनुरोध भेजें")}
const studyIds=["calendar","meeting","room","resources"];
function studyLinks(){
  const meeting=prayTabs().find(x=>x.id==="meeting");
  const links=[];
  if(Site.available("pray/meeting"))links.push(h("a",{class:"btn ghost",href:"#pray/meeting"},meeting.label));
  if(Site.available("ministries/bible"))links.push(h("a",{class:"btn ghost",href:"#ministries/bible"},ds("Bible study & resources","ಬೈಬಲ್ ಅಧ್ಯಯನ ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು","बाइबल अध्ययन और सामग्री")));
  return links.length?h("nav",{class:"cta-row study-links","aria-label":serviceTitle()},links):null;
}
function prayerNavigation(tabs,active){
  if(studyIds.includes(active))return h("a",{class:"crumb",href:"#gatherings"},"← "+serviceTitle());
  return null;
}
function prayPage(sub) {
  const tabs=prayTabs();
  const current=tabs.find(x=>x.id===sub)||tabs[0];
  return tabbed("pray", sub, tabs,{eyebrow:studyIds.includes(current.id)?serviceTitle():t("nav.prayer"),title:current.label,navigation:prayerNavigation,lead:""});
}

/* ---------- Events ---------- */
function eventsPage(sub) {
  const events = safeList("events",{filter:{is_public:true,cancelled_at:null},order:["starts_at",true]});
  const registration = e => "#events/register/"+e.id;
  if(sub==="register"){
    const id=parseHash().rest[0];
    return h("section",{class:"container section"},h("a",{href:"#events"},"← Events and Programs"),lazy(async()=>{
      const e=(await events).find(x=>x.id===id && Date.parse(x.starts_at)>Date.now()-3600000);
      return e ? registerForEvent(e) : emptyState("Registration unavailable","Choose another upcoming event.");
    }));
  }
  const upcoming = () => lazy(async () => {
    const evs = (await events).filter((e) => new Date(e.starts_at) > new Date(Date.now() - 36e5));
    const wrap = h("div", { class: "stack" });
    const ann = (await loadAnnouncements()).filter((a) => a.audience === "public");
    if (ann.length) wrap.append(h("div", { class: "card pastel-butter" }, h("h3", null, "Announcements"), ann.map((a) => h("div", { class: "list-row",...(Site.frame?{"data-managed":"announcements","data-record":a.id}:{}) }, h("div", null, h("b", null, a.title), a.body ? h("small", null, a.body) : null)))));
    wrap.append(h("h3", { class: "hub-h" }, "Upcoming events"));
    if (!evs.length) wrap.append(emptyState("No special events scheduled right now", "Check back soon. Our weekly services and online gatherings continue as usual."));
    else wrap.append(h("div", { class: "grid g2" }, evs.map((e) => h("article", { class: "card",...(Site.frame?{"data-managed":"events","data-record":e.id}:{}) }, h("span", { class: "eyebrow" }, fmtDateTime(e.starts_at)), h("h3", null, h("button",{type:"button",class:"event-title",onclick:ev=>calendar.preview(e,ev.currentTarget)},e.title)), e.location ? h("p", { class: "muted" }, e.location) : null, e.description ? h("p", null, e.description) : null,
      h("div", { class: "cta-row" }, h("a", { class: "btn primary sm", href:registration(e) }, "Register"))))));
    return wrap;
  });
  const calendar=calendarWidget(x=>x.type!=="schedule",events,undefined,{openGallery:true});
  return h("div",{class:"container section stack"},pageHead(t("nav.events"),"Events and Programs",ds("Select a date to explore events and photos.","ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಚಿತ್ರಗಳಿಗೆ ದಿನಾಂಕ ಆರಿಸಿ.","कार्यक्रम और तस्वीरें देखने के लिए तारीख चुनें।")),
    h("section",{id:"events-calendar"},h("h2",null,ds("Calendar & gallery","ಕ್ಯಾಲೆಂಡರ್ ಮತ್ತು ಚಿತ್ರಗಳು","कैलेंडर और तस्वीरें")),calendar),upcoming());
}
function registerForEvent(e) {
  const me = DB.profile;
  const form=buildForm([
    f("name",ds("Your name","ನಿಮ್ಮ ಹೆಸರು","आपका नाम"),"text",{req:1}),
    f("phone",ds("Phone","ದೂರವಾಣಿ","फ़ोन"),"tel",{req:1})
  ],{name:me?.full_name||"",phone:me?.phone||""},{publicForm:true});
  const err = h("p", { class: "note bad-text", role: "alert" });
  const submit=h("button",{class:"btn primary",type:"submit"},ds("Register","ನೋಂದಾಯಿಸಿ","पंजीकरण करें"));
  const root=h("div",{class:"card stack"},h("h1",null,ds("Register for "+e.title,e.title+" ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ನೋಂದಾಯಿಸಿ",e.title+" के लिए पंजीकरण करें")),h("form", { novalidate: true, onsubmit: async (ev) => {
    ev.preventDefault(); err.textContent = "";
    if(!form.validate()){
      err.textContent=ds("Please fill in your name and phone.","ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ದೂರವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.","अपना नाम और फ़ोन नंबर दर्ज करें।");
      form.el.querySelector("[aria-invalid=true]")?.focus();
      return;
    }
    if(submit.disabled)return;
    submit.disabled=true;
    const v = form.values();
    try {
      await DB.insert("event_registrations", { event_id:e.id,profile_id:DB.user?.id||null,name:v.name,phone:v.phone });
      root.replaceChildren(h("p",{role:"status"},ds("You are registered for "+e.title+".",e.title+" ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ನಿಮ್ಮ ನೋಂದಣಿ ಪೂರ್ಣಗೊಂಡಿದೆ।",e.title+" के लिए आपका पंजीकरण हो गया है।")));
    } catch (_) {err.textContent=ds("Registration unavailable. Check for a previous registration or a full event.","ನೋಂದಣಿ ಲಭ್ಯವಿಲ್ಲ. ನೀವು ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿದ್ದೀರಾ ಅಥವಾ ಸ್ಥಳಗಳು ಭರ್ತಿಯಾಗಿವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.","पंजीकरण उपलब्ध नहीं है। जाँचें कि आपने पहले पंजीकरण किया है या सभी स्थान भर गए हैं।");submit.disabled=false;}
  } }, h("p", { class: "muted" }, fmtDateTime(e.starts_at) + (e.location ? " · " + e.location : "")), form.el, err, h("div", { class: "row end" }, submit)));
  return root;
}

/* ---------- Give ---------- */
function printReceipt(d) {
  if(!d?.receipt_no || d.status!=="paid") return;
  const row = (a, b) => h("tr", null, h("th", null, a), h("td", null, b));
  const body = h("div", { class: "receipt" }, h("div", { class: "receipt-head" }, h("h2", null, CONFIG.churchName), h("p", null, CONFIG.tagline), h("h3", null, "Donation receipt")),
    h("table", null, row("Receipt no.", d.receipt_no || "—"), row("Date", fmtDate(d.donated_on)), row("Received from", d.donor_name), row("Fund", cap((D.funds.find((x) => x.id === d.fund) || { label: d.fund }).label)), row("Amount", money(d.amount)), row("Payment method", cap(d.method)), d.reference ? row("Reference", d.reference) : null),
    CONFIG.give.receiptNote ? h("p", { class: "muted small" }, CONFIG.give.receiptNote) : null, h("p", null, "Thank you for your generous gift. “God loveth a cheerful giver.” (2 Corinthians 9:7)"));
  modal({ title: "Receipt", wide: true, body: h("div", null, body, h("div", { class: "row end no-print" }, h("button", { class: "btn primary", type: "button", onclick: () => window.print() }, icon("download", 16), "Print or save as PDF"))) });
}
function givePage(sub) {
  return h("div",{class:"container section stack"},pageHead(t("nav.give"),t("giving.off"),""));
}

/* ---------- Contact ---------- */
function contactPage() {
  const forms=h("section",{id:"church-forms",tabindex:"-1"});
  const section=contactSections.find(x=>x.slug==="church-forms");
  renderBlocks(forms,section.blocks.filter(b=>b.req),{});
  const cards=Object.entries(D.locations).map(([id,l])=>h("article",{class:"card",...(Site.frame?{"data-location":id}:{})},
    h("h3",null,l.name),h("p",{class:"muted"},l.city),
    ctaBtn({label:t("contact.dirs").replace(" ↗",""),href:l.map,kind:"soft",icon:"map"})));
  const tr=(en,kn,hi)=>L(Q(en,kn,hi));
  const channels=h("aside",{class:"contact-direct"},
    h("h2",null,tr("Call the church","ಚರ್ಚ್‌ಗೆ ಕರೆ ಮಾಡಿ","चर्च को फ़ोन करें")),
    CONFIG.phones.map((p,i)=>h("a",{class:"contact-number",...(Site.frame&&i<2?{"data-shared-field":i===0?"Primary phone":"Second phone"}:{}),href:"tel:"+p},p.replace("+91","+91 "))),
    CONFIG.email?h("a",{class:"contact-mail",...(Site.frame?{"data-shared-field":"Email"}:{}),href:"mailto:"+CONFIG.email},CONFIG.email):null,
    ctaBtn({label:tr("Message on WhatsApp","WhatsApp ಸಂದೇಶ","WhatsApp पर संदेश भेजें"),href:"https://wa.me/"+CONFIG.whatsapp,sharedField:"WhatsApp digits",kind:"primary",icon:"chat"}),
    h("h3",null,tr("Follow us","ನಮ್ಮನ್ನು ಅನುಸರಿಸಿ","हमसे जुड़ें")),socialLinks());
  channels.querySelectorAll('a[href*="wa.me"]').forEach((a,i)=>{if(i)a.remove()});
  const message=requestForm("contact",{heading:tr("Send us a message","ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ","हमें संदेश भेजें"),messageLabel:tr("Message","ಸಂದೇಶ","संदेश")});
  const controls=h("div",{class:"cta-row contact-switch"});
  const desk=h("div",{class:"contact-compose"},controls,message,forms);
  const options=[tr("Message","ಸಂದೇಶ","संदेश"),tr("Church forms","ಸಭೆಯ ಅರ್ಜಿಗಳು","चर्च फ़ॉर्म")];
  function choose(index){
    message.hidden=index!==0;forms.hidden=index!==1;
    [...controls.children].forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
  }
  options.forEach((label,i)=>controls.append(h("button",{type:"button",class:"btn ghost",...(Site.frame?{"data-editor-switch":""}:{}),onclick:()=>choose(i)},label)));
  choose(currentRoute.sub==="forms"?1:0);
  return h("div",{class:"container section contact-page"},
    pageHead(t("nav.contact"),tr("We would love to hear from you","ನಿಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಲು ಬಯಸುತ್ತೇವೆ","हमें आपसे बात करके खुशी होगी"),t("contact.p")),
    h("div",{class:"contact-desk"},channels,desk),
    h("section",{id:"church-locations",tabindex:"-1"},h("h2",null,tr("Church locations","ಸಭೆಯ ಸ್ಥಳಗಳು","चर्च के स्थान")),h("div",{class:"grid g3"},cards)));
}

