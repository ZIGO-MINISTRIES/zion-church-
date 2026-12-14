/* Zion Miracle Harvest Church | ZIGO Ministries — church administration dashboard (Phase 3).
   Ministry leaders see the pastoral modules; pastors and administrators see everything. The database enforces the same rules. */
const ADMIN = [
  ["dashboard", "Dashboard", "grid", "Overview", false],
  ["visitors", "Visitors and follow-up", "users", "People", false],
  ["attendance", "Attendance", "check", "People", false],
  ["members", "Members", "user", "People", true],
  ["registrations", "Pending registrations", "users", "People", true],
  ["roles", "Roles and access", "id", "People", true],
  ["volunteers", "Volunteers", "gift", "People", false],
  ["requests", "Requests inbox", "chat", "Care", false],
  ["prayers", "Prayer requests", "heart", "Care", false],
  ["testimonies", "Testimonies", "book", "Care", false],
  ["events", "Events", "calendar", "Programs", false],
  ["announcements", "Announcements", "bell", "Programs", true],
  ["notify", "Send notifications", "bell", "Programs", true],
  ["sermons", "Sermon uploads", "video", "Media", true],
  ["media", "Media library", "video", "Media", true],
  ["ministries", "Ministries", "users", "Ministry", true],
  ["cells", "Andrews cell groups", "users", "Ministry", false],
  ["ministry_members", "Ministry members", "users", "Ministry", false],
  ["outreach", "Outreach reports", "map", "Ministry", false],
  ["reports", "Monthly reports", "book", "Ministry", false],
  ["donations", "Donations", "gift", "Finance", true],
  ["transparency", "Transparency and projects", "book", "Finance", true]
];

function adminPage(sub) {
  if (!CONFIG.features.admin || DB.mode === "none") return backendNeeded("Church administration");
  if (!DB.user) { returnTo = "#admin" + (sub ? "/" + sub : ""); setTimeout(() => { if (/^#(portal|admin)/.test(location.hash)) location.hash = "#login"; }, 0); return h("div", { class: "container section" }, h("p", null, "Please log in…")); }
  if (!DB.profile || DB.profile.status !== "active" || !DB.isStaff()) return h("div", { class: "container section" }, h("div", { class: "card center-card" }, h("span", { class: "eyebrow" }, "Restricted"), h("h1", null, "Church team only"), h("p", null, "The administration dashboard is for pastors, administrators and ministry leaders. If you should have access, please ask an administrator to update your role."), h("div", { class: "cta-row" }, h("a", { class: "btn primary", href: "#portal" }, "Go to my portal"))));
  const cur = ADMIN.find((x) => x[0] === sub) || ADMIN[0];
  const me = DB.profile;
  const groups = [...new Set(ADMIN.map((x) => x[3]))];
  const side = h("nav", { class: "app-side", "aria-label": "Administration" }, h("div", { class: "who" }, h("b", null, me.full_name), h("small", null, cap(me.role) + " · " + me.member_no)),
    groups.map((g) => [h("h4", null, g), ADMIN.filter((x) => x[3] === g && (!x[4] || DB.isAdmin()) &&
(x[0] !== "roles" || me.role === "admin") &&
(x[0] !== "registrations" || canReviewRegistrations())).map(([id, label, ico]) => h("a", { href: "#admin/" + id, "aria-current": id === cur[0] ? "page" : null }, icon(ico, 18), label))]),
    h("h4", null, "Account"), h("a", { href: "#portal" }, icon("user", 18), "My member portal"));
  const main = h("div", { class: "app-main" }, h("h1", null, cur[1]));
 if ((cur[4] && !DB.isAdmin()) || (cur[0] === "roles" && me.role !== "admin") || (cur[0] === "registrations" && !canReviewRegistrations())) main.append(h("div", { class: "card pastel-butter" }, h("h3", null, "Restricted access"), h("p", null, "Your role (" + cap(me.role) + ") cannot open this section.")));
  else main.append(ADMIN_VIEWS[cur[0]]());
  side.id = "admin-section-navigation";
  const toggle = h("button", { class: "btn ghost admin-nav-toggle", type: "button", "aria-controls": side.id, "aria-expanded": "false" }, "Administration menu");
  const shell = h("div", { class: "container app-shell admin-responsive-shell" }, toggle, side, main);
  toggle.addEventListener("click", () => {
    const open = shell.classList.toggle("admin-nav-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close administration menu" : "Administration menu";
  });
  return shell;
}

/* ---------- helpers ---------- */
function barChart(items, fmt) {
  const max = Math.max(1, ...items.map((x) => x[1]));
  return h("div", { class: "bars" }, items.length ? items.map(([l, v]) => h("div", { class: "bar-row" }, h("span", null, l), h("div", { class: "track" }, h("i", { style: { width: Math.round(v / max * 100) + "%" } })), h("b", null, fmt ? fmt(v) : v))) : h("p", { class: "muted" }, "No data yet."));
}
const statGrid = (list) => h("div", { class: "stat-grid" }, list.map(([n, l]) => h("div", { class: "stat" }, h("b", null, n), h("span", null, l))));
const weekStart = (iso) => { const d = new Date(String(iso).slice(0, 10) + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() - d.getUTCDay()); return d.toISOString().slice(0, 10); };
const waNumber = (p) => { const d = String(p || "").replace(/\D/g, ""); return d.length === 10 ? "91" + d : d; };
function recordModal(key, row, defaults, onSaved, title, onClosed) {
  let saving = false;
  const actor = DB.user?.id;
  const save = h("button", { class: "btn primary", type: "submit" }, "Save");
  const res = RES[key];
  const visible = res.fields.filter((d) => !d.hidden);
  const form = buildForm(visible, row || defaults || {});
  const err = h("p", { class: "note bad-text", role: "alert" });
  const m = modal({ canClose: () => !saving, onClose: onClosed, title: title || ((row ? "Edit " : "Add ") + res.singular.toLowerCase()), wide: visible.length > 6, body: h("form", { novalidate: true, onsubmit: async (e) => {
    e.preventDefault(); if (saving) return; err.textContent = "";
    if (DB.user?.id !== actor || !DB.accountAccess?.access_allowed) { err.textContent = "Session changed. Reopen the form."; return; }
    if (!form.validate()) { err.textContent = "Please fill in the highlighted fields."; return; }
    saving = true; save.disabled = true;
    try { const vals = Object.assign({}, defaults || {}, form.values()); if (row) await DB.update(key, row.id, vals); else await DB.insert(key, vals); saving = false; m.close(); toast("Saved", "ok"); if (onSaved) onSaved(); }
    catch (ex) { err.textContent = ex.message || "Could not save"; }
    finally { saving = false; save.disabled = false; }
  } }, form.el, err, h("div", { class: "row end" }, h("button", { class: "btn ghost", type: "button", onclick: () => m.close() }, "Cancel"), save)) });
}
function askText(title, label, okLabel) {
  return new Promise((resolve) => {
    const ta = h("textarea", { rows: 4, maxLength: 1500 });
    let done = false;
    const m = modal({ title, onClose: () => { if (!done) resolve(null); }, body: h("form", { onsubmit: (e) => { e.preventDefault(); done = true; m.close(); resolve(ta.value.trim()); } }, plainField(label, ta), h("div", { class: "row end" }, h("button", { class: "btn ghost", type: "button", onclick: () => m.close() }, "Cancel"), h("button", { class: "btn primary", type: "submit" }, okLabel || "Save"))) });
  });
}
const setStatus = (key, status) => async (r, reload) => { await DB.update(key, r.id, { status }); toast("Updated", "ok"); reload(); };

/* ---------- visitor pipeline ---------- */
function followupModal(v, onChange) {
  const list = h("div"), ta = h("textarea", { rows: 3, maxLength: 1500, placeholder: "e.g. Called Ravi, he will come again on Sunday." });
  async function load() {
    const rows = await safeList("followups", { filter: { visitor_id: v.id }, order: ["created_at", false] });
    clear(list); list.append(rows.length ? rows.map((r) => h("div", { class: "list-row" }, h("div", null, h("b", null, r.note), h("small", null, fmtDateTime(r.created_at) + (r.by_name ? " · " + r.by_name : ""))))) : h("p", { class: "muted" }, "No follow-up notes yet."));
  }
  modal({ title: "Follow-up: " + v.name, wide: true, body: h("div", { class: "stack" }, h("div", { class: "row" }, v.phone ? h("a", { class: "btn soft sm", href: "tel:" + v.phone.replace(/\s/g, "") }, icon("phone", 14), v.phone) : null, v.phone ? h("a", { class: "btn soft sm", href: "https://wa.me/" + waNumber(v.phone), target: "_blank", rel: "noopener noreferrer" }, "WhatsApp") : null), list, plainField("Add a note", ta),
    h("div", { class: "row end" }, h("button", { class: "btn primary", type: "button", onclick: async () => { if (!ta.value.trim()) return; await DB.insert("followups", { visitor_id: v.id, note: ta.value.trim(), by_name: DB.profile.full_name }); ta.value = ""; toast("Note added", "ok"); load(); if (onChange) onChange(); } }, "Add note"))) });
  load();
}
function pipeline() {
  const root = h("div");
  async function load() {
    const rows = await safeList("visitors", { order: ["created_at", false] });
    clear(root);
    root.append(h("div", { class: "toolbar" }, h("span", { class: "muted" }, rows.length + " visitors"), h("span", { class: "grow" }), h("button", { class: "btn primary sm", type: "button", onclick: () => recordModal("visitors", null, { first_visit: todayIST(), status: "new" }, load) }, icon("plus", 14), "Register a visitor")));
    const cols = h("div", { class: "columns" });
    YN.forEach((st) => {
      const list = rows.filter((r) => r.status === st);
      cols.append(h("div", { class: "col-box" }, h("h4", null, cap(st), h("span", { class: "badge " + toneOf(st) }, list.length)),
        list.length ? list.map((v) => h("div", { class: "mini" }, h("b", null, v.name), h("span", { class: "muted small" }, [v.location, v.first_visit ? "First visit " + fmtDate(v.first_visit) : "", v.how_heard].filter(Boolean).join(" · ")),
          v.notes ? h("p", { class: "small", style: { margin: "6px 0 0" } }, v.notes) : null,
          h("div", { class: "row" }, h("select", { "aria-label": "Move " + v.name, style: { width: "auto", minHeight: "36px", padding: "4px 8px" }, onchange: async (e) => { await DB.update("visitors", v.id, { status: e.target.value }); load(); } }, YN.map((x) => h("option", { value: x, selected: x === v.status }, cap(x)))), h("button", { class: "btn soft sm", type: "button", onclick: () => followupModal(v, load) }, "Notes"), v.phone ? h("a", { class: "icon-btn", href: "tel:" + v.phone.replace(/\s/g, ""), "aria-label": "Call " + v.name }, icon("phone", 16)) : null))) : h("p", { class: "muted small" }, "Nobody here.")));
    });
    root.append(cols);
  }
  load();
  return root;
}

/* ---------- attendance marking ---------- */
function leaderAttendancePanel() {
  const root = h("div", {class:"stack"}, h("p", null, "Loading assigned ministries…"));
  const actor = DB.user.id;
  (async () => {
    try {
      const assignments = await DB.list("ministry_members", {filter:{profile_id:actor,role:"leader"}});
      const ministries = (await DB.list("ministries", {filter:{active:true}})).filter(m=>assignments.some(a=>a.ministry_slug===m.slug));
      clear(root);
      if (!ministries.length) { root.append(h("p",null,"No active ministry assignments.")); return; }
      const ministry = h("select",null,ministries.map(m=>h("option",{value:m.slug},m.name)));
      const number = h("input",{type:"text",placeholder:"Member number"});
      const guest = h("input",{type:"text",placeholder:"Guest name"});
      const service = h("input",{type:"text",value:"Ministry meeting",required:true});
      const locationInput = h("select",null,D.churchList.map(x=>h("option",{value:x},x)));
      const status = h("p",{role:"status"});
      const save = h("button",{type:"submit",class:"btn primary"},"Record attendance");
      root.append(h("form",{class:"card stack",onsubmit:async e=>{
        e.preventDefault(); if(save.disabled || DB.user?.id!==actor || DB.role()!=="leader") return;
        const n=number.value.trim(), g=guest.value.trim(), slug=ministry.value, svc=service.value.trim(), loc=locationInput.value;
        if ((!n&&!g)||(n&&g)||!svc) {status.textContent="Enter either a member number or guest name, and a service.";return;}
        save.disabled=true;
        try {
          const roster=n?await DB.getMinistryMemberNames(slug):[];
          const person=n?roster.find(x=>String(x.member_no).toUpperCase()===n.toUpperCase()):null;
          if(n&&!person) throw new Error("Member not found in assigned ministry roster.");
          if(DB.user?.id!==actor || DB.role()!=="leader") throw new Error("Session changed.");
          await DB.insert("attendance",{profile_id:person?.profile_id||null,guest_name:g||null,ministry_slug:slug,service_date:todayIST(),service:svc,location:loc,marked_by:DB.profile.full_name});
          status.textContent="Attendance recorded."; number.value=guest.value="";
        } catch(err){status.textContent=err.message||"Could not record attendance.";} finally{save.disabled=false;}
      }},h("p",null,"Record attendance for your assigned ministry today. Attendance history and export are restricted."),plainField("Ministry",ministry),plainField("Member number",number),plainField("Guest name",guest),plainField("Service",service),plainField("Location",locationInput),save,status));
    } catch (_) {root.replaceChildren(h("p",null,"Could not load assigned ministries."));}
  })(); return root;
}
function attendancePanel() {
  if (DB.role() === "leader") return leaderAttendancePanel();
  const root = h("div", { class: "stack" });
  const date = h("input", { type: "date", value: todayIST(), max: todayIST() });
  const svc = h("select", null, D.schedule.map((s) => h("option", { value: t(s.nameKey) + "|" + (s.online ? "Online" : D.locations[s.loc].name) }, t(s.nameKey) + " · " + t("day." + s.day))), h("option", { value: "Special service|" }, "Special service"));
  const num = h("input", { type: "text", placeholder: "Member number or scanned code (e.g. ZMHC-000101)", autocomplete: "off", "aria-label": "Member number" });
  const guest = h("input", { type: "text", placeholder: "Guest name", maxLength: 120, "aria-label": "Guest name" });
  const msg = h("p", { class: "note", role: "status" });
  const recent = h("div"), summary = h("div"), table = h("div");
  const parts = () => svc.value.split("|");
  async function mark(row, label) {
    if (date.value !== todayIST()) { msg.textContent = "Only today’s attendance can be recorded."; return; }
    const [service, location] = parts();
    const ex = await safeList("attendance", { filter: { service_date: date.value, service, cell_group_id:null, ministry_slug:null } });
    if (row.profile_id && ex.some((x) => x.profile_id === row.profile_id && x.location === location && !x.ministry_slug)) { msg.textContent = label + " is already marked present."; msg.className = "note"; return; }
    await DB.insert("attendance", Object.assign({ service_date: date.value, service, location, marked_by: DB.profile.full_name, guest_name: null, profile_id: null }, row));
    msg.textContent = label + " marked present."; msg.className = "note"; toast("Marked present", "ok"); refresh(); attendanceTable.reload();
  }
  async function markMember() {
    const code = num.value.trim().toUpperCase().replace(/^ZMHC\|/, "");
    if (!code) return;
    const p = (await safeList("profiles", { filter: { member_no: code } }))[0];
    if (!p) { msg.textContent = "No member found with number " + code + "."; msg.className = "note bad-text"; return; }
    try { await mark({ profile_id: p.id }, p.full_name); num.value = ""; num.focus(); } catch (e) { msg.textContent = e.message; msg.className = "note bad-text"; }
  }
  async function refresh() {
    let rows;
    try { rows = await DB.list("attendance", { filter:{cell_group_id:null}, order: ["service_date", false], limit: 400 }); } catch (_) { recent.replaceChildren(h("p", null, "Attendance summary unavailable.")); summary.replaceChildren(); return; }
    const names = Object.fromEntries((await safeList("profiles", {})).map((p) => [p.id, p.full_name]));
    clear(recent);
    const todays = rows.filter((r) => r.service_date === date.value);
    recent.append(h("h4", null, "Marked on " + fmtDate(date.value) + " (" + todays.length + ")"), todays.length ? h("div", { class: "list-card" }, todays.slice(0, 12).map((r) => h("div", { class: "list-row" }, h("div", null, h("b", null, names[r.profile_id] || r.guest_name || "Guest"), h("small", null, r.service)), h("small", null, r.marked_by || "")))) : h("p", { class: "muted" }, "Nobody marked yet."));
    const wk = {};
    rows.forEach((r) => { const k = weekStart(r.service_date); wk[k] = (wk[k] || 0) + 1; });
    clear(summary); summary.append(h("h4", null, "Attendance by week"), barChart(Object.entries(wk).sort().slice(-8).map(([k, v]) => ["Week of " + fmtDate(k).replace(/, \d{4}/, ""), v])));
  }
  num.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); markMember(); } });
  date.addEventListener("change", refresh);
  const attendanceTable = crud("attendance", { filter:{cell_group_id:null}, cols: ["service_date", "service", "location", "profile_id", "guest_name"], afterSave: refresh, canEdit: r => r.service_date === todayIST(), canDelete: r => r.service_date === todayIST() });
  root.append(h("div", { class: "card pastel-mint" }, h("h3", null, "Mark attendance"), h("div", { class: "form-grid" }, plainField("Date", date), plainField("Service", svc)),
    h("div", { class: "row" }, h("div", { class: "grow" }, num), h("button", { class: "btn primary", type: "button", onclick: markMember }, icon("check", 16), "Mark present")),
    h("p", { class: "help" }, "Type the member number, or use a barcode scanner on the member's digital ID QR code, then press Enter."),
    h("div", { class: "row", style: { marginTop: "10px" } }, h("div", { class: "grow" }, guest), h("button", { class: "btn soft", type: "button", onclick: async () => { if (!guest.value.trim()) return; try { await mark({ guest_name: guest.value.trim() }, guest.value.trim()); guest.value = ""; } catch (e) { msg.textContent = e.message; } } }, "Add guest")), msg),
    h("div", { class: "grid g2" }, h("div", { class: "card" }, recent), h("div", { class: "card" }, summary)), h("h3", null, "All attendance records"), attendanceTable);
  refresh();
  return root;
}

/* ---------- finance ---------- */
function donationsView() {
  return lazy(async () => {
    const rows = await safeList("donations", { order: ["donated_on", false] });
    const paid = rows.filter((r) => r.status === "paid");
    const ym = todayIST().slice(0, 7);
    const sum = (a) => a.reduce((n, r) => n + Number(r.amount), 0);
    const byFund = D.funds.map((fd) => [fd.label, sum(paid.filter((r) => r.fund === fd.id))]);
    const months = {};
    paid.forEach((r) => { const k = String(r.donated_on).slice(0, 7); months[k] = (months[k] || 0) + Number(r.amount); });
    const root = h("div", { class: "stack" });
    root.append(statGrid([[money(sum(paid)), "Total received"], [money(sum(paid.filter((r) => String(r.donated_on).slice(0, 7) === ym))), "This month"], [paid.length, "Gifts received"], [money(paid.length ? Math.round(sum(paid) / paid.length) : 0), "Average gift"]]),
      h("div", { class: "grid g2" }, h("div", { class: "card" }, h("h3", null, "By fund"), barChart(byFund, money)), h("div", { class: "card" }, h("h3", null, "By month"), barChart(Object.entries(months).sort().slice(-6).map(([k, v]) => [MONTHS[Number(k.slice(5)) - 1] + " " + k.slice(0, 4), v]), money))),
      h("div", { class: "card pastel-butter" }, h("p", { class: "small", style: { margin: 0 } }, "Online gifts through Razorpay are recorded automatically when Razorpay confirms the payment. Use “Add donation” for cash, UPI and bank gifts. Receipt numbers are assigned automatically to paid gifts.")),
      crud("donations", { actions: [{ label: "Receipt", show: (r) => r.status === "paid", fn: async (r) => printReceipt(r) }, { label: "Mark paid", show: (r) => r.status !== "paid", fn: async (r, reload) => { await DB.update("donations", r.id, { status: "paid" }); reload(); } }] }));
    return root;
  });
}

/* ---------- notifications and greetings ---------- */
async function sendGreetings() {
  const profs = (await safeList("profiles", { filter: { status: "active" } }));
  const today = todayIST().slice(5), notes = await safeList("notifications", { order: ["created_at", false], limit: 500 });
  const sentToday = new Set(notes.filter((n) => String(n.created_at).slice(0, 10) === new Date().toISOString().slice(0, 10)).map((n) => n.profile_id + "|" + n.title));
  const rows = [];
  profs.forEach((p) => {
    const first = p.full_name.split(" ")[0];
    if (p.dob && p.dob.slice(5) === today) rows.push({ profile_id: p.id, title: "Happy birthday, " + first + "!", body: "Zion Miracle Harvest Church is praying that this new year of your life is full of God's goodness.", is_read: false });
    if (p.anniversary && p.anniversary.slice(5) === today) rows.push({ profile_id: p.id, title: "Happy anniversary, " + first + "!", body: "May the Lord continue to bless your marriage and home.", is_read: false });
  });
  const fresh = rows.filter((r) => !sentToday.has(r.profile_id + "|" + r.title));
  if (fresh.length) await DB.insert("notifications", fresh);
  return fresh.length;
}
function notifyView() {
  const root = h("div", { class: "stack" });
  const who = h("select", { "aria-label": "Who should receive it?" }, h("option", { value: "all" }, "All active members"), h("option", { value: "leaders" }, "Ministry leaders and pastors only"), h("option", { value: "one" }, "One member…"));
  const one = h("select", { hidden: true, "aria-label": "Choose a member" });
  refOptions("profiles").then((opts) => opts.forEach(([v, l]) => one.append(h("option", { value: v }, l))));
  who.addEventListener("change", () => { one.hidden = who.value !== "one"; });
  const title = h("input", { type: "text", maxLength: 120 }), body = h("textarea", { rows: 4, maxLength: 1000 });
  const msg = h("p", { class: "note", role: "status" });
  const list = h("div");
  const reload = () => { clear(list); list.append(crud("notifications", { canAdd: false, canEdit: false })); };
  root.append(h("div", { class: "card form-card" }, h("h3", null, "Send a notification"), h("p", { class: "muted" }, "Members see it in their portal under Notifications."), plainField("Send to", h("div", null, who, h("div", { style: { height: "8px" } }), one)), plainField("Title *", title), plainField("Message", body),
    h("div", { class: "row end" }, h("button", { class: "btn soft", type: "button", onclick: async () => { try { const n = await sendGreetings(); toast(n ? n + " greeting(s) sent" : "No new birthdays or anniversaries today", n ? "ok" : ""); reload(); } catch (e) { toast(e.message, "bad"); } } }, "Send today's birthday and anniversary greetings"), h("button", { class: "btn primary", type: "button", onclick: async () => {
      msg.textContent = ""; if (!title.value.trim()) { msg.textContent = "Please add a title."; msg.className = "note bad-text"; return; }
      try {
        let targets;
        if (who.value === "one") { if (!one.value) { msg.textContent = "Choose a member."; msg.className = "note bad-text"; return; } targets = [one.value]; }
        else { const profs = await safeList("profiles", { filter: who.value === "leaders" ? { status: "active", role: ["leader", "admin", "pastor"] } : { status: "active" } }); targets = profs.map((p) => p.id); }
        if (!targets.length) { msg.textContent = "There is nobody to send to."; msg.className = "note bad-text"; return; }
        await DB.insert("notifications", targets.map((id) => ({ profile_id: id, title: title.value.trim(), body: body.value.trim(), is_read: false })));
        toast("Sent to " + targets.length + (targets.length === 1 ? " member" : " members"), "ok"); title.value = ""; body.value = ""; reload();
      } catch (e) { msg.textContent = e.message || "Could not send."; msg.className = "note bad-text"; }
    } }, "Send"))), msg, h("h3", null, "Sent notifications"), list);
  reload();
  return root;
}

/* ---------- roles ---------- */
function rolesView() {
  return lazy(async () => {
    const rows = await safeList("profiles", { order: ["full_name", true] });
    const root = h("div", { class: "stack" });
       root.append(
      h("div", { class: "card pastel-lav" },
        h("h3", null, "What each role can do"),
        h("ul", { class: "blk-list" },
          h("li", null,
            h("b", null, "Member: "),
            "View their own ministry assignments and use their member portal."),
          h("li", null,
            h("b", null, "Ministry leader: "),
            "Manage ordinary members within their assigned ministries."),
          h("li", null,
            h("b", null, "Administrator: "),
            "Full ministry management, role management and leader assignments."),
          h("li", null,
            h("b", null, "Pastor: "),
            "Create and edit ministries and manage ordinary ministry members. Cannot change user roles, assign ministry leaders or delete ministries.")
        )
      )
    );   
     const tbl = h("div", { class: "tbl-wrap" });
    const draw = (q) => {
      clear(tbl);
      const r = rows.filter((p) => !q || (p.full_name + " " + p.member_no + " " + p.email).toLowerCase().includes(q));
      tbl.append(h("table", { class: "tbl" }, h("thead", null, h("tr", null, ["Member", "Number", "Email", "Role"].map((x) => h("th", { scope: "col" }, x)))), h("tbody", null, r.map((p) => h("tr", null, h("td", { "data-label": "Member" }, p.full_name), h("td", { "data-label": "Number" }, p.member_no), h("td", { "data-label": "Email" }, p.email || "—"),
        h("td", { "data-label": "Role" }, h("select", { "aria-label": "Role for " + p.full_name, style: { width: "auto" }, onchange: async (e) => {
          const nv = e.target.value;
          if (p.id === DB.user.id && !(await confirmBox("You are changing your own role. You may lose access to this dashboard. Continue?", "Change"))) { e.target.value = p.role; return; }
          try { await DB.update("profiles", p.id, { role: nv }); p.role = nv; toast("Role updated", "ok"); } catch (err) { toast(err.message || "Could not change the role", "bad"); e.target.value = p.role; }
        } }, ["member", "leader", "admin", "pastor"].map((x) => h("option", { value: x, selected: x === p.role }, cap(x))))))))));
    };
    const q = h("input", { type: "search", placeholder: "Search members…", "aria-label": "Search members", oninput: debounce((e) => draw(e.target.value.toLowerCase()), 120) });
    root.append(h("div", { class: "search-box" }, icon("search", 16), q), tbl);
    draw("");
    return root;
  });
}

/* ---------- dashboard ---------- */
function dashboardView() {
  return lazy(async () => {
    const admin = DB.isAdmin();
    const [profs, vis, att, pr, tes, req, don, evs] = await Promise.all([
      safeList("profiles", {}), safeList("visitors", { order: ["created_at", false] }), DB.role() === "leader" ? Promise.resolve([]) : safeList("attendance", {filter:{cell_group_id:null}}), safeList("prayer_requests", { order: ["created_at", false] }),
      safeList("testimonies", { order: ["created_at", false] }), safeList("requests", { order: ["created_at", false] }), admin ? safeList("donations", {}) : Promise.resolve([]), safeList("events", { order: ["starts_at", true] })]);
    const ym = todayIST().slice(0, 7), cutoff = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    const pendPr = pr.filter((x) => x.status === "pending"), pendTe = tes.filter((x) => x.status === "pending"), newReq = req.filter((x) => x.status === "new");
    const needFollow = vis.filter((v) => v.status === "new");
    const giving = don.filter((d) => d.status === "paid" && String(d.donated_on).slice(0, 7) === ym).reduce((n, d) => n + Number(d.amount), 0);
    const root = h("div", { class: "stack" });
    root.append(statGrid([[profs.filter((p) => p.status === "active").length, "Active members"], [vis.filter((v) => (v.first_visit || "") >= cutoff).length, "New visitors (30 days)"], [needFollow.length, "Need follow-up"], [DB.role() === "leader" ? "Restricted" : att.filter((a) => String(a.service_date).slice(0, 7) === ym).length, "Attendance this month"],
      [pendPr.length, "Prayer requests to review"], [pendTe.length, "Testimonies to approve"], [newReq.length, "New requests"]].concat(admin ? [[money(giving), "Given this month"]] : [])));
    const wk = {};
    att.forEach((r) => { const k = weekStart(r.service_date); wk[k] = (wk[k] || 0) + 1; });
    const stat = {}; vis.forEach((v) => { stat[v.status] = (stat[v.status] || 0) + 1; });
    root.append(h("div", { class: "grid g2" }, h("div", { class: "card" }, h("h3", null, "Attendance, last weeks"), DB.role() === "leader" ? h("p",null,"Attendance reports restricted.") : barChart(Object.entries(wk).sort().slice(-6).map(([k, v]) => [fmtDate(k).replace(/, \d{4}/, ""), v]))), h("div", { class: "card" }, h("h3", null, "Visitor follow-up"), barChart(YN.map((s) => [cap(s), stat[s] || 0])))));
    const approveRow = (key, r, label, field) => h("div", { class: "list-row" }, h("div", null, h("b", null, label), h("small", null, String(r[field]).slice(0, 110))), h("div", { class: "row" },
      h("button", { class: "btn primary sm", type: "button", onclick: async (e) => { await DB.update(key, r.id, { status: "approved" }); e.target.closest(".list-row").remove(); toast("Approved", "ok"); } }, "Approve"),
      h("button", { class: "btn ghost sm", type: "button", onclick: async (e) => { await DB.update(key, r.id, { status: "rejected" }); e.target.closest(".list-row").remove(); } }, "Reject")));
    root.append(h("div", { class: "grid g2" },
      h("div", { class: "card" }, h("h3", null, "Waiting for review"), pendPr.length + pendTe.length ? [pendPr.slice(0, 4).map((r) => approveRow("prayer_requests", r, "Prayer · " + (r.name || "Anonymous"), "request")), pendTe.slice(0, 4).map((r) => approveRow("testimonies", r, "Testimony · " + (r.name || "Anonymous"), "text"))] : h("p", { class: "muted" }, "All caught up."), h("div", { class: "cta-row" }, h("a", { class: "btn soft sm", href: "#admin/prayers" }, "All prayer requests"), h("a", { class: "btn soft sm", href: "#admin/testimonies" }, "All testimonies"))),
      h("div", { class: "card" }, h("h3", null, "Visitors to follow up"), needFollow.length ? needFollow.slice(0, 6).map((v) => h("div", { class: "list-row" }, h("div", null, h("b", null, v.name), h("small", null, (v.first_visit ? fmtDate(v.first_visit) + " · " : "") + (v.location || ""))), h("button", { class: "btn soft sm", type: "button", onclick: () => followupModal(v) }, "Follow up"))) : h("p", { class: "muted" }, "No new visitors waiting."), h("div", { class: "cta-row" }, h("a", { class: "btn soft sm", href: "#admin/visitors" }, "Open pipeline")))));
    const cel = [];
    profs.filter((p) => p.status === "active").forEach((p) => { [["dob", "Birthday"], ["anniversary", "Wedding anniversary"]].forEach(([k, lab]) => { if (p[k]) { const d = daysUntil(Number(p[k].slice(5, 7)), Number(p[k].slice(8, 10))); if (d <= 7) cel.push({ full_name: p.full_name, kind: lab, in: d, day: Number(p[k].slice(8, 10)), month: Number(p[k].slice(5, 7)) }); } }); });
    cel.sort((a, b) => a.in - b.in);
    const up = evs.filter((e) => new Date(e.starts_at) > new Date()).slice(0, 4);
    root.append(h("div", { class: "grid g2" }, h("div", { class: "card pastel-rose" }, h("h3", null, "Birthdays and anniversaries this week"), cel.length ? cel.map((c) => h("div", { class: "list-row" }, h("div", null, h("b", null, c.full_name), h("small", null, c.kind + " · " + (c.in === 0 ? "Today" : c.in === 1 ? "Tomorrow" : "In " + c.in + " days"))))) : h("p", null, "None this week.")),
      h("div", { class: "card pastel-sky" }, h("h3", null, "Upcoming events"), up.length ? up.map((e) => h("div", { class: "list-row" }, h("div", null, h("b", null, e.title), h("small", null, fmtDateTime(e.starts_at))))) : h("p", null, "No events scheduled."), h("div", { class: "cta-row" }, h("a", { class: "btn soft sm", href: "#admin/events" }, "Manage events")))));
    return root;
  });
}

/* ---------- module registry ---------- */
const eventActions = [{ label: "Registrations", fn: async (e) => {
  const rows = await safeList("event_registrations", { filter: { event_id: e.id }, order: ["created_at", true] });
  modal({ title: "Registered for " + e.title + " (" + rows.length + ")", wide: true, body: h("div", null, rows.length ? h("div", { class: "list-card" }, rows.map((r) => h("div", { class: "list-row" }, h("div", null, h("b", null, r.name), h("small", null, r.phone || "")), h("small", null, fmtDate(r.created_at))))) : h("p", { class: "muted" }, "Nobody has registered yet."),
    rows.length ? h("div", { class: "row end" }, h("button", { class: "btn soft sm", type: "button", onclick: () => saveFile("registrations-" + e.id + ".csv", toCSV(rows, [{ k: "name", l: "Name" }, { k: "phone", l: "Phone" }, { k: "created_at", l: "Registered" }]), "text/csv") }, "Export CSV")) : null) });
} }];
function ministryContactControl(slug) {
  const output = h('span', {class:'small', 'aria-live':'polite'});
  const button = h('button', {class:'btn soft sm', type:'button', onclick:async () => {
    if (output.textContent) { output.textContent = ''; button.textContent = 'View leader contact'; return; }
    button.disabled = true;
    try {
      const phone = await DB.getMinistryLeaderPhone(slug);
      output.textContent = phone || 'No contact number recorded.';
    } catch (e) { output.textContent = 'Contact unavailable or access denied.'; }
    finally { button.disabled = false; button.textContent = 'Hide contact'; }
  }}, 'View leader contact');
  return h('div', {class:'row'}, button, output);
}

function leaderMinistryMembersView() {
  const root = h('div', {class:'stack'}, h('p', null, 'Loading assigned ministries…'));
  async function load() {
    try {
      const assignments = await DB.list('ministry_members', {filter:{profile_id:DB.user.id, role:'leader'}});
      const ministries = await DB.list('ministries', {filter:{active:true}});
      const allowed = ministries.filter(m => assignments.some(a => a.ministry_slug === m.slug));
      root.replaceChildren();
      if (!allowed.length) { root.append(h('p', null, 'No active ministry leader assignments.')); return; }
      for (const m of allowed) {
        const panel = h('div', {class:'card stack'});
        root.append(panel);
        async function refresh() {
          panel.replaceChildren(h('h3', null, m.name), h('p', null, 'Loading roster…'));
          try {
            const [names, memberships] = await Promise.all([DB.getMinistryMemberNames(m.slug), DB.list('ministry_members', {filter:{ministry_slug:m.slug}})]);
            const number = h('input', {type:'text', placeholder:'Membership number', 'aria-label':'Membership number'});
            const result = h('div');
            const search = h('button', {class:'btn primary', type:'button', onclick:async () => {
              result.replaceChildren();
              if (!number.value.trim()) return;
              search.disabled = true;
              try {
                const matches = await DB.lookupMinistryMember(m.slug, number.value);
                const person = matches[0];
                if (!person) { result.textContent = 'No eligible member found.'; return; }
                if (memberships.some(a => a.profile_id === person.profile_id)) { result.textContent = 'Already assigned to this ministry.'; return; }
                const add = h('button', {class:'btn soft', type:'button', onclick:async () => {
                  add.disabled = true;
                  try { await DB.insert('ministry_members', {ministry_slug:m.slug, profile_id:person.profile_id, role:'member'}); await refresh(); }
                  catch(e) { toast(e.message, 'bad'); add.disabled = false; }
                }}, 'Add member');
                result.append(h('p', null, person.full_name + ' · ' + person.member_no), add);
              } catch(e) { result.textContent = e.message; } finally { search.disabled = false; }
            }}, 'Find member');
            panel.replaceChildren(h('h3', null, m.name), ministryContactControl(m.slug), h('div', {class:'row'}, number, search), result);
            for (const person of names) {
              const record = memberships.find(a => a.profile_id === person.profile_id && a.role === 'member');
              const remove = record && person.ministry_role === 'member' ? h('button', {class:'btn ghost sm', type:'button', onclick:async () => {
                if (!(await confirmBox('Remove this member from ' + m.name + '?', 'Remove'))) return;
                remove.disabled = true;
                try {
                  await DB.remove('ministry_members', record.id);
                  const remaining = await DB.list('ministry_members', {filter:{id:record.id}});
                  if (remaining.length) throw new Error('Removal was not confirmed.');
                  await refresh();
                } catch(e) { toast(e.message, 'bad'); remove.disabled = false; }
              }}, 'Remove') : null;
              panel.append(h('div', {class:'list-row'}, h('div', null, h('b', null, person.full_name), h('small', null, person.member_no + ' · ' + person.ministry_role)), remove));
            }
          } catch(e) { panel.replaceChildren(h('h3', null, m.name), h('p', null, e.message)); }
        }
        await refresh();
      }
    } catch(e) { root.replaceChildren(h('p', null, e.message)); }
  }
  load();
  return root;
}

/* ---------- secure administrator account creation ---------- */
function canCreateMemberAccount() {
  return DB.mode === "supabase" && DB.role() === "admin" &&
    DB.profile?.status === "active" && DB.accountAccess?.access_allowed === true &&
    typeof DB.accounts?.create === "function";
}
function createMemberAccountModal(onSaved) {
  if (!canCreateMemberAccount()) { toast("Administrator access required.", "bad"); return; }
  const actor = DB.user.id;
  const input = (type, maxLength) => h("input", { type, maxLength, autocomplete: "off" });
  const name = input("text", 120), email = input("email", 254), phone = input("tel", 40);
  const select = (values) => h("select", null, values.map(v => h("option", { value: v }, cap(v))));
  const church = select(D.churchList), role = select(["member", "leader", "pastor"]), gender = select(["unspecified", "male", "female"]);
  const mode = select(["automatic", "manual"]), password = input("password", 72);
  password.autocomplete = "new-password";
  const retryId = input("text", 36), requestId = input("text", 36);
  const retry = h("input", { type: "checkbox" });
  const passwordField = plainField("Temporary password", password);
  const recovery = h("div", { class: "stack" }, plainField("Existing profile ID", retryId), plainField("Creation request ID", requestId), h("p", { class: "help" }, "Use only IDs from an interrupted creation. Select the original role and gender. A recovered account may require password reissue."));
  const identity = h("div", { class: "form-grid" }, plainField("Full name", name), plainField("Email", email), plainField("Phone", phone), plainField("Church location", church));
  const credentials = h("div", { class: "stack" }, plainField("Password mode", mode), passwordField, h("p", { class: "help" }, "Manual passwords: at least 12 characters, uppercase, lowercase, number and special character; maximum 72 UTF-8 bytes."));
  const status = h("p", { role: "status", class: "note" });
  const result = h("div", { class: "stack" });
  const submit = h("button", { type: "submit", class: "btn primary" }, "Create member account");
  let busy = false, closed = false, finished = false;
  function sync() {
    identity.hidden = retry.checked; recovery.hidden = !retry.checked;
    credentials.hidden = retry.checked; passwordField.hidden = mode.value !== "manual";
    if (mode.value !== "manual" || retry.checked) password.value = "";
    submit.textContent = retry.checked ? "Resume creation" : "Create member account";
  }
  retry.addEventListener("change", sync); mode.addEventListener("change", sync); sync();
  const form = h("form", { novalidate: true, onsubmit: async e => {
    e.preventDefault();
    if (busy || finished || closed) return;
    if (!canCreateMemberAccount() || DB.user.id !== actor) { status.textContent = "Administrator session changed. Close and sign in again."; return; }
    const payload = { role: role.value, gender: gender.value };
    const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (retry.checked) {
      if (!uuid.test(retryId.value.trim()) || !uuid.test(requestId.value.trim())) { status.textContent = "Enter both valid recovery IDs."; return; }
      Object.assign(payload, { retry_profile_id: retryId.value.trim(), request_id: requestId.value.trim() });
    } else {
      if (!name.value.trim() || !email.value.trim() || !email.checkValidity()) { status.textContent = "Enter a name and valid email address."; return; }
      Object.assign(payload, { full_name: name.value.trim(), email: email.value.trim(), phone: phone.value.trim(), church_location: church.value, password_mode: mode.value });
      if (mode.value === "manual") {
        const p = password.value;
        if (Array.from(p).length < 12 || new TextEncoder().encode(p).length > 72 || !/[A-Z]/.test(p) || !/[a-z]/.test(p) || !/[0-9]/.test(p) || !/[^A-Za-z0-9\s]/.test(p)) { status.textContent = "Password does not meet the stated requirements."; return; }
        payload.temporary_password = p;
      }
    }
    busy = true; submit.disabled = true; status.textContent = "Processing account…"; password.value = "";
    try {
      const r = await DB.accounts.create(payload);
      finished = true;
      if (closed || DB.user?.id !== actor || !canCreateMemberAccount()) return;
      status.textContent = "Account creation completed.";
      clear(result);
      result.append(h("p", null, "Membership ID: " + (r.member_no || "Check member list")), h("p", null, "Email verification: " + (r.email_verification_status || "Check account status")));
      if (r.temporary_password) {
        const secret = h("input", { type: "password", readOnly: true, value: r.temporary_password, autocomplete: "off", "aria-label": "Issued temporary password" });
        const reveal = h("button", { type: "button", class: "btn soft", onclick: () => { secret.type = secret.type === "password" ? "text" : "password"; } }, "Show / hide password");
        result.append(plainField("Temporary password", secret), reveal, h("p", { class: "help" }, "Deliver privately to the member. Valid for 24 hours. Closing this window discards the displayed password."));
      } else if (r.password_reissue_required) result.append(h("p", null, "Password reissue required. Do not reuse an earlier credential."));
      if (onSaved) onSaved();
    } catch (ex) {
      if (closed) return;
      status.textContent = "Creation did not return success. Check the member list before retrying.";
      if (uuid.test(ex.profile_id || "") && uuid.test(ex.request_id || "")) {
        retry.checked = true; retryId.value = ex.profile_id; requestId.value = ex.request_id; sync();
        status.textContent += " Recovery IDs are available below; verify the original role and gender before resuming.";
      } else { finished = true; status.textContent += " Close this window and verify account status before starting another request."; }
    } finally { delete payload.temporary_password; busy = false; submit.disabled = finished; }
  } }, identity, plainField("Role", role), plainField("Gender", gender), credentials, plainField("Resume interrupted creation", retry), recovery, status, submit, result);
  modal({ title: "Add new member", wide: true, body: form, onClose: () => { closed = true; password.value = ""; result.querySelectorAll("input").forEach(el => el.value = ""); clear(result); } });
}

/* ---------- secure public registration review ---------- */
function canReviewRegistrations() {
  return DB.mode === "supabase" && !!DB.user && DB.role() === "admin" &&
    DB.profile?.status === "active" && DB.accountAccess?.access_allowed === true &&
    typeof DB.accounts?.getPending === "function" && typeof DB.accounts?.review === "function";
}
function registrationReviewView() {
  const root = h("div", { class: "stack" });
  if (!canReviewRegistrations()) {
    root.append(h("p", { role: "alert" }, "Administrator access required."));
    return root;
  }
  const actor = DB.user.id;
  const allowed = () => canReviewRegistrations() && DB.user?.id === actor;
  const status = h("p", { class: "note", role: "status", "aria-live": "polite" });
  const list = h("div", { class: "stack" });
  let busy = false;
  const refresh = h("button", { type: "button", class: "btn soft", onclick: () => load() }, "Refresh registrations");
  root.append(h("div", { class: "card" },
    h("h3", null, "Review public registrations"),
    h("p", null, "New applicants remain inactive until approved. Approval requires a verified email. Rejection keeps the account inactive and removes it from the pending queue."), refresh, status), list);
  function setBusy(value) {
    busy = value; refresh.disabled = value;
    list.querySelectorAll("button").forEach(b => { b.disabled = value || b.dataset.blocked === "true"; });
  }
  function deny() { clear(list); status.textContent = "Administrator session changed. Sign in again."; }
  async function fetchRows() {
    if (!allowed()) { deny(); return; }
    const rows = await DB.accounts.getPending();
    if (!allowed()) { deny(); return; }
    if (!Array.isArray(rows)) throw new Error("Unexpected registration response");
    clear(list);
    status.textContent = rows.length + " pending registration(s).";
    if (!rows.length) list.append(h("div", { class: "card" }, h("p", null, "No pending registrations.")));
    for (const r of rows) {
      const verified = r.email_verified === true;
      const validId = typeof r.profile_id === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(r.profile_id) && r.profile_id !== actor;
      const approve = h("button", { type: "button", class: "btn primary", onclick: () => review(r, "approve") }, "Approve");
      const reject = h("button", { type: "button", class: "btn ghost", onclick: () => review(r, "reject") }, "Reject");
      approve.dataset.blocked = String(!verified || !validId);
      reject.dataset.blocked = String(!validId);
      approve.disabled = busy || !verified || !validId; reject.disabled = busy || !validId;
      const requested = new Date(r.requested_at || "");
      list.append(h("div", { class: "card stack" },
        h("h3", null, r.full_name || "Applicant"),
        h("p", null, "Membership ID: " + (r.member_no || "—")),
        h("p", null, "Email: " + (r.email || "—")),
        h("p", null, "Phone: " + (r.phone || "—")),
        h("p", null, "Church: " + (r.church_location || "—")),
        h("p", null, "Requested: " + (Number.isNaN(requested.getTime()) ? "—" : requested.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST")),
        h("p", { class: "note" }, verified ? "Email verified" : "Email not verified — approval unavailable"),
        h("div", { class: "row end" }, reject, approve)));
    }
  }
  async function load() {
    if (busy) return;
    setBusy(true); clear(list); status.textContent = "Loading registrations…";
    try { await fetchRows(); }
    catch (_) { clear(list); status.textContent = "Unable to load registrations. Check access or refresh."; }
    finally { setBusy(false); }
  }
  async function review(r, decision) {
    if (busy || !allowed() || !r.profile_id || r.profile_id === actor || (decision === "approve" && r.email_verified !== true)) return;
    setBusy(true);
    try {
      const label = decision === "approve" ? "Approve" : "Reject";
      if (!(await confirmBox(label + " registration for " + (r.member_no || "this applicant") + "?", label))) return;
      if (!allowed()) { deny(); return; }
      status.textContent = "Submitting decision…";
      const result = await DB.accounts.review(r.profile_id, decision);
      if (!allowed()) { deny(); return; }
      if (result === false || result?.success === false) throw new Error("Decision unsuccessful");
      await fetchRows();
      if (allowed()) toast("Review submitted. Pending queue refreshed.", "ok");
    } catch (_) {
      clear(list); status.textContent = "Review could not be confirmed. Refresh the queue before retrying.";
    } finally { setBusy(false); }
  }
  load();
  return root;
}

/* ---------- administrator temporary password reissue ---------- */
function canReissueMemberPassword(r) {
  return DB.mode === "supabase" && !!DB.user && DB.role() === "admin" &&
    DB.profile?.status === "active" && DB.accountAccess?.access_allowed === true &&
    typeof DB.accounts?.reissue === "function" && !!r && r.id !== DB.user.id &&
    ["member", "leader", "pastor"].includes(r.role) && r.status === "active" &&
    r.archived_at === null && r.auth_user_id === r.id && r.must_change_password === true;
}
function reissueMemberPasswordModal(r, reload) {
  if (!canReissueMemberPassword(r)) { toast("Account is not eligible for reissue.", "bad"); return; }
  const actor = DB.user.id, target = r.id;
  const reason = h("select", null, [["forgotten", "Forgotten temporary password"], ["expired", "Expired temporary password"], ["creation_incomplete", "Interrupted account creation"], ["password_setup_incomplete", "Interrupted password setup"]].map(([value, label]) => h("option", { value }, label)));
  if (r.temporary_password_expires_at && Date.parse(r.temporary_password_expires_at) <= Date.now()) reason.value = "expired";
  const mode = h("select", null, ["automatic", "manual"].map(value => h("option", { value }, cap(value))));
  const password = h("input", { type: "password", autocomplete: "new-password", maxLength: 72 });
  const passwordField = plainField("New temporary password", password);
  const resume = h("input", { type: "checkbox" });
  const confirm = h("input", { type: "checkbox" });
  const status = h("p", { role: "status", class: "note" });
  const result = h("div", { class: "stack" });
  const submit = h("button", { type: "submit", class: "btn primary" }, "Reissue password");
  let busy = false, closed = false, finished = false, recoveryOffered = false;
  const recoveryField = plainField("Resume existing unfinished reissue (same administrator only)", resume);
  recoveryField.hidden = true;
  function sync() { passwordField.hidden = mode.value !== "manual"; if (mode.value !== "manual") password.value = ""; }
  mode.addEventListener("change", sync); sync();
  function wipe() { password.value = ""; result.querySelectorAll("input").forEach(el => el.value = ""); clear(result); }
  const form = h("form", { novalidate: true, onsubmit: async e => {
    e.preventDefault();
    if (busy || closed || finished) return;
    if (!canReissueMemberPassword(r) || DB.user.id !== actor) { status.textContent = "Administrator session changed. Sign in again."; return; }
    if (!confirm.checked || (recoveryOffered && !resume.checked)) { status.textContent = "Confirm the replacement and, if requested, recovery."; return; }
    const payload = { profile_id: target, reason: reason.value, password_mode: mode.value, resume: recoveryOffered && resume.checked };
    if (mode.value === "manual") {
      const p = password.value;
      if (Array.from(p).length < 12 || new TextEncoder().encode(p).length > 72 || !/[A-Z]/.test(p) || !/[a-z]/.test(p) || !/[0-9]/.test(p) || !/[^A-Za-z0-9\s]/.test(p)) { status.textContent = "Password does not meet the stated requirements."; return; }
      payload.temporary_password = p;
    }
    busy = true; submit.disabled = true; confirm.checked = false; password.value = ""; status.textContent = "Processing reissue… Do not close this window.";
    try {
      const response = await DB.accounts.reissue(payload);
      finished = true;
      if (closed || DB.user?.id !== actor || !canReissueMemberPassword(r)) return;
      if (response.profile_id !== target || response.status !== "completed" || typeof response.temporary_password !== "string" || !response.temporary_password) {
        status.textContent = "Unexpected response. Verify account status before any further action."; return;
      }
      status.textContent = "Temporary password reissued.";
      const secret = h("input", { type: "password", readOnly: true, value: response.temporary_password, autocomplete: "off", "aria-label": "New temporary password" });
      result.append(plainField("New temporary password", secret), h("button", { type: "button", class: "btn soft", onclick: () => { if (DB.user?.id !== actor || !canReissueMemberPassword(r)) { wipe(); return; } secret.type = secret.type === "password" ? "text" : "password"; } }, "Show / hide password"), h("p", null, "Expires: " + (response.temporary_password_expires_at ? new Date(response.temporary_password_expires_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST" : "Check account status")), h("p", { class: "help" }, "Deliver privately to the member. A fresh login is required. Closing this window discards the displayed password."));
      if (response.session_revocation_completed !== true) result.append(h("p", { class: "note" }, "Existing session revocation is not confirmed. Portal restrictions remain enforced by the server."));
      if (response.operation_lock_released !== true) result.append(h("p", { class: "note" }, "Operation lock release not confirmed. Contact the database operator before another reissue."));
      if (reload) { try { await reload(); } catch (_) { result.append(h("p", null, "Member list refresh failed. Refresh after recording the credential securely.")); } }
    } catch (ex) {
      if (closed) return;
      if (ex.reason === "recovery_confirmation_required" && !ex.manual_recovery_required) {
        recoveryOffered = true; recoveryField.hidden = false; resume.checked = false;
        status.textContent = "An unfinished reissue exists. Confirm recovery only if you initiated that operation. No automatic retry.";
      } else {
        finished = true;
        status.textContent = ex.manual_recovery_required ? "Operation requires controlled database recovery. Do not retry or remove locks yourself." : "Reissue did not return success. Verify account and operation status before retrying.";
      }
    } finally { delete payload.temporary_password; busy = false; submit.disabled = finished; }
  } }, h("p", null, (r.full_name || "Member") + " — " + (r.member_no || "")), h("p", { class: "help" }, "Replaces the previous temporary password. The server checks eligibility and issues a new 24-hour credential."), plainField("Reason", reason), plainField("Password mode", mode), passwordField, h("p", { class: "help" }, "Manual: minimum 12 characters, uppercase, lowercase, number and special character; maximum 72 UTF-8 bytes."), recoveryField, plainField("I confirm replacement of this member's temporary password", confirm), status, submit, result);
  modal({ title: "Reissue temporary password", wide: true, body: form, onClose: () => { closed = true; wipe(); } });
}

/* ---------- administrator permanent account deletion ---------- */
const accountDeletionInFlight = new Set();
function canDeleteMemberAccount(r) {
  return DB.mode === "supabase" && !!DB.user && DB.role() === "admin" &&
    DB.profile?.status === "active" && DB.accountAccess?.access_allowed === true &&
    typeof DB.accounts?.checkArchival === "function" && typeof DB.accounts?.delete === "function" &&
    !!r && r.id !== DB.user.id && ["member", "leader", "pastor"].includes(r.role) &&
    r.archived_at === null && r.auth_user_id === r.id && ["active", "inactive"].includes(r.status);
}
function deleteMemberAccountModal(r, reload) {
  if (!canDeleteMemberAccount(r)) { toast("Account is not eligible for deletion.", "bad"); return; }
  const actor = DB.user.id, target = r.id;
  const allowed = () => DB.user?.id === actor && canDeleteMemberAccount(r);
  const status = h("p", { role: "status", class: "note" }, "Checking deletion eligibility…");
  const details = h("div", { class: "stack" });
  const typed = h("input", { type: "text", autocomplete: "off", spellcheck: false, "aria-label": "Type PERMANENT_DELETE" });
  const acknowledge = h("input", { type: "checkbox" });
  const submit = h("button", { type: "submit", class: "btn danger", disabled: true }, "Permanently delete account");
  let closed = false, eligible = false, finished = false;
  const valid = x => x?.eligible === true && x.profile_id === target && x.member_no === r.member_no && x.role === r.role && x.status === r.status && ["member", "leader", "pastor"].includes(x.role);
  const sync = () => { submit.disabled = closed || finished || !eligible || !allowed() || accountDeletionInFlight.has(target) || typed.value !== "PERMANENT_DELETE" || !acknowledge.checked; };
  typed.addEventListener("input", sync); acknowledge.addEventListener("change", sync);
  const form = h("form", { onsubmit: async e => {
    e.preventDefault(); sync(); if (submit.disabled) return;
    accountDeletionInFlight.add(target); finished = true; sync();
    typed.value = ""; acknowledge.checked = false;
    status.textContent = "Rechecking eligibility before deletion…";
    let attempted = false;
    try {
      const latest = await DB.accounts.checkArchival(target);
      if (closed || !allowed() || !valid(latest)) { if (!closed) status.textContent = "Account or session changed. No deletion requested. Refresh the member list."; return; }
      attempted = true; status.textContent = "Deletion in progress. Do not repeat this operation.";
      const response = await DB.accounts.delete(target, "PERMANENT_DELETE");
      if (response?.success !== true || (response.profile_id != null && response.profile_id !== target)) throw new Error("Unexpected deletion response");
      if (!closed && allowed()) status.textContent = "Server reported successful deletion. Historical attendance is retained by the archival process.";
      if (allowed()) { toast("Account deletion reported successful", "ok"); if (reload) { try { await reload(); } catch (_) { if (!closed) status.textContent += " Member list refresh failed; refresh manually."; } } }
    } catch (_) {
      if (!closed) status.textContent = attempted ? "Deletion could not be confirmed. It may be partially completed. Ask the database operator to verify archival, authentication removal and audit status before retrying." : "Eligibility check failed. No deletion requested. Refresh and verify the account.";
      else if (allowed()) toast("Deletion status unconfirmed. Verify before retrying.", "bad");
    } finally { accountDeletionInFlight.delete(target); sync(); }
  } }, h("p", null, (r.full_name || "Member") + " — " + (r.member_no || "")), h("p", { class: "note" }, "This permanently removes login access and archives the profile. Historical attendance remains; ministry assignments are removed. Some historical records and backups may remain. This is not reversible through the website."), details, status, plainField("Type PERMANENT_DELETE to confirm", typed), plainField("I understand this permanently removes the selected account's login access", acknowledge), submit);
  modal({ title: "Permanent member account deletion", wide: true, body: form, onClose: () => { closed = true; typed.value = ""; acknowledge.checked = false; sync(); } });
  (async () => {
    try {
      const x = await DB.accounts.checkArchival(target);
      if (closed || !allowed()) return;
      if (!valid(x)) { status.textContent = "Account is not eligible or has changed. Refresh the member list."; return; }
      const count = n => Number.isSafeInteger(n) && n >= 0 ? String(n) : "Unavailable";
      details.append(h("p", null, "Attendance records retained: " + count(x.attendance_records)), h("p", null, "Attendance recorded by this account: " + count(x.attendance_recorded)), h("p", null, "Ministry assignments to remove: " + count(x.ministry_assignments)));
      eligible = true; status.textContent = "Preliminary eligibility confirmed. Final authorization and storage checks occur on the server."; sync();
    } catch (_) { if (!closed) status.textContent = "Eligibility could not be verified. Deletion is disabled."; }
  })();
}

const ADMIN_VIEWS = {
  registrations: registrationReviewView,
  dashboard: dashboardView,
  visitors: () => h("div", { class: "stack" }, tabbed2([{ id: "pipe", label: "Pipeline", render: pipeline }, { id: "all", label: "All visitors", render: () => crud("visitors", { actions: [{ label: "Notes", fn: async (r, reload) => followupModal(r, reload) }] }) }])),
  attendance: attendancePanel,
  members: () => { const list = crud("profiles", { cols: ["member_no", "full_name", "phone", "church_location", "role", "status"], canAdd: false, canDelete: false, actions: [{ label: "Reissue password", show: canReissueMemberPassword, fn: reissueMemberPasswordModal }, { label: "Delete account", show: canDeleteMemberAccount, fn: deleteMemberAccountModal }, { label: "Notify", fn: async (r) => { const note = await askText("Send a notification to " + r.full_name, "Message"); if (note) { await DB.insert("notifications", { profile_id: r.id, title: "A message from the church", body: note, is_read: false }); toast("Sent", "ok"); } } }] });
    return h("div", { class: "stack" }, canCreateMemberAccount() ? h("div", { class: "row end" }, h("button", { type: "button", class: "btn primary", onclick: () => createMemberAccountModal(() => list.reload()) }, "Add new member")) : null, list);
  },
  roles: rolesView,
  volunteers: () => lazy(async () => {
    const [rows, profs] = await Promise.all([safeList("volunteer_records", {}), safeList("profiles", {})]);
    const names = Object.fromEntries(profs.map((p) => [p.id, p.full_name])), tot = {};
    rows.forEach((r) => { tot[r.profile_id] = (tot[r.profile_id] || 0) + Number(r.hours || 0); });
    return h("div", { class: "stack" }, h("div", { class: "card" }, h("h3", null, "Service hours by volunteer"), barChart(Object.entries(tot).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([id, v]) => [names[id] || "Member", v]), (v) => v + " h")), crud("volunteer_records"));
  }),
  requests: () => crud("requests", { actions: [{ label: "In progress", show: (r) => r.status === "new", fn: setStatus("requests", "in-progress") }, { label: "Done", show: (r) => r.status !== "done", fn: setStatus("requests", "done") }, { label: "WhatsApp", show: (r) => !!r.phone, fn: async (r) => window.open("https://wa.me/" + waNumber(r.phone), "_blank", "noopener") }], canAdd: false }),
  prayers: () => crud("prayer_requests", { actions: [{ label: "Approve", show: (r) => r.status === "pending", fn: setStatus("prayer_requests", "approved") }, { label: "Reject", show: (r) => r.status === "pending", fn: setStatus("prayer_requests", "rejected") },
    { label: "Answered", show: (r) => r.status !== "answered", fn: async (r, reload) => { const note = await askText("How did God answer?", "Share the answer to prayer", "Save"); if (note !== null) { await DB.update("prayer_requests", r.id, { status: "answered", answered_note: note }); toast("Marked as answered", "ok"); reload(); } } }] }),
  testimonies: () => crud("testimonies", { actions: [{ label: "Approve", show: (r) => r.status !== "approved", fn: setStatus("testimonies", "approved") }, { label: "Reject", show: (r) => r.status === "pending", fn: setStatus("testimonies", "rejected") }], canEdit: DB.isAdmin(), canDelete: DB.isAdmin(), canAdd: DB.isAdmin() }),
  events: () => crud("events", { actions: eventActions }),
  announcements: () => h("div", { class: "stack" }, h("div", { class: "card pastel-butter" }, h("h3", null, "Automatic announcements"), h("p", { class: "small" }, "Set when an announcement starts and stops showing, or repeat it every week on a chosen day (for example a Sunday reminder). Announcements appear automatically on the homepage ticker and in the member portal. “Pin to the top” keeps one first. Use Send notifications for birthday greetings.")), crud("announcements")),
  notify: notifyView,
  sermons: () => crud("sermons"),
  media: () => crud("media_items"),
   ministries: () => crud("ministries", {
    actions: [{ label: "View leader contact", fn: async (r) => {
      try {
        const phone = await DB.getMinistryLeaderPhone(r.slug);
        await confirmBox(phone ? "Leader contact: " + phone : "No contact number recorded.", "Close");
      } catch (e) { toast("Contact unavailable or access denied.", "bad"); }
    }}],
    canDelete: DB.profile.role === "admin",
    hideFields: ["leader_phone"],
    cols: [
      "name",
      "leader_name",
      "meeting_info",
      "active"
    ]
  }),
  cells: cellGroupPanel,

  ministry_members: () => DB.role() === "leader" ? leaderMinistryMembersView() : crud("ministry_members", {
    canAdd: ["admin", "pastor"].includes(DB.role()),
    canEdit: DB.role() === "admin",
    canDelete: (row) =>
      DB.role() === "admin" ||
      (DB.role() === "pastor" && row.role === "member"),
    hideFields: DB.role() === "pastor" ? ["role"] : [],
    defaults: DB.role() === "pastor" ? { role: "member" } : {}
  }),
  outreach: () => crud("outreach_reports"),
  reports: () => h("div", { class: "stack" }, h("p", { class: "muted" }, "Each ministry leader submits a short report every month."), crud("monthly_reports", { defaults: { month: todayIST().slice(0, 7), submitted_by: DB.profile.full_name } })),
  donations: donationsView,
  transparency: () => crud("transparency_reports")
};
function tabbed2(tabs) {
  let cur = tabs[0].id;
  const panel = h("div"), bar = h("div");
  const draw = () => { bar.replaceChildren(tabsBar(tabs, cur, (id) => { cur = id; draw(); }, "View")); clear(panel); panel.append(tabs.find((x) => x.id === cur).render()); };
  draw();
  return h("div", null, bar, panel);
}

/* Phase 13: dedicated cell group management. Server RLS/RPC is authoritative. */
function cellGroupPanel() {
  const root=h("div",{class:"stack"});
  const staff=DB.isAdmin(), actor=DB.user?.id;
  const status=h("p",{role:"status",class:"note"});
  const body=h("div",{class:"stack"});
  let selected=null, busy=false, generation=0, loading=false;
  const valid=()=>DB.user?.id===actor && DB.accountAccess?.access_allowed;
  function sync(){const pick=body.querySelector("[data-cell-picker]");if(pick)pick.disabled=busy||loading;}
  function groupModal(row){return new Promise(resolve=>recordModal("cell_groups",row,row?{}:{is_public:false},refresh,undefined,resolve));}
  function action(label,fn) {
    return h("button",{type:"button",class:"btn soft sm",onclick:async()=>{
      if(busy || loading || !valid()) return;
      busy=true; sync(); status.textContent="Working…";
      try {await fn(); status.textContent="Completed.";} catch(e){status.textContent=e.message||"Operation failed.";} finally{busy=false;sync();}
    }},label);
  }
  async function load(){
    const ticket=++generation; loading=true; sync();
    const current=()=>ticket===generation&&valid();
    try {
    body.replaceChildren(h("p",null,"Loading groups…"));
    let groups=await DB.list("cell_groups",{order:["name",true]});
    if(!staff){const own=await DB.list("cell_group_members",{filter:{profile_id:actor,role:"leader"}}); groups=groups.filter(g=>g.active&&own.some(m=>m.cell_group_id===g.id));}
    if(!current()) return;
    body.replaceChildren();
    if(staff) body.append(action("Create group",()=>groupModal(null)));
    const pick=h("select",{"aria-label":"Cell group",id:"cell-group-picker",name:"cell_group_picker","data-cell-picker":"true"},h("option",{value:""},"Choose a group"),groups.map(g=>h("option",{value:g.id},g.name+(g.active?"":" (inactive)"))));
    pick.value=groups.some(g=>g.id===selected)?selected:"";
    pick.addEventListener("change",()=>{if(busy||loading){pick.value=selected||"";return;}selected=pick.value;refresh();}); body.append(pick);sync();
    const g=groups.find(x=>x.id===pick.value); if(!g)return;
    const roster=await DB.cells.roster(g.id);
    if(!current())return;
    const card=h("div",{class:"card stack"},h("h3",null,g.name),h("p",null,[g.area,g.meeting_day,g.meeting_time,g.is_public?"Public":"Private"].filter(Boolean).join(" · ")));
    if(staff) card.append(action("Edit group",()=>groupModal(g)));
    if(DB.role()==="admin") card.append(action(g.active?"Deactivate":"Reactivate",async()=>{if(await confirmBox("Change group status? Attendance history is retained.", g.active ? "Deactivate" : "Reactivate")){await DB.update("cell_groups",g.id,{active:!g.active});await load();}}));
    if(g.active){const contacts=await DB.cells.contacts(g.id);if(!current())return;card.append((contacts||[]).map(c=>h("p",null,c.leader_name," · ",c.leader_phone||"No phone")));}
    body.append(card);
    const members=h("div",{class:"card stack"},h("h3",null,"Group roster"));
    for(const r of roster||[]){const row=h("div",{class:"list-row"},h("div",null,h("b",null,r.full_name),h("small",null,[r.member_no,r.membership_role,r.account_status].join(" · "))));
      if(r.profile_id!==actor&&(staff||r.membership_role==="member"))row.append(action("Remove",async()=>{if(await confirmBox("Remove "+r.full_name+" from this group?", "Remove")){if(!await DB.cells.remove(g.id,r.profile_id))throw new Error("Removal not confirmed.");await load();}}));
      if(staff&&r.membership_role==="member"&&r.account_status==="active"){
        const dest=h("select",{"aria-label":"Transfer destination",id:"cell-transfer-"+r.profile_id,name:"cell_transfer_destination"},h("option",{value:""},"Transfer to…"),groups.filter(x=>x.active&&x.id!==g.id).map(x=>h("option",{value:x.id},x.name)));
        row.append(dest,action("Transfer",async()=>{const destination=dest.value;if(!destination)throw new Error("Choose destination.");if(await confirmBox("Transfer "+r.full_name+"?", "Transfer")){if(!await DB.cells.transfer(r.profile_id,destination))throw new Error("Transfer not confirmed.");await load();}}));
      }members.append(row);
    }body.append(members);
    if(g.active){
      const no=h("input",{placeholder:"ZMHC-000000",autocomplete:"off"}), result=h("div");
      body.append(h("div",{class:"card stack"},h("h3",null,"Enroll member or leader"),plainField("Exact member number",no),action("Find",async()=>{result.replaceChildren();const rows=await DB.cells.lookup(g.id,no.value.trim());for(const r of rows||[]){result.append(h("p",null,r.full_name," · ",r.member_no," · ",r.account_role),action("Confirm enrollment",async()=>{if(await confirmBox("Enroll "+r.full_name+"?", "Confirm")){await DB.cells.enroll(g.id,r.profile_id,r.account_role);await load();}}));}if(!rows?.length)result.append(h("p",null,"No eligible unassigned account found."));}),result));
      const person=h("select",{"aria-label":"Attendee"},h("option",{value:""},"Choose member or enter guest"),(roster||[]).filter(r=>r.account_status==="active").map(r=>h("option",{value:r.profile_id},r.full_name+" · "+r.member_no)));
      const guest=h("input",{maxLength:120}), service=h("input",{value:"Cell group meeting",maxLength:120});
      body.append(h("div",{class:"card stack"},h("h3",null,"Record attendance — "+todayIST()),plainField("Member",person),plainField("Guest name (instead of member)",guest),plainField("Meeting",service),action("Record attendance",async()=>{if(Boolean(person.value)===Boolean(guest.value.trim())||!service.value.trim())throw new Error("Choose exactly one attendee and enter a meeting name.");await DB.insert("attendance",{cell_group_id:g.id,ministry_slug:null,profile_id:person.value||null,guest_name:guest.value.trim()||null,service_date:todayIST(),service:service.value.trim(),location:g.area,marked_by:DB.profile.full_name});person.value=guest.value="";toast("Attendance recorded","ok");if(staff)await load();})));
    }
    if(staff)body.append(h("div",{class:"card"},h("h3",null,"Group attendance history"),crud("attendance",{filter:{cell_group_id:g.id},canAdd:false,canEdit:false,actions:[{label:"Edit",show:r=>g.active&&r.service_date===todayIST(),fn:(r,reload)=>editCellAttendance(r,g,roster,reload)}],canDelete:r=>r.service_date===todayIST()})));
    } catch(e){if(current())body.replaceChildren(h("p",{class:"bad-text"},e.message||"Could not load groups."));throw e;} finally{if(ticket===generation){loading=false;sync();}}
  }
  function refresh(){return load().catch(e=>{status.textContent=e.message||"Could not load groups.";});}
  root.append(status,body);refresh();return root;
}

function editCellAttendance(r,g,roster,reload) {
  const actor=DB.user?.id;
  const allowed=()=>DB.user?.id===actor&&DB.isAdmin()&&DB.accountAccess?.access_allowed&&g.active&&r.cell_group_id===g.id&&r.service_date===todayIST();
  if(!allowed())throw new Error("Attendance editing is not permitted.");
  const person=h("select",{"aria-label":"Member"},h("option",{value:""},"Guest"),roster.filter(x=>x.account_status==="active").map(x=>h("option",{value:x.profile_id},x.full_name+" · "+x.member_no)));
  if(r.profile_id&&!roster.some(x=>x.profile_id===r.profile_id&&x.account_status==="active"))person.append(h("option",{value:r.profile_id,disabled:true},"Former or inactive participant — select eligible attendee"));
  person.value=r.profile_id||"";
  const guest=h("input",{value:r.guest_name||"",maxLength:120}), service=h("input",{value:r.service||"",maxLength:120}), location=h("input",{value:r.location||"",maxLength:120});
  const status=h("p",{role:"alert"}),save=h("button",{type:"submit",class:"btn primary"},"Save changes");
  const m=modal({canClose:()=>!save.disabled,title:"Edit cell group attendance",body:h("form",{onsubmit:async e=>{e.preventDefault();if(save.disabled)return;try{if(!allowed())throw new Error("Authorization or date changed.");if(Boolean(person.value)===Boolean(guest.value.trim())||!service.value.trim()||!location.value.trim())throw new Error("Choose exactly one attendee and enter meeting and location.");if(person.value&&!roster.some(x=>x.profile_id===person.value&&x.account_status==="active"))throw new Error("Select an eligible attendee.");save.disabled=true;await DB.update("attendance",r.id,{profile_id:person.value||null,guest_name:guest.value.trim()||null,service:service.value.trim(),location:location.value.trim()});save.disabled=false;m.close();toast("Attendance updated","ok");await reload();}catch(e){status.textContent=e.message||"Update failed.";}finally{save.disabled=false;}}},h("p",null,g.name+" · "+r.service_date),plainField("Member",person),plainField("Guest name",guest),plainField("Meeting",service),plainField("Location",location),status,save)});
}
