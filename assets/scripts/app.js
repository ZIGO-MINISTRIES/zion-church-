/* Zion Miracle Harvest Church | ZIGO Ministries — app shell: navigation, footer, router, start-up. */
const LANG_NAMES = { en: "English", kn: "ಕನ್ನಡ", hi: "हिन्दी" };
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
};

/* ---------- navigation (grouped, with dropdowns) ---------- */
function buildNav() {
  const nav = [
    { id: "home", label: t("nav.home"), href: "#home", mobileOnly: false },
    { id: "about", label: t("nav.about"), href: "#about", cols:true, items:[
      {href:"#about",label:t("nav.about")},
      ...HUB.about.flatMap(g=>g.slugs.map(slug=>{
        const entry=hubItem(g.page,slug);
        return entry && {href:"#"+g.page+"/"+slug,label:itemTitle(entry)};
      }))
    ] },
    { id: "visit", label: t("nav.visit"), href: "#visit" },
    { id: "watch", label: t("nav.watch"), href: "#watch" },
    { id: "pray", label: t("nav.prayer"), href: "#pray", items: [
      { href: "#pray", label: L(Q("Prayer centre", "ಪ್ರಾರ್ಥನಾ ಕೇಂದ್ರ", "प्रार्थना केंद्र")) },
      { href: "#pray/pastor", label: L(Q("Pastoral care", "ಪಾಸ್ಟರ್ ಆರೈಕೆ", "पास्टरीय देखभाल")) },
      { href: "#gatherings/weekly", label: t("weekly.title") },
      { href: "#pray/room", label: L(Q("Prayer gatherings", "ಪ್ರಾರ್ಥನಾ ಕೂಟಗಳು", "प्रार्थना सभाएँ")) },
      { href: "#pray/resources", label: L(Q("Bible study resources", "ಬೈಬಲ್ ಅಧ್ಯಯನ ಸಂಪನ್ಮೂಲಗಳು", "बाइबल अध्ययन संसाधन")) }
    ] },
    { id: "ministries", label: t("nav.ministries"), href: "#ministries" },
    { id: "gatherings", label: L(Q("Daily Prayer Programs","ದೈನಂದಿನ ಪ್ರಾರ್ಥನಾ ಕಾರ್ಯಕ್ರಮಗಳು","दैनिक प्रार्थना कार्यक्रम")), href: "#gatherings" },
    { id: "events", label: t("nav.events"), href: "#events" },
    { id: "give", label: t("nav.give"), href: "#give" },
    { id: "contact", label: t("nav.contact"), href: "#contact" }
  ];
  nav.forEach((n) => { if (n.items) n.items = n.items.filter(Boolean); });
  return doorNav(Site.nav(nav));
}
const NAV_OF = { home: "home", about: "about", visit: "visit", watch: "watch", pray: "pray", ministries: "ministries", gatherings: "gatherings", connect: "ministries", events: "events", give: "give", contact: "contact" };

function closeMenus() { $$(".has-menu.open").forEach((x) => { x.classList.remove("open"); const b = $(".nav-top", x); if (b) b.setAttribute("aria-expanded", "false"); }); }
function setNavOpen(open) {
  const nav = $("#main-nav"), tg = $("#menu-toggle");
  if (!nav || !tg) return;
  if (open) {
    const bottom = Math.max(0, document.querySelector(".nav-bar").getBoundingClientRect().bottom);
    nav.style.setProperty("--nav-top-edge", `${bottom}px`);
  }
  dsMenu(nav,tg,open); nav.classList.toggle("open", open); tg.setAttribute("aria-expanded", open ? "true" : "false");
  tg.replaceChildren(icon(open ? "close" : "menu", 22));
  tg.setAttribute("aria-label", t(open ? "close" : "menu"));
  document.body.classList.toggle("lock", open);
  if (!open) closeMenus();
}

function renderHeader() {
  const landing = false;
  const wasOpen = !landing && !!$("#main-nav.open"); if(wasOpen)setNavOpen(false);
  const head = $("#site-header");
  const cur = Object.hasOwn(NAV_OF, currentRoute.page) ? NAV_OF[currentRoute.page] : null;
  const ul = h("ul");
  buildNav().forEach((n) => {
    const li = h("li", { class: (n.items ? "has-menu" : "") + (n.mobileOnly ? " only-mobile" : "") });
    if (!n.items) { li.append(h("a", { href: n.href, "aria-current": n.id === cur ? "page" : null }, n.label)); }
    else {
      const btn = h("button", { class: "nav-top" + (n.id === cur ? " cur" : ""), type: "button", "aria-expanded": "false", onclick: (e) => { e.stopPropagation(); const was = li.classList.contains("open"); closeMenus(); li.classList.toggle("open", !was); btn.setAttribute("aria-expanded", String(!was)); } }, n.label);
      const menu = h("ul", { class: "menu" + (n.cols ? " cols" : "") }, n.items.map((it) => h("li", null, h("a", { href: it.href }, it.sub ? h("span", null, it.label, h("small", null, it.sub)) : it.label))));
      li.append(btn, menu);
    }
    ul.append(li);
  });
  const nav = h("nav", { class: "main-nav", id: "main-nav", "aria-label": "Main" }, ul);
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) { closeMenus(); setNavOpen(false); } });
  const sel = h("select", { class: "lang-sw notranslate", translate: "no", "aria-label": t("lang.label"), onchange: (e) => setLang(e.target.value) }, I18N.langs.map((c) => h("option", { value: c }, LANG_NAMES[c])));
  sel.value = lang;
  const actions = h("div", { class: "nav-actions" }, sel);
  head.classList.toggle("landing-header", landing);
  const chatButton=document.querySelector(".chat-fab");
  if(chatButton) actions.append(chatButton);
  if (!landing) actions.append(h("button", { class: "icon-btn menu-toggle", id: "menu-toggle", type: "button", "aria-label": t("menu"), "aria-expanded": "false", "aria-controls": "main-nav", onclick: () => setNavOpen(!nav.classList.contains("open")) }, icon("menu", 22)));
  dsNav(nav,actions); head.replaceChildren(h("div", { class: "container nav-bar" },
    h("a", { class: "brand", href: "#home", "aria-label": "ZIGO Ministries home" }, h("img", { src: "assets/media/brand/zigo-official.jpg", alt: "", width: 42, height: 42, onerror: (e) => { e.target.style.display = "none"; } }), h("span", { class: "name" }, "ZIGO MINISTRIES", h("small", null, "ZMHC · ZFGC · ZEWC · ZBC · ZHWC"))),
    landing ? null : nav, actions));
  if (landing) document.body.classList.remove("lock");
  setNavOpen(wasOpen);
}

function renderFooter() {
  const foot = $("#site-footer");

  const col = (title, links) => h("div", null, h("h4", null, title), h("ul", null, links.map(([l, href, ext]) => h("li", null, h("a", { href, target: ext ? "_blank" : null, rel: ext ? "noopener noreferrer" : null }, l)))));
  const locs = Object.values(D.locations).map((l) => [l.name + " · " + l.place, l.map, true]);
  const contact = CONFIG.phones.map((p) => [p.replace("+91", "+91 "), "tel:" + p]).concat([["WhatsApp us", "https://wa.me/" + CONFIG.whatsapp, true]], CONFIG.email ? [[CONFIG.email, "mailto:" + CONFIG.email]] : []);
  foot.replaceChildren(h("div", { class: "container" },
    h("div", { class: "foot-grid" },
      h("div", { class: "foot-brand" }, h("a", { class: "brand", href: "#home" }, "Zion Miracle Harvest Church"), h("p", null, t("footer.tag")), socialLinks()),
      col(t("footer.explore"), [[t("nav.about"), "#about"], [t("nav.visit"), "#visit"], [t("nav.watch"), "#watch"], [t("nav.prayer"), "#pray"], [t("nav.ministries"), "#ministries"], [t("nav.events"), "#events"], [t("nav.give"), "#give"]]),
      col(t("footer.locations"), locs),
      col(t("footer.connect"), contact.concat([[t("nav.contact"), "#contact"]]))),
    h("div", { class: "foot-bottom" }, h("span", null, "© " + new Date().getFullYear() + " Zion Miracle Harvest Church · ZIGO Ministries"),
      h("span", null, DB.isStaff() && CONFIG.features.admin ? h("a", { href: "#admin" }, "Admin dashboard · ") : null, h("a", { href: "#top", onclick: (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } }, t("footer.top"))))));
}

function setLang(code) {
  if (!I18N.langs.includes(code)) return;
  lang = code; store.set("zion-lang", code);
  document.documentElement.lang = code;
  setNavOpen(false);
  renderFooter();
  render(true);
  window.scrollTo({left: 0, top: 0, behavior: "instant"});
  $(".lang-sw")?.focus({preventScroll:true});
  if (typeof window.refreshChat === "function") {
    try { window.refreshChat(); } catch (e) { console.error("Chat language refresh failed", e); }
  }
}

/* ---------- router ---------- */
let currentRoute = { page: "", sub: "", key: "" };
const ALIAS = {
  sermons: ["watch", "sermons"], live: ["watch", "live"], testimonies: ["pray", "testimonies"], prayer: ["pray", "request"], posters: ["events", "gallery"], gallery: ["events", "gallery"],
  churches: ["contact", ""], youth: ["ministries", "youth"], welcome: ["", ""], index: ["home", ""], visitor: ["visit", "first-time"], donate: ["give", "online"], giving: ["give", "online"],
  "prayer-room": ["pray", "room"], prayerroom: ["pray", "room"], dashboard: ["admin", ""]
};
function parseHash() {
  let decoded;
  try { decoded = decodeURIComponent(location.hash.replace(/^#\/?/, "")); } catch { decoded = "invalid-route"; }
  let [page, sub, ...rest] = decoded.split("/");
  page = (page || "").toLowerCase(); sub = (sub || "").toLowerCase();
  if (Object.hasOwn(ALIAS, page)) { const [p, s] = ALIAS[page]; page = p; sub = sub || s; }
  if (page === "visit" && sub === "meet-pastor") { page = "about"; sub = "pastor"; }
  const moved = {
    "connect/get-connected":"contact", "connect/church-forms":"contact/forms",
    "connect/life-groups":"ministries/andrews", "visit/membership-enquiry":"about/membership",
    "pray/weekly":"gatherings/weekly", "events/weekly":"gatherings/weekly", "pray/answered":"pray/testimonies", "pray/counselling":"pray/pastor", "pray/wall":"home/wall",
    "about/governance":"about", "about/build-to-impact":"about"
  }[page + "/" + sub];
  if (moved) [page, sub=""] = moved.split("/");
  return { page, sub, rest };
}
function notFound() {
  return h("div", { class: "container section" }, h("div", { class: "card center-card" }, h("h1", null, "Page not found"), h("p", null, "That page does not exist, but you can find what you need from here."), h("div", { class: "cta-row" }, h("a", { class: "btn primary", href: "#home" }, "Go to the homepage"), h("a", { class: "btn ghost", href: "#contact" }, "Contact us"))));
}
const hubSection = (page) => (sub) => sub ? sectionPage(page, sub) : hubPage(hubKeyOf(page));
const PAGES = {
  "": { title: null, view: () => welcomePage() },
  home: { title: null, view: () => homePage() },
  about: { title: "About", view: hubSection("about") },
  visit: { title: "New here", view: hubSection("visit") },
  ministries: { title: "Ministries", view: hubSection("ministries") },
  gatherings: { title: "Daily Prayer Programs", view: (sub) => sub && sub!=="weekly" ? sectionPage("gatherings", sub) : dailyProgramsPage() },
  connect: { title: "Get involved", view: (sub) => sub ? sectionPage("connect", sub) : hubPage("ministries") },
  watch: { title: "Watch", view: watchPage },
  pray: { title: "Pray", view: prayPage },
  events: { title: "Events", view: eventsPage },
  give: { title: "Give", view: givePage },
  contact: { title: "Contact", view: contactPage },
};
/* Public pathways are optional links, never redirects or access gates. */
function sanctuaryNext(page) {
  const paths = {
    about: [["nav.visit", "#visit"], ["nav.ministries", "#ministries"]],
    visit: [["nav.events", "#events"], ["nav.contact", "#contact"]],
    watch: [["nav.prayer", "#pray"], ["nav.visit", "#visit"]],
    pray: [["nav.watch", "#watch"], ["nav.contact", "#contact"]],
    ministries: [["nav.events", "#events"], ["nav.contact", "#contact"]],
    gatherings: [["nav.visit", "#visit"], ["nav.watch", "#watch"]],
    connect: [["nav.ministries", "#ministries"], ["nav.contact", "#contact"]],
    events: [["nav.visit", "#visit"], ["nav.ministries", "#ministries"]],
    contact: [["nav.visit", "#visit"], ["nav.home", "#home"]]
  };
  if (!Object.hasOwn(paths, page)) return null;
  const heading = L(Q("Continue exploring", "ಇನ್ನಷ್ಟು ಅನ್ವೇಷಿಸಿ", "और जानें"));
  return h("nav", {class:"container sanctuary-next", "aria-label":heading}, h("h2", null, heading),
    h("div", {class:"row"}, paths[page].map(([key, href]) => h("a", {class:"btn ghost", href}, t(key), icon("arrow", 16)))));
}
function render(force) {
  const r = parseHash();
  const siteKey=Site.route(r);
  const def = Object.hasOwn(PAGES, r.page) ? PAGES[r.page] : null;
  const key = r.page;
  const samePage = !force && currentRoute.key === key && currentRoute.page === r.page;
  runLeave();
  closeMenus(); setNavOpen(false);
  currentRoute = { page: r.page, sub: r.sub, key };
  const main = $("#main"); if($("#main-nav.open"))setNavOpen(false);
  let node;
  try {
    const restricted = DB.mode === "supabase" && DB.user && (DB.accountAccess?.access_allowed !== true || !DB.profile);
    const privateRoute = ["portal", "admin", "login", "register"].includes(r.page) || (r.page === "give" && ["receipts", "transparency"].includes(r.sub));
    node = Site.hidden(siteKey) ? notFound() : Site.custom(siteKey) ? h("div") : DB.recovery && privateRoute ? resetPasswordPage() : restricted && privateRoute ? accountAccessPage() : (def ? def.view(r.sub) : notFound());
  }
  catch (e) { console.error(e); node = h("div", { class: "container section" }, h("div", { class: "card center-card" }, h("h2", null, "Something went wrong"), h("p", null, "Please refresh the page. If it keeps happening, message us on WhatsApp.")), h("div", { class: "cta-row center" }, h("a", { class: "btn primary", href: "#home" }, "Go home"))); }
  main.dataset.page=r.page||"welcome";
  main.dataset.sub=r.sub||"";
  main.replaceChildren(node);
  Site.show(main,siteKey); openDoor(main,siteKey); if(siteKey==="ministries"&&!Site.hidden(siteKey))main.querySelector(".container.section>.lead")?.after(dsFinder());
  const anchor = {"gatherings/weekly":"weekly","home/services":"services","home/wall":"home-wall","contact/forms":"church-forms","events/calendar":"events-calendar","events/gallery":"events-gallery","give/receipts":"receipts","give/transparency":"transparency"}[r.page+"/"+r.sub];
  if (anchor) requestAnimationFrame(()=>{const el=document.getElementById(anchor); if(anchor==="weekly"||anchor==="services") el?.focus({preventScroll:true}); el?.scrollIntoView({block:"start"});});
  const next = sanctuaryNext(r.page);
  if (next && !Site.hidden(siteKey)) main.append(next);
  document.title = (def && def.title ? def.title + " | " : "") + "Zion Miracle Harvest Church | ZIGO Ministries";
  const robots = document.querySelector('meta[name="robots"]');
  if (robots) robots.content = !def || ["login","register","reset-password","portal","admin"].includes(r.page)
    ? "noindex, nofollow" : "index, follow";
  document.body.classList.toggle("is-welcome", false);
  renderHeader(); renderFooter();
  Site.finish(main,siteKey);
  if (!samePage) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
}

/* ---------- start ---------- */
(async function boot() {
  if(CONFIG.edgeDesk && window!==window.top && (!Site.frame||window.parent.location.origin!==location.origin))return;
  if(CONFIG.edgeDesk&&!Site.frame&&!location.hash)history.replaceState(null,"","#admin");
  if (typeof D === "undefined") {
    document.getElementById("main").textContent = "Church data could not load. Refresh the page to retry.";
    console.error("Required church data script missing");
    return;
  }
  const saved = store.get("zion-lang");
  if (saved && I18N.langs.includes(saved)) lang = saved; else if (saved) store.set("zion-lang", "en");
  document.documentElement.lang = lang;
  document.addEventListener("click", (e) => { if (!e.target.closest(".has-menu")) closeMenus(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const trigger=$("#main-nav .has-menu.open .nav-top"); if(trigger){closeMenus();trigger.focus();return;} const open = !!$("#main-nav.open"); closeMenus(); setNavOpen(false); if (open) $("#menu-toggle")?.focus(); } });
  window.addEventListener("hashchange", () => render());
  $("#skip").addEventListener("click", (e) => { e.preventDefault(); $("#main").focus(); $("#main").scrollIntoView({block:"start"}); });
  const mobileQuery = window.matchMedia("(max-width: 1360px)");
  const resetNavigation = () => setNavOpen(false);
  if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", resetNavigation);
  else if (mobileQuery.addListener) mobileQuery.addListener(resetNavigation);
  dsTheme(); await Site.init();
  renderHeader(); renderFooter();
  try { await DB.init(); } catch (e) { console.error("Database start-up failed", e); }
  const banner = $("#availability-banner");
  if(CONFIG.fallback){
    banner.textContent=({en:"Showing saved church information. Online forms and updates may be unavailable.",kn:"ಉಳಿಸಿದ ಚರ್ಚ್ ಮಾಹಿತಿ. ಆನ್‌ಲೈನ್ ಫಾರ್ಮ್‌ಗಳು ಲಭ್ಯವಿಲ್ಲದಿರಬಹುದು.",hi:"सहेजी गई जानकारी दिखाई जा रही है। ऑनलाइन फ़ॉर्म उपलब्ध नहीं हो सकते।"})[lang];
    banner.hidden=false;
  }
  if (DB.mode === "none") { banner.textContent = "Backend disabled: invalid or unsupported environment configuration."; banner.hidden = false; }
  DB.onChange(() => {
    renderHeader(); renderFooter();
    const p=currentRoute.page;
    if(p==="admin" && currentRoute.sub==="pages" && DB.accountAccess?.access_allowed && DB.role()==="admin" &&
       document.querySelector(".desk")?.dataset.owner===DB.user?.id){Site.finish($("#main"),"admin");return}
    if(!["portal","admin","login","register","reset-password","give",""].includes(p))Site.finish($("#main"),p);
    if (p === "portal" || p === "admin" || p === "login" || p === "register" || p === "reset-password" || p === "give" || p === "") render(true); });
  initChatbot();
  render(true);
})();


// The Open Door. Compose only after CMS fields have been bound to their native nodes.
function doorText(en,kn,hi){return L(Q(en,kn,hi))}
function doorNav(links){
  const by=id=>links.find(x=>x.id===id), life=by("ministries"), times=by("gatherings"),visit=by("visit");
  const group=links.filter(n=>!["home","visit","pray","about","watch","gatherings"].includes(n.id));
  const named=(n,defaults,label)=>defaults.includes(n.label)?label:n.label;
  const entries=[by("about"),times&&{...times,label:named(times,["Daily Prayer Programs","ದೈನಂದಿನ ಪ್ರಾರ್ಥನಾ ಕಾರ್ಯಕ್ರಮಗಳು","दैनिक प्रार्थना कार्यक्रम"],doorText("Service times","ಆರಾಧನೆಯ ಸಮಯ","आराधना का समय")),items:[
    {href:"#home/services",label:t("welcome.times")},times,{href:"#gatherings/weekly",label:t("weekly.title")}]},
    by("watch"),group.length&&{...(life||group[0]),label:doorText("Church life","ಸಭಾ ಜೀವನ","कलीसिया का जीवन"),items:group},
    by("pray"),visit&&{...visit,label:named(visit,[t("nav.visit"),"New Here"],t("hero.visit"))}];
  return entries.filter(Boolean);
}
function openDoor(main,key){
  if(!["home","welcome"].includes(key)||Site.hidden(key))return;
  const other=key==="home"?"welcome":"home";
  const shell=h("div");
  if(!Site.hidden(other)){
    shell.append(other==="home"?homePage():welcomePage());
    Site.show(shell,other);
  }
  const home=(key==="home"?main:shell).querySelector(".home-story");
  const welcome=(key==="welcome"?main:shell).querySelector(".welcome-page");
  if(!home)return;
  const tr=doorText, tag=(x)=>h("span",{class:"eyebrow"},x),
    a=(href,label)=>h("a",{href},label," ↗"),row=(...els)=>h("div",{class:"od-links"},...els),
    panel=(name,...els)=>h("section",{class:"od-band "+name},...els);
  const hero=home.querySelector(".hero"),intro=welcome?.querySelector(".welcome-photo"),
    details=welcome?.querySelector(".welcome-details"), art=hero?.querySelector(".gather-photo");
  if(hero){
    const copy=hero.querySelector(".hero-grid>div"),verse=hero.querySelector(".verse");
    const find=a("#home/services",tr("Find a service","ಆರಾಧನೆಯ ಸಮಯ","आराधना खोजें"));
    find.className="btn primary";
    const links=copy.querySelector(".cta-row");
    const visit=links.firstElementChild,live=links.lastElementChild;
    links.replaceChildren(find,a("#visit/what-to-expect",tr("What to expect","ಏನನ್ನು ನಿರೀಕ್ಷಿಸಬಹುದು","क्या अपेक्षा करें")));
    if(intro)intro.querySelector(".cta-row").prepend(visit);
    else links.append(visit);
    if(live && (live.getAttribute("href")!=="#watch/live" || live.textContent.trim()!==t("nav.live")))links.append(live);
    hero.className="od-band od-opening";
    hero.replaceChildren(copy,art);
    if(verse){verse.querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-label",i?tr("Next verse","ಮುಂದಿನ ವಚನ","अगला वचन"):tr("Previous verse","ಹಿಂದಿನ ವಚನ","पिछला वचन")));verse.className="od-reading";hero.after(verse)}
  }
  const ticker=home.querySelector(".ticker");
  if(ticker){
    ticker.className="od-events";
    const track=ticker.querySelector(".ticker-track");
    track.className="od-feed";
    ticker.replaceChildren(tag(t("nav.events")),h("h2",null,tr("What’s coming up","ಮುಂದಿನ ಕಾರ್ಯಕ್ರಮಗಳು","आगामी कार्यक्रम")),track,
      row(a("#events",t("nav.events")),a("#events/calendar",tr("Calendar","ಕ್ಯಾಲೆಂಡರ್","कैलेंडर")),a("#events/gallery",tr("Gallery","ಚಿತ್ರಸಂಪುಟ","गैलरी"))));
  }
  const quick=home.querySelector(".b2-section-title")?.closest("section");
  if(quick){
    quick.className="od-band od-life";
    const title=quick.querySelector("h2"), paths=h("div",{class:"od-paths"});
    paths.append(a("#ministries/andrews",itemTitle(hubItem("ministries","andrews"))));
    const tiles=[...quick.querySelectorAll(".tile")];
    for(const i of [4,0,1,2,3]){
      const tile=tiles[i];if(!tile)continue;
      tile.querySelector(".tile-ico")?.remove();tile.className="od-path";paths.append(tile);
    }
    quick.replaceChildren(h("div",null,tag("04   "+t("nav.ministries")),title),paths);
    if(ticker)quick.after(ticker);
  }
  const watch=home.querySelector(".split.two");
  if(watch){
    watch.closest("section").className="od-watch";
    watch.firstElementChild.append(row(a("#watch/sermons",tr("Browse sermons","ಪ್ರಸಂಗಗಳು","उपदेश देखें")),a("#watch/notes",tr("Sermon notes","ಪ್ರಸಂಗ ಟಿಪ್ಪಣಿಗಳು","उपदेश नोट्स"))));
  }
  const next=home.querySelector(".next-card")?.closest("section");
  const top=[];
  if(details&&D.schedule.length){
    const first=D.schedule[0];
    const short=D.schedule.filter(s=>s.day===first.day&&s.loc===first.loc).slice(0,2);
    const pair=(k,v)=>h("div",null,h("small",null,k),h("strong",null,v));
    top.push(panel("od-strip",pair(t("day."+first.day),first.online?t("online"):D.locations[first.loc].place),
      short.map(s=>pair(fmtTime(s),t(s.nameKey))),a("#home/services",tr("All times & locations","ಸಮಯ ಮತ್ತು ಸ್ಥಳಗಳು","सभी समय और स्थान"))));
  }
  const vision=Site.reading("about/vision"), mission=Site.reading("about/mission");
  if(vision[1])top.push(panel("od-story",h("div",null,tag("01   "+vision[0]),h("h2",null,vision[1])),
    h("div",null,h("p",null,vision[3]),mission[1]?h("p",null,mission[1]):null,row(a("#about",t("nav.about")),a("#about/vision",vision[0]),mission[0]?a("#about/mission",mission[0]):null))));
  if(details){
    const buttons=h("div",{class:"od-days",role:"group","aria-label":t("weekly.title")}),times=h("div",{"aria-live":"polite"});
    const schedule=panel("od-times",tag("02   "+t("weekly.title")),h("h2",null,details.querySelector("h2").textContent),
      h("p",null,tr("Choose a day. All times are in India Standard Time.","ದಿನ ಆಯ್ಕೆ ಮಾಡಿ. ಸಮಯ ಭಾರತೀಯ ಪ್ರಮಾಣಿತ ಸಮಯದಲ್ಲಿದೆ.","दिन चुनें। समय भारतीय मानक समय में है।")),buttons,times,
      row(a("#visit/plan-visit",t("hero.visit")),a("#contact",t("contact.dirs")),a("#gatherings",t("weekly.title"))));
    schedule.id="services";schedule.tabIndex=-1;
    for(const day of new Set(D.schedule.map(s=>s.day))){
      const btn=h("button",{type:"button",onclick:()=>{
        for(const el of buttons.children)el.setAttribute("aria-pressed",String(btn===el));
        times.replaceChildren(...D.schedule.filter(s=>s.day===day).map(s=>h("div",{class:"od-service"},
          h("b",null,fmtTime(s)),h("strong",null,t(s.nameKey)),s.online?a(s.join||"#pray/room",t("online")):a(D.locations[s.loc].map,D.locations[s.loc].place))));
      }},t("day."+day)); buttons.append(btn);
    }
    buttons.firstChild?.click();top.push(schedule);
    if(next)top.push(next);
  }
  if(hero)hero.after(...top);else home.prepend(...top);
  const wall=home.querySelector("#home-wall");
  if(wall){
    const prayer=wall.querySelector("a.btn.soft:last-child");
    if(prayer)prayer.textContent=tr("Send a prayer request","ಪ್ರಾರ್ಥನಾ ವಿನಂತಿ ಕಳುಹಿಸಿ","प्रार्थना अनुरोध भेजें");
    const care=panel("od-care",tag("05   "+t("nav.prayer")),h("h2",null,tr("How can we pray for you?","ನಾವು ನಿಮಗಾಗಿ ಹೇಗೆ ಪ್ರಾರ್ಥಿಸಬಹುದು?","हम आपके लिए कैसे प्रार्थना करें?")),
      row(prayer,a("#pray/pastor",tr("Pastoral care","ಪಾಸ್ಟರ್ ಆರೈಕೆ","पास्टरीय देखभाल")),a("#pray/testimonies",t("nav.testimonies"))));
    (home.querySelector(".tb")?.closest("section")||wall).before(care);
  }
  if(welcome){
    const invite=panel("od-invite");
    for(const el of [...welcome.children]){
      if(el===intro){
        const head=el.querySelector("h1");head.replaceWith(h("h2",null,[...head.childNodes].filter(n=>n.nodeName!=="BR").map(n=>n.textContent.trim()).join(" ")));
        const start=el.querySelector('a[href="#home"]');if(start)start.href="#visit";
        const image=el.style.getPropertyValue("--welcome-image");
        const copy=el.firstElementChild;copy.className="od-intro";
        if(image)copy.prepend(h("div",{class:"od-photo",style:{backgroundImage:image}}));
        invite.append(copy);
      }else if(el===details)invite.append(el.querySelector(".w-grid").lastElementChild);
      else home.append(el);
    }
    if(invite.childElementCount)home.append(invite);
  }
  dsWelcome(home);main.replaceChildren(home);
}


// Digital Sanctuary. Keep native route nodes and the CMS binding order intact.
function ds(en,kn,hi){return ({en,kn,hi})[lang]||en}
function dsButton(label,fn,cls="btn ghost"){
 return h("button",{type:"button",class:cls,onclick:fn},label);
}
function dsDialog(title,body,mode="drawer"){
 const opener=document.activeElement;
 const dlg=h("dialog",{class:"san-dialog "+mode,"aria-label":title});
 const close=dsButton("×",()=>dlg.close(),"icon-btn");
 close.setAttribute("aria-label",t("close"));
 dlg.append(h("header",{},h("h2",null,title),close),body);
 dlg.addEventListener("click",e=>{if(e.target===dlg && (e.clientX<dlg.getBoundingClientRect().left||e.clientY<dlg.getBoundingClientRect().top))dlg.close();if(e.target.closest("a[href^='#']"))dlg.close()});
 dlg.addEventListener("close",()=>{dlg.remove();if(opener?.isConnected)opener.focus({preventScroll:true})},{once:true});
 document.body.append(dlg);dlg.showModal();close.focus();onLeave(()=>{if(dlg.open)dlg.close()});return dlg;
}
function dsTheme(){
 document.addEventListener("click",e=>{
  const btn=e.target.closest(".btn.primary");
  if(btn&&!matchMedia("(prefers-reduced-motion: reduce)").matches)btn.animate?.([{boxShadow:"0 0 0 0 #e5b86988"},{boxShadow:"0 0 0 14px transparent"}],{duration:280})
 });
 const sky=h("div",{class:"aurora","aria-hidden":"true"});
 for(let i=0;i<18;i++)sky.append(h("i",{style:{left:(i*37%99)+"%",top:(i*47%97)+"%",animationDelay:-i+"s"}}));
 document.body.prepend(sky);
 let last,frame;
 const capable=matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (min-width:900px)");
 if(navigator.hardwareConcurrency<=2||navigator.connection?.saveData){sky.classList.add("still");return}
 document.addEventListener("pointermove",e=>{
  if(!capable.matches||frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;sky.style.setProperty("--x",e.clientX+"px");sky.style.setProperty("--y",e.clientY+"px");
   const btn=e.target.closest(".od-opening .btn.primary");
   if(last&&last!==btn)last.style.translate="";
   if(btn){const r=btn.getBoundingClientRect();btn.style.translate=((e.clientX-r.left-r.width/2)*.045)+"px "+((e.clientY-r.top-r.height/2)*.08)+"px"}
   last=btn;
  })
 },{passive:true});
}
function dsNav(nav,actions){
 const menu=actions.querySelector("#menu-toggle");

 if(Site.available("give"))actions.insertBefore(dsButton(t("nav.give"),()=>dsDialog(t("nav.give"),h("div",null,h("h3",null,t("giving.off")),h("a",{href:"#give/transparency"},ds("Transparency & projects","ಪಾರದರ್ಶಕತೆ","पारदर्शिता")))),"btn san-give"),menu);
 const preview=h("aside",{class:"san-preview","aria-hidden":"true"},h("strong",null,t("nav.home")),h("p",null,t("hero.p")));
 const prayer=nav.querySelector('a[href="#pray"]')?.closest("ul.menu");
 if(prayer&&Site.available("home"))prayer.append(h("li",null,h("a",{href:"#home/wall"},ds("Prayer wall","ಪ್ರಾರ್ಥನಾ ಗೋಡೆ","प्रार्थना दीवार"))));
 nav.append(preview);
 function update(e){
  const a=e.target.closest("a,button");if(!a)return;
  const i=[...nav.firstElementChild.children].indexOf(a.closest("#main-nav>ul>li"));
  preview.firstChild.textContent=a.textContent;
  preview.lastChild.textContent=[t("welcome.p"),t("weekly.title"),t("b2.watch.desc"),t("b2.min.desc"),t("b2.pray.desc"),t("b2.visit.desc")][i]||"";
  preview.style.setProperty("--halo",["#e5b86944","#38bdf844","#5b7fff66"][i%3]||"transparent")
 }
 nav.addEventListener("focusin",update);nav.addEventListener("pointerover",update);
}
function dsMenu(nav,tg,open){
 const dialog=nav.closest("dialog");
 if(!open){if(dialog){dialog.before(nav);dialog.close();dialog.remove();tg.focus({preventScroll:true})}return}
 if(dialog)return;
 const box=h("dialog",{class:"san-menu","aria-label":t("menu")});
 nav.before(box);box.append(dsButton("× "+t("close"),()=>setNavOpen(false),"btn ghost"),nav);
 box.addEventListener("cancel",e=>{e.preventDefault();setNavOpen(false)});
 box.showModal();box.firstChild.focus();
}
function dsWelcome(home){
 const hero=home.querySelector(".od-opening");if(!hero)return;
 const next=home.querySelector(".next-card");
 if(next){next.closest("section").classList.add("san-time");hero.after(next.closest("section"))}
 const cta=hero.querySelector(".cta-row");
 const enter=dsButton(ds("Enter the site ↓","ಪ್ರವೇಶಿಸಿ ↓","प्रवेश करें ↓"),()=>{
  const dest=home.querySelector(".od-story,.od-times,.od-watch,.od-life")||paths;
  dest.tabIndex=-1;dest.focus({preventScroll:true});dest.scrollIntoView({block:"start"})
 },"btn primary");
 cta.firstChild.className="san-secondary";cta.prepend(enter);
 const paths=h("nav",{class:"san-paths","aria-label":t("b2.explore")});
 for(const [href,name,desc,ic] of [["#visit",t("nav.visit"),t("b2.visit.desc"),"map"],["#watch/sermons",t("b2.watch"),t("b2.watch.desc"),"video"],["#ministries",ds("Connect & groups","ಸಂಪರ್ಕ ಮತ್ತು ಗುಂಪುಗಳು","समूह"),t("b2.min.desc"),"users"],["#home/wall",ds("Prayer wall","ಪ್ರಾರ್ಥನಾ ಗೋಡೆ","प्रार्थना दीवार"),t("b2.pray.desc"),"heart"]]){
  if(href==="#home/wall"&&!home.querySelector("#home-wall"))continue;
  paths.append(h("a",{href},icon(ic,21),h("strong",null,name),h("span",null,desc)))
 }
 (next?.closest("section")||hero).after(paths);
 const invite=home.querySelector(".od-times .od-links");
 if(invite&&Site.available("visit/plan-visit"))invite.prepend(dsButton(ds("Visit enquiry","ಭೇಟಿಯ ವಿಚಾರಣೆ","यात्रा के बारे में पूछें"),()=>dsDialog(t("hero.visit"),visitorForm()),"btn primary"));
 const wall=home.querySelector("#home-wall");
 if(wall&&Site.available("pray/request"))wall.querySelector("h2").after(dsButton(ds("Add prayer","ಪ್ರಾರ್ಥನೆ ಸೇರಿಸಿ","प्रार्थना जोड़ें"),()=>dsDialog(t("nav.prayer"),prayerRequestForm()),"btn primary"))
}
function dsWall(rows){
 const label=ds("Prayer wall","ಪ್ರಾರ್ಥನಾ ಗೋಡೆ","प्रार्थना दीवार");
 const sky=h("div",{class:"san-stars"});
 const wall=h("div",{class:"san-wall"});
 const toggle=dsButton(ds("List view","ಪಟ್ಟಿ","सूची"),()=>{
   const list=sky.classList.toggle("listed");
   toggle.setAttribute("aria-pressed",String(list));
   toggle.textContent=list?ds("Constellation view","ನಕ್ಷತ್ರ ನೋಟ","तारामंडल दृश्य"):ds("List view","ಪಟ್ಟಿ","सूची")
 });
 toggle.setAttribute("aria-pressed","false");
 if(rows.length)wall.append(toggle);
 wall.append(sky);
 if(!rows.length)sky.append(h("div",{class:"wall-empty"},h("h3",null,ds("No public requests yet","ಇನ್ನೂ ಸಾರ್ವಜನಿಕ ವಿನಂತಿಗಳಿಲ್ಲ","अभी कोई सार्वजनिक अनुरोध नहीं")),h("p",null,ds("Only requests shared with permission and approved by the prayer team appear here.","ಅನುಮತಿ ಪಡೆದ ಮತ್ತು ಅಂಗೀಕರಿಸಿದ ವಿನಂತಿಗಳು ಮಾತ್ರ ಇಲ್ಲಿ ಕಾಣುತ್ತವೆ.","केवल सहमति और स्वीकृति वाले अनुरोध यहाँ दिखेंगे।"))));
 for(const r of rows){
  const key="prayed-"+r.id;
  const category=r.request.match(/^\[(Family|Health|Work|Studies|Guidance|Thanksgiving)\] /);
  const text=category?r.request.slice(category[0].length):r.request;
  const kind=r.category||category?.[1]||t("nav.prayer");
  const saved=ds("Prayer marked on this browser","ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಗುರುತಿಸಲಾಗಿದೆ","इस ब्राउज़र पर दर्ज किया गया");
  const check=h("span",{class:"star-check"},store.get(key)?"✓ "+saved:"");
  const node=dsButton("",()=>{
   const feedback=h("p",{role:"status"});
   const done=()=>{button.disabled=true;feedback.textContent=saved;check.textContent="✓ "+saved};
   const button=dsButton(ds("I prayed","ಪ್ರಾರ್ಥಿಸಿದೆ","मैंने प्रार्थना की"),()=>{
    if(button.disabled)return;
    button.disabled=true;
    // A single idempotent flag, never a client-supplied aggregate or a copy of the prayer.
    if(!store.get(key))store.set(key,"1");
    if(store.get(key))done();
    else {feedback.textContent=ds("Unable to save on this browser.","ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.","सहेज नहीं पाए।");button.disabled=false}
   },"btn primary");
   if(store.get(key))done();
   dsDialog(label,h("article",{class:"prayer-detail"},h("small",null,kind+" · "+fmtDate(r.created_at)),h("p",null,text),button,feedback))
  },"star");
  node.append(h("small",null,kind+" · "+fmtDate(r.created_at)),h("span",{class:"star-copy"},text),check);
  sky.append(node)
 }
 return wall
}

function dsFinder(){
 const title=ds("Find a group","ಗುಂಪು ಹುಡುಕಿ","समूह खोजें");
 const query=h("input",{type:"search","aria-label":title,placeholder:title});
 const filter=h("select",{"aria-label":ds("Group type","ವರ್ಗ","प्रकार")},[ds("All groups","ಎಲ್ಲಾ","सभी"),t("nav.ministries"),itemTitle(hubItem("ministries","andrews"))].map((v,i)=>h("option",{value:String(i)},v)));
 const results=h("div",{class:"san-results"}),status=h("p",{role:"status"},"…");
 const box=h("section",{class:"san-finder"},h("h2",null,title),h("div",{class:"toolbar"},query,filter),status,results);
 Promise.all([DB.list("ministries",{filter:{active:true}}),DB.list("cell_groups",{filter:{active:true,is_public:true}})]).then(([ms,cs])=>{
  const rows=[...ms.filter(m=>m.active).map(m=>[1,m.name,m.description,m.meeting_info]),...cs.filter(c=>c.is_public&&c.active).map(c=>[2,c.name,c.area,[c.meeting_day,c.meeting_time].filter(Boolean).join(" · ")])];
  function draw(){
    const found=rows.filter(([kind,...values])=>(!filter.selectedIndex||filter.selectedIndex===kind)&&values.join(" ").toLowerCase().includes(query.value.trim().toLowerCase()));
    status.textContent=found.length?String(found.length):ds("No matching groups","ಗುಂಪುಗಳಿಲ್ಲ","कोई समूह नहीं");
    results.replaceChildren(...found.map(([kind,name,desc,when])=>h("article",{class:"card"},h("small",null,filter.options[kind].text),h("h3",null,name),h("p",null,desc||""),h("p",null,when||""),dsButton(ds("Join group","ಗುಂಪಿಗೆ ಸೇರಿ","समूह से जुड़ें"),()=>dsDialog(name,requestForm("ministry",{heading:name,prefix:"Ministry: "+name+"\n"})),"btn primary"))))
  }
  query.oninput=filter.onchange=draw;draw()
 }).catch(()=>status.replaceChildren(h("a",{href:"#contact"},"Groups unavailable · "+t("nav.contact"))));
 return box;
}
function dsTheater(s){
 const id=youtubeId(s.video_url);
 if(!id||!/^[\w-]{11}$/.test(id))return openVideo(s.title,s.video_url);
 const player=h("iframe",{title:s.title,allow:"autoplay; encrypted-media; picture-in-picture; fullscreen",allowFullscreen:true,referrerPolicy:"strict-origin-when-cross-origin"});
 const play=sec=>player.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&rel=0&start="+sec;
 play(0);
 const body=h("div",{class:"san-screen"},player,h("aside",null,h("p",null,[s.speaker,s.preached_on,s.duration,s.scripture].filter(Boolean).join(" · ")),h("p",null,s.description||""),h("a",{href:"#watch/notes"},"Sermon notes"),h("a",{href:"https://www.youtube.com/watch?v="+id,target:"_blank",rel:"noopener noreferrer"},"YouTube ↗")));
 if(s.notes_text)body.lastChild.append(h("p",null,s.notes_text));
 if(s.audio_url&&/^https:\/\/[^/]+\.supabase\.co\/storage\/v1\/object\/public\//.test(s.audio_url)&&new URL(s.audio_url).origin===CONFIG.supabase.url)body.lastChild.append(h("audio",{controls:true,preload:"none",src:s.audio_url}));
 if(s.audio_url&&/^https:\/\/www\.youtube\.com\//.test(s.audio_url))body.lastChild.append(h("a",{href:s.audio_url},"Audio"));
 for(const m of (s.description||"").matchAll(/^((?:\d+:)?\d{1,2}:[0-5]\d)\s+(.+)$/gm)){
   const sec=m[1].split(":").reduce((n,x)=>n*60+Number(x),0);
   body.lastChild.append(dsButton(m[0],()=>play(sec)))
 }
 dsDialog(s.title,body,"theater");
}
