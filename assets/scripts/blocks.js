/* Zion Miracle Harvest Church | ZIGO Ministries — content blocks, section pages, shared widgets. */
const paragraphs = (v) => String(L(v)).split(/\n\s*\n/).filter(Boolean);
const itemTitle = (item) => item.tk ? t(item.tk + ".n") : L(item.title);
const itemDesc = (item) => item.tk ? t(item.tk + ".d") : L(item.desc);

function lazy(fn, loading) {
  const box = h("div", { class: "lazy" }, h("p", { class: "muted" }, loading || "Loading…"));
  fn().then((n) => box.replaceChildren(n)).catch((e) => { console.error(e); box.replaceChildren(h("p", { class: "muted" }, "Could not load this section right now.")); });
  return box;
}
function pendingNote(text) {
  return h("div", { class: "note-card" }, h("p", null, text ? L(text) : t("pending.default")), h("a", { class: "link", href: "#contact" }, t("ask.contact")));
}

/* ---------- widgets ---------- */
function serviceRows(list) {
  const wrap = h("div", { class: "card list-card" });
  list.forEach((s) => {
    const loc = D.locations[s.loc];
    wrap.append(h("div", { class: "list-row" }, h("div", null, h("b", null, t(s.nameKey)), h("small", null, loc.name + " · " + loc.place)), h("strong", { class: "accent" }, fmtTime(s) + " · " + t("day." + s.day))));
  });
  return wrap;
}
function locationLinks() {
  const wrap = h("div", { class: "card list-card" });
  Object.values(D.locations).forEach((loc) => wrap.append(h("a", { class: "list-row link-row", href: loc.map, target: "_blank", rel: "noopener noreferrer" }, h("div", null, h("b", null, loc.name), h("small", null, loc.city)), h("span", { class: "accent" }, t("contact.dirs")))));
  return wrap;
}
function createPlayer(videoId, opts) {
  opts = opts || {};
  const id = opts.channel && CONFIG.live.youtubeChannelId ? null : videoId || CONFIG.live.youtubeVideoId || (D.sermons[0] && youtubeId(D.sermons[0].video_url));
  const box = h("div", { class: id ? "player" : "player channel-art" });
  const btn = h("button", { class: "player-btn", type: "button", "aria-label": "Play video" }, id ? h("img", { src: "https://img.youtube.com/vi/" + id + "/hqdefault.jpg", alt: "", loading: "lazy", width: 480, height: 360 }) : null, h("span", { class: "play-ico" }, icon("play", 26)), h("span", { class: "player-label" }, opts.label || "Play video"));
  btn.addEventListener("click", () => {
    const src = opts.channel && CONFIG.live.youtubeChannelId
      ? "https://www.youtube-nocookie.com/embed/live_stream?channel=" + encodeURIComponent(CONFIG.live.youtubeChannelId) + "&autoplay=1&rel=0"
      : "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
    box.replaceChildren(h("iframe", { src, title: opts.title || "Zion Miracle Harvest Church video", allow: "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen", allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin" }));
  });
  box.append(btn);
  return box;
}

function cellsList() {
  return lazy(async () => {
    const rows = await safeList("cell_groups", { filter: { is_public: true, active: true }, order: ["name", true] });
    if (!rows.length) return pendingNote("Cell group locations and leaders will be listed here soon. To find a group near you, please contact us.");
    const grid = h("div", { class: "grid g2" });
    for (const c of rows) {
      const leaders = DB.mode === "supabase" ? await DB.cells.publicLeaders(c.id) : [];
      grid.append(h("div", { class: "card pastel-mint" },
      h("span", { class: "eyebrow" }, c.area), h("h3", null, c.name),
      c.landmark ? h("p", { class: "muted" }, c.landmark) : null,
      h("p", null, h("b", null, "Leader: "), (leaders || []).map(x => x.leader_name).join(", ") || "Not assigned"),
      h("p", { class: "muted" }, [c.meeting_day, c.meeting_time].filter(Boolean).join(" · ") || "Meeting time on request"))); }
    return grid;
  });
}
function reportsList(limit) {
  return lazy(async () => {
    const rows = await safeList("outreach_reports", { filter: { is_public: true }, order: ["report_date", false], limit: limit || 20 });
    if (!rows.length) return pendingNote("Outreach reports will be shared here after each outreach.");
    const list = h("div", { class: "stack" });
    rows.forEach((r) => list.append(h("article", { class: "card" },
      h("span", { class: "eyebrow" }, fmtDate(r.report_date) + (r.location ? " · " + r.location : "")), h("h3", null, r.title), h("p", null, r.summary),
      h("div", { class: "chips" }, r.people_reached != null ? h("span", { class: "chip" }, r.people_reached + " people reached") : null, r.decisions != null ? h("span", { class: "chip" }, r.decisions + " decisions for Christ") : null))));
    return list;
  });
}
function testimoniesList(limit) {
  return lazy(async () => {
    const rows = await safeList("testimonies", { filter: { status: "approved" }, order: ["created_at", false], limit: limit || 50 });
    if (!rows.length) return h("div", { class: "empty card" }, h("p", null, t("testi.empty")));
    const grid = h("div", { class: "grid g2" });
    rows.forEach((x) => grid.append(h("figure", { class: "card quote-card" }, h("blockquote", null, "“" + x.text + "”"), h("figcaption", null, "— " + [x.name || "A church member", x.place].filter(Boolean).join(", ")))));
    return grid;
  });
}
function faqList() {
  const sched = D.schedule.filter((s) => !s.online).map((s) => t("day." + s.day) + " " + fmtTime(s) + " " + t(s.nameKey) + " (" + D.locations[s.loc].place + ")").join("; ");
  const items = [
    ["What time are the services?", sched + ". "+t("online")+": "+D.schedule.filter(s=>s.online).map(s=>t(s.nameKey)+" · "+t("day."+s.day)+" "+fmtTime(s)).join("; ")],
    ["Which languages are the services in?", "English, Malayalam, Kannada, Tamil and Hindi, depending on the service."],
    ["Do I need to register or pay to attend?", "No. Everyone is welcome and there is no cost. You may tell us you are coming from the First-time visitor page if you like."],
    ["Are children welcome?", "Yes. Children and youth are part of every service, and Sunday School teaches the Bible to children."],
    ["Can I join the service online?", "Yes. Watch live or catch up on past services on the Watch page, and join our online prayer and Bible study."],
    ["How can I ask for prayer?", "Send a request on the Prayer page. Requests are only shown publicly if you ask us to."],
    ["Who can I talk to about a personal matter?", "You can ask to talk with a pastor or request spiritual counselling on the Prayer page."],
    ["How do I become a member?", "Read about membership, then send an enquiry from the New Here menu."],
    ["How can I give?", t("giving.off")],
    ["How is my personal information used?", "We use your details only to respond to your request. Prayer requests and testimonies are never made public without your permission."]
  ];
  return h("div", { class: "faq" }, items.map(([q, a]) => h("details", { class: "card" }, h("summary", null, q), h("p", null, a))));
}

/* month calendar: recurring services + database events */
async function calendarEvents(){
  const rows=await safeList("events",{filter:{is_public:true},order:["starts_at",true]});
  return rows.filter(e=>e.is_public===true&&!e.cancelled_at);
}
function showEventDay(events,label,all){
  const gallery=safeList("media_items",{filter:{kind:"gallery",is_published:true}});
  const content=h("div",{class:"stack day-events"});
  const dialog=dsDialog(label,content,"event-day");
  const norm=v=>String(v||"").trim().toLowerCase();
  for(const e of events){
    const photos=h("div",{class:"day-photos"});
    const article=h("article",null,h("h3",null,e.title),h("p",null,[fmtDateTime(e.starts_at),e.location].filter(Boolean).join(" · ")),photos);
    const seen=new Set();
    function add(src){
      if(!src||seen.has(src)||! /^(https:\/\/|\/?assets\/)/i.test(src))return;
      seen.add(src);
      const img=h("img",{alt:e.title,loading:"lazy",referrerPolicy:"no-referrer"});
      img.onerror=()=>img.replaceWith(h("span",null,ds("Image unavailable","ಚಿತ್ರ ಲಭ್ಯವಿಲ್ಲ","चित्र उपलब्ध नहीं है")));
      img.src=src;
      photos.append(img);
    }
    add(e.poster_url);
    if(Date.parse(e.starts_at)>Date.now()-3600000)article.append(h("a",{class:"btn primary",href:"#events/register/"+encodeURIComponent(e.id)},ds("Register for this event","ನೋಂದಾಯಿಸಿ","पंजीकरण करें")));
    content.append(article);
    gallery.then(rows=>{
      if(!dialog.open)return;
      const unique=all.filter(x=>norm(x.title)===norm(e.title)).length===1;
      for(const m of rows){
        if(m.kind!=="gallery"||m.is_published!==true)continue;
        const id=m.event_id||/^event:\s*([\w-]+)/i.exec(m.description||"")?.[1];
        if(id?String(id)===String(e.id):unique&&norm(m.title)===norm(e.title))add(m.url);
      }
      if(unique)for(const image of D.gallery)if(norm(image.caption)===norm(e.title))add(image.src);
    });
  }
}

function calendarWidget(filterFn,publicEvents,onRefresh) {
  const wall = istNow();
  let year = wall.getUTCFullYear(), month = wall.getUTCMonth(), selected = null, events = [];
  const box = h("div", { class: "cal" });
  const detail = h("div", { class: "cal-detail card" });
  let refreshing=false;
  async function load(initial=false){
    if(refreshing)return;
    refreshing=true;
    try{
      const rows=await (initial&&publicEvents?publicEvents:calendarEvents());
      if(!initial&&JSON.stringify(rows)===JSON.stringify(events))return;
      events=rows;
      if(!initial&&onRefresh)onRefresh(rows);
      const focused=box.contains(document.activeElement)?document.activeElement.getAttribute("aria-label"):null;
      draw();
      if(focused)[...box.querySelectorAll("button")].find(b=>b.getAttribute("aria-label")===focused)?.focus({preventScroll:true});
    }finally{refreshing=false}
  }
  function refresh(){if(box.isConnected&&!document.hidden)load()}
  const timer=setInterval(refresh,120000);
  document.addEventListener("visibilitychange",refresh);
  window.addEventListener("focus",refresh);
  onLeave(()=>{clearInterval(timer);document.removeEventListener("visibilitychange",refresh);window.removeEventListener("focus",refresh)});
  function itemsFor(y, m, d) {
    const wd = new Date(Date.UTC(y, m, d)).getUTCDay(), key = y + "-" + pad(m + 1) + "-" + pad(d), out = [];
    D.schedule.forEach((s) => { if (s.day === wd && (!filterFn || filterFn({ type: "schedule", s }))) out.push({ title: t(s.nameKey), time: fmtTime(s), place: s.online ? t("online") : D.locations[s.loc].place, kind: s.online ? "online" : "service" }); });
    events.forEach((e) => { if (e.starts_at && toLocalInput(e.starts_at).slice(0, 10) === key && (!filterFn || filterFn({ type: "event", e }))) out.push({ title: e.title, time: fmtDateTime(e.starts_at).split(", ")[1], place: e.location || "", kind: "event", id: e.id }); });
    return out;
  }
  function draw() {
    clear(box);
    const first = new Date(Date.UTC(year, month, 1)).getUTCDay(), days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    box.append(h("div", { class: "cal-head" },
      h("button", { class: "icon-btn", type: "button", "aria-label": "Previous month", onclick: () => { month--; if (month < 0) { month = 11; year--; } selected = null; draw(); } }, "←"),
      h("h3", null, new Date(Date.UTC(year, month, 1)).toLocaleString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" })),
      h("button", { class: "icon-btn", type: "button", "aria-label": "Next month", onclick: () => { month++; if (month > 11) { month = 0; year++; } selected = null; draw(); } }, "→")));
    const grid = h("div", { class: "cal-grid", role: "grid" });
    DAYS.forEach((d) => grid.append(h("div", { class: "cal-dow", role: "columnheader" }, d.slice(0, 3))));
    for (let i = 0; i < first; i++) grid.append(h("div", { class: "cal-cell blank" }));
    for (let d = 1; d <= days; d++) {
      const its = itemsFor(year, month, d), isToday = year === wall.getUTCFullYear() && month === wall.getUTCMonth() && d === wall.getUTCDate();
      const cell = h("button", { class: "cal-cell" + (isToday ? " today" : "") + (selected === d ? " sel" : ""), type: "button", "aria-label": d + " " + MONTHS[month] + ", " + its.length + " items", onclick: () => {
        selected=d;draw();
        box.querySelector(".cal-cell.sel")?.focus({preventScroll:true});
        const dayEvents=events.filter(e=>its.some(x=>x.kind==="event"&&x.id===e.id));
        if(dayEvents.length)showEventDay(dayEvents,d+" "+MONTHS[month]+" "+year,events);
      } }, h("span", { class: "cal-num" }, d), h("span", { class: "dots" }, its.slice(0, 4).map((x) => h("i", { class: "dot " + x.kind }))));
      grid.append(cell);
    }
    box.append(grid);
    const sel = selected || (year === wall.getUTCFullYear() && month === wall.getUTCMonth() ? wall.getUTCDate() : 1);
    const its = itemsFor(year, month, sel);
    clear(detail);
    detail.append(h("h4", null, sel + " " + MONTHS[month] + " " + year));
    if (!its.length) detail.append(h("p", { class: "muted" }, "Nothing scheduled."));
    its.forEach((x) => detail.append(h("div", { class: "list-row" }, h("div", null, h("b", null, x.title), h("small", null, x.place)), h("span", { class: "accent" }, x.time))));
    box.append(detail);
    box.append(h("div", { class: "legend" }, h("span", null, h("i", { class: "dot service" }), "Service"), h("span", null, h("i", { class: "dot online" }), "Online"), h("span", null, h("i", { class: "dot event" }), "Event")));
  }
  draw(); load(true);
  return box;
}

/* ---------- block renderer ---------- */
function renderBlocks(root, blocks, ctx) {
  ctx = ctx || {};
  blocks.forEach((b) => {
    if (b.p) paragraphs(b.p).forEach((x) => root.append(h("p", null, x)));
    else if (b.h) root.append(h("h3", { class: "blk-h" }, L(b.h)));
    else if (b.hk) root.append(h("h3", { class: "blk-h" }, t(b.hk)));
    else if (b.list) root.append(h("ul", { class: "blk-list" }, b.list.map((x) => h("li", null, L(x)))));
    else if (b.quote) root.append(h("figure", { class: "blk-quote" }, h("blockquote", null, "“" + b.quote[0] + "”"), h("figcaption", null, b.quote[1])));
    else if (b.verses) b.verses.forEach((k) => root.append(h("figure", { class: "blk-quote" }, h("blockquote", null, "“" + FAITH_VERSES[k][0] + "”"), h("figcaption", null, FAITH_VERSES[k][1] + " · KJV"))));
    else if (b.steps) root.append(h("ol", { class: "steps" }, b.steps.map(([title, text], i) => h("li", { class: "card" }, h("span", { class: "step-n" }, i + 1), h("div", null, h("b", null, title), h("p", null, text))))));
    else if (b.services) root.append(serviceRows(onsite()));
    else if (b.locations) root.append(locationLinks());
    else if (b.player) root.append(createPlayer(null, { label: "Watch the latest service", title: "Zion livestream", channel: true }));
    else if (b.cells) root.append(cellsList());
    else if (b.reports) root.append(reportsList(10));
    else if (b.testimonies) root.append(testimoniesList(30));
    else if (b.faq) root.append(faqList());
    else if (b.visitor && Site.available("visit/first-time")) root.append(visitorForm());
    else if (b.req) root.append(requestForm(b.req.kind, Object.assign({}, b.req, ctx.prefix ? { prefix: ctx.prefix } : {})));
    else if (b.gather) {
      const s = D.schedule.find((x) => x.id === b.gather);
      if (!s) return;
      const card = h("div", { class: "card pastel-lav gather-card" }, h("span", { class: "eyebrow" }, t("every." + s.day)), h("h3", null, t(s.nameKey)), h("p", { class: "muted" }, fmtTime(s) + " · " + t("online")));
      card.append(ctaBtn(s.join ? { label: t("g.join"), href: s.join } : { label: t("g.link"), wa: "Hello Zion Miracle Harvest Church, please share the online link for " + I18N.T[s.nameKey][0] + "." }));
      root.append(card);
    } else if (b.zion) {
      const facts = [[Object.keys(D.locations).length, t("contact.locations")], [onsite().length, t("zt.svc")], [4, t("zt.lang")], [D.ministries.length, t("nav.ministries")], [D.schedule.filter((s) => s.online).length, t("zt.onl")]];
      root.append(h("div", { class: "facts" }, facts.map(([n, l]) => h("div", { class: "fact" }, h("b", null, n), h("span", null, l)))));
    } else if (b.pastor) {
      const p = PROFILE.pastor;
      if (!p.name && !p.message && !p.testimony) { root.append(pendingNote(Q("Our pastor's message and personal testimony will be shared here soon.", "ನಮ್ಮ ಪಾಸ್ಟರ್ ಅವರ ಸಂದೇಶ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸಾಕ್ಷಿಯನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಇಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಲಾಗುವುದು.", "எங்கள் போதகரின் செய்தியும் தனிப்பட்ட சாட்சியும் விரைவில் இங்கே பகிரப்படும்.", "ഞങ്ങളുടെ പാസ്റ്ററുടെ സന്ദേശവും വ്യക്തിപരമായ സാക്ഷ്യവും ഉടൻ ഇവിടെ പങ്കുവെക്കും."))); return; }
      root.append(h("div", { class: "card profile" }, p.name ? h("h3", null, L(p.name)) : null, p.role ? h("span", { class: "eyebrow" }, L(p.role)) : null));
      if (p.message) { root.append(h("h3", { class: "blk-h" }, "A message from our pastor")); paragraphs(p.message).forEach((x) => root.append(h("p", null, x))); }
      if (p.testimony) { root.append(h("h3", { class: "blk-h" }, "Pastor's testimony")); paragraphs(p.testimony).forEach((x) => root.append(h("p", null, x))); }
    } else if (b.story) {
      if (!PROFILE.story) root.append(pendingNote(Q("The story of how God has led and grown our church will be shared here soon.", "ದೇವರು ನಮ್ಮ ಚರ್ಚ್ ಅನ್ನು ಹೇಗೆ ನಡೆಸಿ ಬೆಳೆಸಿದ್ದಾರೆ ಎಂಬ ಕಥೆಯನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಇಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಲಾಗುವುದು.", "தேவன் எங்கள் சபையை எவ்வாறு வழிநடத்தி வளர்த்தார் என்ற கதை விரைவில் இங்கே பகிரப்படும்.", "ദൈവം ഞങ്ങളുടെ സഭയെ എങ്ങനെ നയിക്കുകയും വളർത്തുകയും ചെയ്തു എന്ന കഥ ഉടൻ ഇവിടെ പങ്കുവെക്കും.")));
      else paragraphs(PROFILE.story).forEach((x) => root.append(h("p", null, x)));
    } else if (b.team) {
      if (!PROFILE.team.length) root.append(pendingNote(Q("Meet the people who lead and serve at Zion. Our team will be introduced here soon.", "Zion ನಲ್ಲಿ ಮುನ್ನಡೆಸುವ ಮತ್ತು ಸೇವೆ ಮಾಡುವ ಜನರನ್ನು ಭೇಟಿಯಾಗಿ. ನಮ್ಮ ತಂಡವನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಇಲ್ಲಿ ಪರಿಚಯಿಸಲಾಗುವುದು.", "Zion-ல் வழிநடத்தி ஊழியம் செய்பவர்களைச் சந்தியுங்கள். எங்கள் குழு விரைவில் இங்கே அறிமுகப்படுத்தப்படும்.", "Zion-ൽ നയിക്കുകയും ശുശ്രൂഷിക്കുകയും ചെയ്യുന്നവരെ പരിചയപ്പെടുക. ഞങ്ങളുടെ ടീമിനെ ഉടൻ ഇവിടെ പരിചയപ്പെടുത്തും.")));
      else root.append(h("div", { class: "grid g2" }, PROFILE.team.map((m) => h("div", { class: "card profile" }, h("h3", null, L(m.name)), m.role ? h("span", { class: "eyebrow" }, L(m.role)) : null, m.bio ? h("p", null, L(m.bio)) : null))));
    } else if (b.pending) root.append(pendingNote(b.pending === true ? null : b.pending));
    else if (b.cta) root.append(h("div", { class: "cta-row" }, b.cta.map((c) => ctaBtn({ label: c.key ? t(c.key) : L(c.label), href: c.href, wa: c.wa, kind: c.dark ? "ghost" : c.kind || "primary" }))));
  });
}

function visitorForm() {
  return publicForm({
    heading: "First-time visitor", table: "visitors", submit: "Send my details",
    fields: [f("name", "Your name", "text", { req: 1 }), f("phone", "Phone", "tel", { req: 1 }), f("email", "Email (optional)", "email"),
      f("location", "Which church did you visit or plan to visit?", "select", { options: D.churchList.concat(["Not sure yet"]) }),
      f("how_heard", "How did you hear about us?", "select", { options: ["Friend or family", "Social media", "YouTube", "Passing by", "Outreach", "Other"] }),
      f("notes", "Anything we can pray about or help with?", "textarea")],
    consent: "I agree that the church team may contact me.",
    row: (v) => ({ name: v.name, phone: v.phone, email: v.email, first_visit: todayIST(), location: v.location, how_heard: v.how_heard, status: "new", assigned_to: "", notes: v.notes }),
    wa: (v) => "First-time visitor — " + v.name + "\nPhone: " + v.phone + (v.email ? "\nEmail: " + v.email : "") + "\nChurch: " + v.location + "\nHeard via: " + v.how_heard + "\n" + (v.notes || ""),
    successTitle: "Welcome to Zion!", success: "Thank you for visiting. A member of our team will get in touch to welcome you.",
    after: h("div", { class: "cta-row" }, ctaBtn({ label: "What to expect", href: "#visit/what-to-expect", kind: "soft" }))
  });
}

/* ---------- section pages (About, New Here, Ministries, Gatherings, Get involved) ---------- */
const hubKeyOf = (page) => (page === "connect") ? "ministries" : page;
const PAGE_LABEL = { about: "About", visit: "New Here", ministries: "Ministries", gatherings: "Daily Prayer Programs", connect: "Ministries" };

function hubPage(key) {
  const cfg = CONTENT[key];
  const root = h("div", { class: "container section" }, h("span", { class: "eyebrow" }, PAGE_LABEL[key] === "New Here" ? t("nav.visit") : t("nav." + key)), h("h1", { class: "page-title" }, key === "visit" ? "New here? Welcome." : key === "ministries" ? L(cfg.title) : L(cfg.title)), h("p", { class: "lead" }, L(cfg.intro)));
  (key==="gatherings"?[{title:t("daily.more"),page:key,slugs:cfg.items.map(it=>it.slug)}]:HUB[key]).forEach((g) => {
    root.append(h("h2", { class: "hub-h" }, g.title));
    const grid = h("div", { class: "grid g3" });
    g.slugs.forEach((slug, i) => {
      const item = hubItem(g.page, slug); if (!item) return;
      const tones = ["lav", "mint", "peach", "sky", "butter", "rose"];
      const card = h("a", { class: "card link pastel-" + tones[(i + (g.page.length)) % tones.length], href: "#" + g.page + "/" + slug }, h("h3", null, itemTitle(item)), itemDesc(item) ? h("p", null, itemDesc(item)) : null, h("span", { class: "go" }, icon("arrow", 16)));
      grid.append(card);
    });
    root.append(grid);
  });
  return root;
}

function sectionPage(page, sub) {
  const key = hubKeyOf(page), cfg = CONTENT[page];
  const idx = cfg.items.findIndex((i) => i.slug === sub);
  if (idx < 0) return hubPage(key);
  const item = cfg.items[idx];
  const head = h("header", { class: "page-head" + (page === "ministries" ? " mhero" : "") }, h("a", { class: "crumb", href: "#" + key }, "← " + (key === "gatherings" ? serviceTitle() : t("nav." + key))), h("h1", null, itemTitle(item)), itemDesc(item) && page !== "about" ? h("p", { class: "lead" }, itemDesc(item)) : null);
  const body = h("div", { class: "prose" });
  renderBlocks(body, item.blocks, { prefix: page === "ministries" ? "Ministry: " + itemTitle(item) + "\n" : "" });
  if (page === "about" && sub === "membership") body.append(requestForm("membership", {
    heading:"Apply for membership",requireEmail:true, intro:"The church team will review your request and contact you.",
    fields:[f("church","Church location","select",{options:D.churchList,req:1})],
    messageLabel:"Tell us about yourself (optional)", submit:"Submit membership request",
    success:"Your membership request has been sent for review."
  }));
  if(page==="ministries"&&sub==="bible"&&Site.available("pray/resources")){
    const resources=prayTabs().find(x=>x.id==="resources");
    body.append(h("h2",null,resources.label),resources.render());
  }
  if (page === "ministries") {
    body.append(h("h3", { class: "blk-h" }, t("m.involved")), requestForm("ministry", { heading: "Ask about " + itemTitle(item), prefix: "Ministry: " + itemTitle(item) + "\n", messageLabel: "What would you like to know?" }));
  }
  const pager = h("nav", { class: "pager", "aria-label": "More pages" });
  const mk = (it, label, cls) => h("a", { class: cls, href: "#" + page + "/" + it.slug }, h("small", null, label), h("b", null, itemTitle(it)));
  if (idx > 0) pager.append(mk(cfg.items[idx - 1], t("pager.prev"), "pg-prev"));
  if (idx < cfg.items.length - 1) pager.append(mk(cfg.items[idx + 1], t("pager.next"), "pg-next"));
  return h("div", { class: "container section ministry-detail" }, h("div", { class: "content-col" }, head, body, pager.children.length ? pager : null));
}

// Decorate the existing anchors after native fields are bound and before CMS aliases resolve.
const destinationIcons = new Map(Object.entries({
  pastor:"user","church-testimony":"voice",vision:"sunrise",mission:"compass","zion-today":"church",
  "statement-of-faith":"book",team:"users",accountability:"shield",membership:"id","sunday-services":"calendar",
  community:"heart",discipleship:"leaf",evangelism:"globe",giving:"gift",visit:"map","plan-visit":"map",
  "what-to-expect":"question","request-visit":"home",gospel:"book","become-christian":"heart",baptism:"water",
  outreach:"globe","transformed-lives":"sunrise",faq:"chat",ladies:"heart",andrews:"compass",prayer:"chat",
  youth:"star",sunday:"book",churches:"church",bible:"book",volunteer:"heart",sermons:"video",
  ministries:"users",request:"heart",notes:"download","reading-plans":"calendar","bible-study":"book"
}));
function refineNavigation(main){
  const targets=".grid>a.card.link,.san-paths>a,.od-paths>a,.pager>a,.list-card>a.link-row";
  for(const link of main.querySelectorAll(targets)){
    if(link.classList.contains("way-card"))continue;
    const group=link.parentElement;
    const map=link.classList.contains("link-row");
    const slug=(link.hash||link.pathname).split("/").filter(Boolean).pop()?.replace(/^#/,"");
    const external=link.target==="_blank";
    const mark=icon(map?"map":destinationIcons.get(slug)||"book",21);
    const arrow=icon(external?"ext":"arrow",18);
    mark.classList.add("way-mark"); arrow.classList.add("way-arrow");
    link.querySelectorAll(":scope>.go,:scope>.ico,:scope>.tile-ico").forEach(el=>el.remove());
    const copy=h("div",{class:"way-copy"});
    for(const child of [...link.childNodes]){
      if(child.nodeType===3)child.textContent=child.textContent.replace(/\s*↗$/,"");
      copy.append(child);
    }
    if(map){
      const action=copy.querySelector(".accent");
      if(action)action.textContent=action.textContent.replace(/\s*↗$/,"");
    }
    link.append(mark,copy,arrow);
    link.classList.add("way-card");
    group.classList.add("way-grid");
    if(group.classList.contains("grid"))group.classList.remove("grid","g3");
  }
}
