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
  return Site.nav(nav);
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
  nav.classList.toggle("open", open); tg.setAttribute("aria-expanded", open ? "true" : "false");
  tg.replaceChildren(icon(open ? "close" : "menu", 22));
  tg.setAttribute("aria-label", t(open ? "close" : "menu"));
  document.body.classList.toggle("lock", open && window.matchMedia("(max-width: 1360px)").matches);
  if (!open) closeMenus();
}

function renderHeader() {
  const landing = currentRoute.page === "";
  const wasOpen = !landing && !!$("#main-nav.open");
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
  head.replaceChildren(h("div", { class: "container nav-bar" },
    h("a", { class: "brand", href: "#home", "aria-label": "ZIGO Ministries home" }, h("img", { src: "assets/media/brand/zigo-official.jpg", alt: "", width: 42, height: 42, onerror: (e) => { e.target.style.display = "none"; } }), h("span", { class: "name" }, "ZIGO MINISTRIES", h("small", null, "ZMHC · ZFGC · ZEWC · ZBC · ZHWC"))),
    landing ? null : nav, actions));
  if (landing) document.body.classList.remove("lock");
  setNavOpen(wasOpen && window.matchMedia("(max-width: 1360px)").matches);
}

function renderFooter() {
  const foot = $("#site-footer");
  if (currentRoute.page === "") { foot.replaceChildren(h("div", {class:"container foot-bottom"}, "© " + new Date().getFullYear() + " Zion Miracle Harvest Church · ZIGO Ministries")); return; }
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
  const main = $("#main");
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
  Site.show(main,siteKey);
  const anchor = {"gatherings/weekly":"weekly","home/wall":"home-wall","contact/forms":"church-forms","events/calendar":"events-calendar","events/gallery":"events-gallery","give/receipts":"receipts","give/transparency":"transparency"}[r.page+"/"+r.sub];
  if (anchor) requestAnimationFrame(()=>{const el=document.getElementById(anchor); if(anchor==="weekly") el?.focus({preventScroll:true}); el?.scrollIntoView({block:"start"});});
  const next = sanctuaryNext(r.page);
  if (next && !Site.hidden(siteKey)) main.append(next);
  document.title = (def && def.title ? def.title + " | " : "") + "Zion Miracle Harvest Church | ZIGO Ministries";
  const robots = document.querySelector('meta[name="robots"]');
  if (robots) robots.content = !def || ["login","register","reset-password","portal","admin"].includes(r.page)
    ? "noindex, nofollow" : "index, follow";
  document.body.classList.toggle("is-welcome", r.page === "");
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
  await Site.init();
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