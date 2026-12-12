/* Zion Miracle Harvest Church | ZIGO Ministries — app shell: navigation, footer, router, start-up. */
const LANG_NAMES = { en: "English", kn: "ಕನ್ನಡ", ta: "தமிழ்", ml: "മലയാളം" };
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
};

/* ---------- navigation (grouped, with dropdowns) ---------- */
const secLink = (page, slug) => { const it = hubItem(page, slug); return it ? { href: "#" + page + "/" + slug, label: itemTitle(it) } : null; };
function buildNav() {
  const nav = [
    { id: "home", label: t("nav.home"), href: "#home", mobileOnly: true },
    { id: "about", label: t("nav.about"), href: "#about", items: [{ href: "#about", label: "All about us", sub: "Our story, faith and life" }].concat(["pastor", "vision", "mission", "statement-of-faith", "team", "membership", "zion-today"].map((s) => secLink("about", s))) },
    { id: "visit", label: t("nav.visit"), href: "#visit", items: [{ href: "#visit", label: "Start here", sub: "Everything for first-time visitors" }].concat(["plan-visit", "what-to-expect", "meet-pastor", "request-visit", "gospel", "become-christian", "baptism", "faq"].map((s) => secLink("visit", s))) },
    { id: "watch", label: t("nav.watch"), href: "#watch", items: [["live", "Live: YouTube and Facebook"], ["sermons", "Sermon library"], ["songs", "Songs and playlists"], ["notes", "Sermon notes"], ["inspire", "Short inspiration"]].map(([s, l]) => ({ href: "#watch/" + s, label: l })) },
    { id: "pray", label: t("nav.prayer"), href: "#pray", cols: true, items: [["request", "Prayer request"], ["wall", "Prayer wall"], ["answered", "Answered prayers"], ["testimonies", "Testimonies"], ["pastor", "Talk to a pastor"], ["counselling", "Spiritual counselling"], ["resources", "Bible study resources"], ["calendar", "Prayer calendar"], ["meeting", "Prayer meeting sign-up"], ["room", "Live prayer room (Zoom)"]].map(([s, l]) => ({ href: "#pray/" + s, label: l })) },
    { id: "ministries", label: t("nav.ministries"), href: "#ministries", cols: true, items: [{ href: "#ministries", label: "All ministries" }].concat(["andrews", "ladies", "prayer", "youth", "sunday", "churches", "bible"].map((s) => secLink("ministries", s)), [{ href: "#gatherings/online-worship", label: "Weekly gatherings" }, { href: "#connect/get-connected", label: "Get involved" }]) },
    { id: "events", label: t("nav.events"), href: "#events", items: [["upcoming", "Upcoming events"], ["calendar", "Calendar"], ["gallery", "Photo gallery"]].map(([s, l]) => ({ href: "#events/" + s, label: l })) },
    { id: "give", label: t("nav.give"), href: "#give", items: [["online", "Give online"], ["receipts", "My receipts"], ["transparency", "Transparency and projects"]].map(([s, l]) => ({ href: "#give/" + s, label: l })) },
    { id: "contact", label: t("nav.contact"), href: "#contact" }
  ];
  nav.forEach((n) => { if (n.items) n.items = n.items.filter(Boolean); });
  return nav;
}
const NAV_OF = { home: "home", about: "about", visit: "visit", watch: "watch", pray: "pray", ministries: "ministries", gatherings: "ministries", connect: "ministries", events: "events", give: "give", contact: "contact" };

function closeMenus() { $$(".has-menu.open").forEach((x) => { x.classList.remove("open"); const b = $(".nav-top", x); if (b) b.setAttribute("aria-expanded", "false"); }); }
function setNavOpen(open) {
  const nav = $("#main-nav"), tg = $("#menu-toggle");
  if (!nav || !tg) return;
  nav.classList.toggle("open", open); tg.setAttribute("aria-expanded", open ? "true" : "false");
  tg.replaceChildren(icon(open ? "close" : "menu", 22));
  tg.setAttribute("aria-label", t(open ? "close" : "menu"));
  document.body.classList.toggle("lock", open && window.matchMedia("(max-width: 1120px)").matches);
  if (!open) closeMenus();
}

function renderHeader() {
  const wasOpen = !!$("#main-nav.open");
  const head = $("#site-header");
  const cur = NAV_OF[currentRoute.page];
  const ul = h("ul");
  buildNav().forEach((n) => {
    const li = h("li", { class: (n.items ? "has-menu" : "") + (n.mobileOnly ? " only-mobile" : "") });
    if (!n.items) { li.append(h("a", { href: n.href, "aria-current": n.id === cur ? "page" : null }, n.label)); }
    else {
      const btn = h("button", { class: "nav-top" + (n.id === cur ? " cur" : ""), type: "button", "aria-expanded": "false", "aria-haspopup": "true", onclick: (e) => { e.stopPropagation(); const was = li.classList.contains("open"); closeMenus(); li.classList.toggle("open", !was); btn.setAttribute("aria-expanded", String(!was)); } }, n.label);
      const menu = h("ul", { class: "menu" + (n.cols ? " cols" : "") }, n.items.map((it) => h("li", null, h("a", { href: it.href }, it.sub ? h("span", null, it.label, h("small", null, it.sub)) : it.label))));
      li.append(btn, menu);
    }
    ul.append(li);
  });
  const nav = h("nav", { class: "main-nav", id: "main-nav", "aria-label": "Main" }, ul);
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) { closeMenus(); setNavOpen(false); } });
  const sel = h("select", { class: "lang-sw", "aria-label": t("lang.label"), onchange: (e) => setLang(e.target.value) }, I18N.langs.map((c) => h("option", { value: c }, LANG_NAMES[c])));
  sel.value = lang;
  const actions = h("div", { class: "nav-actions" }, sel);
  if (CONFIG.features.portal && DB.mode !== "none") {
    actions.append(DB.user
      ? h("a", { class: "btn soft sm", href: "#portal" }, icon("user", 16), h("span", { class: "lbl" }, DB.profile ? DB.profile.full_name.split(" ")[0] : t("nav.portal")))
      : h("a", { class: "btn primary sm", href: "#login" }, icon("user", 16), h("span", { class: "lbl" }, t("nav.login"))));
  }
  actions.append(h("button", { class: "icon-btn menu-toggle", id: "menu-toggle", type: "button", "aria-label": t("menu"), "aria-expanded": "false", "aria-controls": "main-nav", onclick: () => setNavOpen(!nav.classList.contains("open")) }, icon("menu", 22)));
  head.replaceChildren(h("div", { class: "container nav-bar" },
    h("a", { class: "brand", href: "#home", "aria-label": CONFIG.churchName + " home" }, h("img", { src: "assets/media/brand/zigo-ministries-logo.webp", alt: "", width: 42, height: 42, onerror: (e) => { e.target.style.display = "none"; } }), h("span", { class: "name" }, "Zion Miracle Harvest", h("small", null, "ZIGO MINISTRIES"))),
    nav, actions));
  setNavOpen(wasOpen && window.matchMedia("(max-width: 1120px)").matches);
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
      col(t("footer.connect"), contact.concat([[t("nav.contact"), "#contact"]], DB.mode !== "none" && CONFIG.features.portal ? [[DB.user ? t("nav.portal") : t("nav.login"), DB.user ? "#portal" : "#login"]] : []))),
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
  if (typeof window.refreshChat === "function") {
    try { window.refreshChat(); } catch (e) { console.error("Chat language refresh failed", e); }
  }
}

/* ---------- router ---------- */
let currentRoute = { page: "", sub: "", key: "" };
const ALIAS = {
  sermons: ["watch", "sermons"], live: ["watch", "live"], testimonies: ["pray", "testimonies"], prayer: ["pray", "request"], posters: ["events", "gallery"], gallery: ["events", "gallery"],
  churches: ["contact", ""], youth: ["ministries", "youth"], welcome: ["", ""], index: ["home", ""], visitor: ["visit", "first-time"], donate: ["give", "online"], giving: ["give", "online"],
  "prayer-room": ["pray", "room"], prayerroom: ["pray", "room"], members: ["portal", ""], dashboard: ["admin", ""]
};
function parseHash() {
  let [page, sub, ...rest] = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/");
  page = (page || "").toLowerCase(); sub = (sub || "").toLowerCase();
  if (ALIAS[page]) { const [p, s] = ALIAS[page]; page = p; sub = sub || s; }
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
  gatherings: { title: "Gatherings", view: (sub) => sub ? sectionPage("gatherings", sub) : hubPage("ministries") },
  connect: { title: "Get involved", view: (sub) => sub ? sectionPage("connect", sub) : hubPage("ministries") },
  watch: { title: "Watch", view: watchPage },
  pray: { title: "Pray", view: prayPage },
  events: { title: "Events", view: eventsPage },
  give: { title: "Give", view: givePage },
  contact: { title: "Contact", view: contactPage },
  login: { title: "Log in", view: () => loginPage() },
  register: { title: "Create your account", view: () => registerPage() },
  "reset-password": { title: "Reset password", view: () => resetPasswordPage() },
  portal: { title: "Member portal", view: (sub) => portalPage(sub) },
  admin: { title: "Admin dashboard", view: (sub) => adminPage(sub) }
};
function render(force) {
  const r = parseHash();
  const def = PAGES[r.page];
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
    node = restricted && privateRoute ? accountAccessPage() : (def ? def.view(r.sub) : notFound());
  }
  catch (e) { console.error(e); node = h("div", { class: "container section" }, h("div", { class: "card center-card" }, h("h2", null, "Something went wrong"), h("p", null, "Please refresh the page. If it keeps happening, message us on WhatsApp.")), h("div", { class: "cta-row center" }, h("a", { class: "btn primary", href: "#home" }, "Go home"))); }
  main.replaceChildren(node);
  document.title = (def && def.title ? def.title + " | " : "") + "Zion Miracle Harvest Church | ZIGO Ministries";
  renderHeader();
  if (!samePage) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
}

/* ---------- start ---------- */
(async function boot() {
  const saved = store.get("zion-lang");
  if (saved && I18N.langs.includes(saved)) lang = saved;
  document.documentElement.lang = lang;
  document.addEventListener("click", (e) => { if (!e.target.closest(".has-menu")) closeMenus(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeMenus(); setNavOpen(false); } });
  window.addEventListener("hashchange", () => render());
  const mobileQuery = window.matchMedia("(max-width: 1120px)");
  const resetNavigation = () => setNavOpen(false);
  if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", resetNavigation);
  else if (mobileQuery.addListener) mobileQuery.addListener(resetNavigation);
  renderHeader(); renderFooter();
  try { await DB.init(); } catch (e) { console.error("Database start-up failed", e); }
  const banner = $("#demo-banner");
  if (DB.mode === "demo") { banner.textContent = "Demo mode: the member portal and dashboard are using sample data stored only in this browser."; banner.hidden = false; }
  DB.onChange(() => { renderHeader(); renderFooter(); const p = currentRoute.page; if (p === "portal" || p === "admin" || p === "login" || p === "register" || p === "reset-password" || p === "give" || p === "") render(true); });
  initChatbot();
  render(true);
})();
