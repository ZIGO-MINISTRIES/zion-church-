/* Zion Miracle Harvest Church | ZIGO Ministries — sign in, registration and the member portal (Phase 2). */
let returnTo = "";

function backendNeeded(title) {
  return h("div", { class: "container section" }, h("div", { class: "card center-card no-backend" }, h("span", { class: "eyebrow" }, "Coming soon"), h("h1", null, title),
    h("p", null, "This part of the website needs the church database, which is not connected yet. Once the church team connects it, members will be able to use it here."),
    h("div", { class: "cta-row" }, h("a", { class: "btn primary", href: "#contact" }, "Contact the church"), h("a", { class: "btn ghost", href: "#home" }, "Back to home"))));
}
function plainField(label, input, help) {
  const id = "pf" + Math.random().toString(36).slice(2, 8);
  input.id = id;
  return h("div", { class: "field" }, h("label", { for: id }, label), input, help ? h("p", { class: "help" }, help) : null);
}
const initials = (name) => String(name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0].toUpperCase()).join("");
const tone = (i) => ["lav", "mint", "peach", "sky", "butter", "rose"][i % 6];

/* ---------- secure account access and mandatory password setup ---------- */
let passwordSetupBusy = false;
let passwordSetupNotice = "";
let passwordSetupNoticeUser = null;
function accountAccessPage() {
  const access = DB.accountAccess || {};
  const reason = access.reason;
  const userId = DB.user?.id;
  if (passwordSetupNoticeUser !== userId) { passwordSetupNotice = ""; passwordSetupNoticeUser = userId; }
  const msg = h("p", { class: "note", role: "alert" });
  const logout = h("button", { class: "btn ghost", type: "button", onclick: async () => {
    logout.disabled = true;
    try { await DB.auth.signOut(); returnTo = ""; location.hash = "#login"; }
    catch (_) { msg.textContent = "Could not log out. Please close this browser session and try again."; logout.disabled = false; }
  } }, "Log out");
  const retry = h("button", { class: "btn soft", type: "button", onclick: async () => {
    retry.disabled = true;
    try { await DB.accounts.refreshAccess(); }
    catch (_) { msg.textContent = "Could not check account status. Please try again."; retry.disabled = false; }
  } }, "Check account status");
  const wrap = (title, description, content) => h("div", { class: "container section" }, h("div", { class: "card auth-card" }, h("span", { class: "eyebrow" }, "Secure member access"), h("h1", null, title), h("p", null, description), content, msg));
  const contact = h("a", { class: "btn soft", href: "#contact" }, "Contact the church");
  if (passwordSetupBusy) return wrap("Updating your password", "Please wait. Do not submit another password change.");
  if (reason === "password_change_required" && access.must_change_password === true && access.temporary_password_expired !== true) {
    const current = h("input", { type: "password", autocomplete: "current-password", required: true });
    const next = h("input", { type: "password", autocomplete: "new-password", required: true });
    const confirm = h("input", { type: "password", autocomplete: "new-password", required: true });
    const submit = h("button", { class: "btn primary block", type: "submit" }, "Set my personal password");
    const status = h("p", { class: "note bad-text", role: "alert" }, passwordSetupNotice);
    const expires = new Date(access.temporary_password_expires_at || NaN);
    const form = h("form", { onsubmit: async (e) => {
      e.preventDefault();
      if (passwordSetupBusy || DB.user?.id !== userId) return;
      const old = current.value, value = next.value, repeated = confirm.value;
      if (!old || Array.from(value).length < 12 || new TextEncoder().encode(value).length > 72 || !/[A-Z]/.test(value) || !/[a-z]/.test(value) || !/[0-9]/.test(value) || !/[^A-Za-z0-9\s]/.test(value)) { status.textContent = "Use at least 12 characters, uppercase and lowercase letters, a number and a special character (maximum 72 UTF-8 bytes)."; return; }
      if (value !== repeated || value === old) { status.textContent = "Choose a different password and make sure both new passwords match."; return; }
      passwordSetupBusy = true; passwordSetupNotice = ""; submit.disabled = true; logout.disabled = true;
      current.value = next.value = confirm.value = "";
      status.textContent = "Updating your password…";
      try {
        const result = await DB.accounts.completePassword(old, value, repeated);
        passwordSetupBusy = false; returnTo = "";
        location.hash = "#login";
        toast(result.local_logout_failed ? "Password saved. If login does not appear, close this session and sign in again." : "Password saved. Sign in with your new personal password.", "ok");
        render(true);
      } catch (err) {
        passwordSetupBusy = false;
        passwordSetupNotice = err.manual_recovery_required ? "Password setup was interrupted. Contact the administrator before retrying." : "Password setup could not be confirmed. Check account status before retrying. If the problem continues, contact the administrator.";
        await DB.accounts.refreshAccess().catch(() => {});
        render(true);
      }
    } }, plainField("Current temporary password", current), plainField("New personal password", next, "At least 12 characters with uppercase, lowercase, a number and a special character."), plainField("Confirm personal password", confirm), submit, status);
    return wrap("Create your personal password", "Your administrator issued a temporary password. Set a personal password before accessing the member portal.", [Number.isFinite(expires.getTime()) ? h("p", { class: "note" }, "Temporary password expires: " + expires.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST") : null, form, h("div", { class: "cta-row" }, logout, contact)]);
  }
  const messages = {
    pending: ["Awaiting administrator approval", "Your registration is awaiting review. Portal access will become available after approval."],
    rejected: ["Registration not approved", "Your registration has not been approved. Contact the church for assistance."],
    processing: ["Account setup in progress", "The administrator is still preparing your account."],
    inactive: ["Account inactive", "Your account is currently inactive. Contact the church."],
    email_verification_required: ["Verify your email", "Open the verification link sent to your email before continuing."],
    expired: ["Temporary password expired", "Contact the administrator for a new temporary password."],
    temporary_password_expired: ["Temporary password expired", "Contact the administrator for a new temporary password."],
    session_access_denied: ["Sign in again", "Your current session cannot access the portal. Log out and sign in again."],
    profile_unavailable: ["Profile unavailable", "Your profile could not be loaded. Check account status or sign in again."],
    access_check_failed: ["Account status unavailable", "We could not verify your access. Please check again."]
  };
  const pair = access.temporary_password_expired === true ? messages.expired : (messages[reason] || messages[access.registration_status] || ["Account access restricted", "Your access has not been confirmed. Check account status or contact the church."]);
  return wrap(pair[0], pair[1], h("div", { class: "cta-row" }, retry, logout, contact));
}

/* ---------- password recovery ---------- */
function resetPasswordPage() {
  if (!DB.user) return h("div", { class: "container section" }, h("div", { class: "card auth-card" }, h("h1", null, "Password reset"), h("p", null, "Open a valid password reset link or request a new one."), h("a", { class: "btn primary", href: "#login" }, "Go to login")));
  if (DB.mode === "supabase" && DB.accountAccess?.must_change_password !== false) return accountAccessPage();
  const pass = h("input", {
    type: "password",
    autocomplete: "new-password",
    required: true,
    minLength: 8
  });

  const confirm = h("input", {
    type: "password",
    autocomplete: "new-password",
    required: true
  });

  const msg = h("p", {
    class: "note",
    role: "alert"
  });

  const go = h("button", {
    class: "btn primary block",
    type: "submit"
  }, "Update password");

  const form = h("form", {
    onsubmit: async (e) => {
      e.preventDefault();

      if (pass.value.length < 8) {
        msg.textContent = "Use at least 8 characters.";
        return;
      }

      if (pass.value !== confirm.value) {
        msg.textContent = "Passwords do not match.";
        return;
      }

      go.disabled = true;

      try {
        await DB.auth.updatePassword(pass.value);
        await DB.auth.signOut();
        msg.textContent = "Password updated successfully.";
        setTimeout(() => {
          location.hash = "#login";
        }, 1500);
      } catch (err) {
        msg.textContent = err.message || "Could not update password.";
        go.disabled = false;
      }
    }
  },
    plainField("New password", pass),
    plainField("Confirm new password", confirm),
    go,
    msg
  );

  return h("div", { class: "container section" },
    h("div", { class: "card auth-card" },
      h("span", { class: "eyebrow" }, "Member portal"),
      h("h1", null, "Set new password"),
      h("p", null, "Enter and confirm your new password."),
      form
    )
  );
}



/* ---------- login ---------- */
function loginPage() {
  if (!CONFIG.features.portal || DB.mode === "none") return backendNeeded("Member login");
  if (DB.user) { setTimeout(() => { if (/^#(login|register)/.test(location.hash)) location.hash = "#portal"; }, 0); return h("div", { class: "container section" }, h("p", null, "Opening your portal…")); }
  const email = h("input", { type: "email", autocomplete: "username", required: true, maxLength: 200 });
  const pass = h("input", { type: "password", autocomplete: "current-password", required: true, maxLength: 200 });
  const msg = h("p", { class: "note", role: "alert" });
  const go = h("button", { class: "btn primary block", type: "submit" }, "Log in");
  const form = h("form", { novalidate: true, onsubmit: async (e) => {
    e.preventDefault(); msg.textContent = ""; msg.className = "note";
    if (!email.value.trim() || !pass.value) { msg.textContent = "Please enter your email and password."; msg.classList.add("bad-text"); return; }
    go.disabled = true;
    try { await DB.auth.signIn(email.value.trim(), pass.value); const to = returnTo || "#portal"; returnTo = ""; location.hash = to; }
    catch (err) { msg.textContent = err.message || "Could not log in."; msg.classList.add("bad-text"); go.disabled = false; }
  } }, plainField("Email", email), plainField("Password", pass), go, msg,
  h("div", { class: "row" }, h("button", { class: "btn ghost sm", type: "button", onclick: async () => {
    if (!email.value.trim()) { msg.textContent = "Type your email above first, then press this button."; msg.className = "note bad-text"; return; }
    try { await DB.auth.resetPassword(email.value.trim()); msg.textContent = DB.mode === "demo" ? "In demo mode there are no emails. Use the demo accounts below." : "If an account exists, a password reset link is on its way."; msg.className = "note"; }
    catch (err) { msg.textContent = err.message; msg.className = "note bad-text"; }
  } }, "Forgot password?"), h("a", { class: "btn ghost sm", href: "#register" }, "Create an account")));
  const card = h("div", { class: "card auth-card" }, h("span", { class: "eyebrow" }, "Member portal"), h("h1", null, "Welcome back"), h("p", { class: "muted" }, "Log in to see your profile, groups, giving and notifications."), form);
  if (DB.mode === "demo") {
    const fill = (em) => { email.value = em; pass.value = "demo1234"; };
    card.append(h("div", { class: "demo-box" }, h("b", null, "Demo accounts"), h("p", { class: "small" }, "Sample data only. Password for all: demo1234"),
      [["Member", "member@zion.demo"], ["Ministry leader", "leader@zion.demo"], ["Pastor (admin)", "admin@zion.demo"]].map(([l, em]) => h("button", { class: "btn soft sm", type: "button", onclick: () => fill(em) }, l)),
      h("button", { class: "btn ghost sm", type: "button", onclick: async () => { if (await confirmBox("Reset all demo data to the starting sample?", "Reset")) { DB.reset(); toast("Demo data reset", "ok"); } } }, "Reset demo data")));
  }
  return h("div", { class: "container auth-wrap" }, card);
}

/* ---------- registration ---------- */
function registerPage() {
  if (!CONFIG.features.portal || DB.mode === "none") return backendNeeded("Member registration");
  if (DB.user) { setTimeout(() => { if (/^#(login|register)/.test(location.hash)) location.hash = "#portal"; }, 0); return h("div", { class: "container section" }, h("p", null, "You are already logged in.")); }
  const name = h("input", { type: "text", autocomplete: "name", maxLength: 120 });
  const phone = h("input", { type: "tel", autocomplete: "tel", maxLength: 30 });
  const email = h("input", { type: "email", autocomplete: "email", maxLength: 200 });
  const pass = h("input", { type: "password", autocomplete: "new-password", maxLength: 200 });
  const church = h("select", null, h("option", { value: "" }, "Choose…"), D.churchList.map((c) => h("option", { value: c }, c)));
  const agree = h("input", { type: "checkbox" });
  const msg = h("p", { class: "note", role: "alert" });
  const go = h("button", { class: "btn primary block", type: "submit" }, "Create my account");
  const card = h("div", { class: "card auth-card" });
  const form = h("form", { novalidate: true, onsubmit: async (e) => {
    e.preventDefault(); msg.textContent = ""; msg.className = "note bad-text";
    if (!name.value.trim() || !email.value.trim() || !pass.value) { msg.textContent = "Please enter your name, email and a password."; return; }
    if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) { msg.textContent = "That email address does not look right."; return; }
    if (pass.value.length < 8) { msg.textContent = "Please choose a password of at least 8 characters."; return; }
    if (!agree.checked) { msg.textContent = "Please tick the box to continue."; return; }
    go.disabled = true;
    try {
      const r = await DB.auth.signUp({ email: email.value.trim(), password: pass.value, full_name: name.value.trim(), phone: phone.value.trim(), church_location: church.value });
      if (r.needsConfirm) card.replaceChildren(formSuccess("Check your email", "We sent a confirmation link to " + email.value.trim() + ". Open it, then log in. Your registration must also be approved by the church administrator before portal access is granted.", h("div", { class: "cta-row center" }, h("a", { class: "btn primary", href: "#login" }, "Go to log in"))));
      else location.hash = "#portal";
    } catch (err) { msg.textContent = err.message || "Could not create the account."; go.disabled = false; }
  } }, plainField("Full name *", name), plainField("Phone", phone), plainField("Email *", email), plainField("Password *", pass, "At least 8 characters."), plainField("Your church", church),
  h("label", { class: "check" }, agree, h("span", null, "I agree that the church may store my details to serve me as a member. I can ask to have them removed at any time.")), go, msg,
  h("p", { class: "muted small" }, "Already a member? ", h("a", { href: "#login" }, "Log in")));
  card.append(h("span", { class: "eyebrow" }, "Member portal"), h("h1", null, "Create your account"), h("p", { class: "muted" }, "Free for everyone who calls Zion home."), form);
  return h("div", { class: "container auth-wrap" }, card);
}

/* ---------- portal shell ---------- */
const PORTAL = [
  ["overview", "Overview", "grid"], ["profile", "My profile", "user"], ["family", "Family", "users"], ["id", "Digital ID", "id"], ["attendance", "Attendance", "check"],
  ["groups", "Groups and ministries", "users"], ["events", "My events", "calendar"], ["prayers", "My prayers", "heart"], ["volunteer", "Volunteering", "gift"],
  ["giving", "Giving", "gift"], ["directory", "Directory", "book"], ["celebrations", "Birthdays", "calendar"], ["notifications", "Notifications", "bell"]
];
function portalPage(sub) {
  if (!CONFIG.features.portal || DB.mode === "none") return backendNeeded("Member portal");
  if (!DB.user) { returnTo = "#portal" + (sub ? "/" + sub : ""); setTimeout(() => { if (/^#(portal|admin)/.test(location.hash)) location.hash = "#login"; }, 0); return h("div", { class: "container section" }, h("p", null, "Please log in…")); }
  const me = DB.profile;
  if (!me || (DB.mode === "supabase" && DB.accountAccess?.access_allowed !== true)) return accountAccessPage();
  const cur = PORTAL.find((x) => x[0] === sub) || PORTAL[0];
  const unread = h("span", { class: "count", hidden: true });
  safeList("notifications", { filter: { profile_id: me.id, is_read: false } }).then((r) => { if (r.length) { unread.textContent = r.length; unread.hidden = false; } });
  const side = h("nav", { class: "app-side", "aria-label": "Member portal" }, h("div", { class: "who" }, h("b", null, me.full_name), h("small", null, me.member_no + " · " + cap(me.role))),
    PORTAL.map(([id, label, ico]) => h("a", { href: "#portal/" + id, "aria-current": id === cur[0] ? "page" : null }, icon(ico, 18), label, id === "notifications" ? unread : null)),
    DB.isStaff() && CONFIG.features.admin ? [h("h4", null, "Church team"), h("a", { href: "#admin" }, icon("grid", 18), "Admin dashboard")] : null,
    h("h4", null, "Account"), h("button", { class: "btn ghost sm", type: "button", onclick: async () => { await DB.auth.signOut(); location.hash = "#home"; toast("You have been logged out", "ok"); } }, t("nav.logout")));
  const main = h("div", { class: "app-main" }, h("h1", null, cur[1]));
  main.append(SECTIONS[cur[0]](me));
  side.id = "portal-section-navigation";
  const toggle = h("button", { class: "btn ghost portal-nav-toggle", type: "button", "aria-controls": side.id, "aria-expanded": "false" }, "Member portal menu");
  const shell = h("div", { class: "container app-shell portal-responsive-shell" }, toggle, side, main);
  function setMenu(open) {
    shell.classList.toggle("portal-nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close member portal menu" : "Member portal menu";
  }
  toggle.addEventListener("click", () => setMenu(!shell.classList.contains("portal-nav-open")));
  side.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
  shell.addEventListener("keydown", (event) => { if (event.key === "Escape" && shell.classList.contains("portal-nav-open")) { setMenu(false); toggle.focus(); } });
  return shell;
}

/* ---------- sections ---------- */
function daysUntil(month, day) {
  const now = istNow(), y = now.getUTCFullYear();
  const today = Date.UTC(y, now.getUTCMonth(), now.getUTCDate());
  let d = Date.UTC(y, month - 1, day);
  if (d < today) d = Date.UTC(y + 1, month - 1, day);
  return Math.round((d - today) / 864e5);
}
async function upcomingCelebrations(withinDays) {
  const rows = await Promise.resolve().then(() => DB.view("celebrations")).catch(() => []);
  return rows.map((r) => Object.assign({}, r, { in: daysUntil(r.month, r.day) })).filter((r) => r.in <= withinDays).sort((a, b) => a.in - b.in);
}
const celebLine = (r) => (r.kind === "birthday" ? "Birthday" : "Wedding anniversary") + " · " + (r.in === 0 ? "Today" : r.in === 1 ? "Tomorrow" : "In " + r.in + " days (" + r.day + " " + MONTHS[r.month - 1] + ")");

const SECTIONS = {
  overview: (me) => lazy(async () => {
    const [att, notes, ann, cel, don] = await Promise.all([
      me.role === "leader" ? Promise.resolve([]) : safeList("attendance", { filter: { profile_id: me.id } }), safeList("notifications", { filter: { profile_id: me.id }, order: ["created_at", false], limit: 3 }),
      loadAnnouncements(), upcomingCelebrations(14), safeList("donations", { filter: { profile_id: me.id, status: "paid" } })
    ]);
    const thisMonth = att.filter((a) => String(a.service_date).slice(0, 7) === todayIST().slice(0, 7)).length;
    const mine = cel.filter((c) => c.full_name === me.full_name);
    const wrap = h("div", { class: "stack" });
    wrap.append(h("div", { class: "stat-grid" }, [...(me.role === "leader" ? [] : [[att.length, "Services attended"], [thisMonth, "This month"]]), [notes.filter((n) => !n.is_read).length, "Unread notifications"], [money(don.reduce((n, d) => n + Number(d.amount), 0)), "Total given"]].map(([n, l]) => h("div", { class: "stat" }, h("b", null, n), h("span", null, l)))));
    if (mine.length) wrap.append(h("div", { class: "card pastel-rose" }, h("h3", null, "Happy celebration!"), mine.map((c) => h("p", null, celebLine(c)))));
    wrap.append(nextGatheringCard());
    wrap.append(h("div", { class: "grid g2" },
      h("div", { class: "card" }, h("h3", null, "Announcements"), ann.filter((a) => a.audience !== "public").length ? ann.filter((a) => a.audience !== "public").slice(0, 4).map((a) => h("div", { class: "list-row" }, h("div", null, h("b", null, a.title), a.body ? h("small", null, a.body) : null))) : h("p", { class: "muted" }, "No announcements right now.")),
      h("div", { class: "card" }, h("h3", null, "Coming up"), cel.length ? cel.slice(0, 5).map((c) => h("div", { class: "list-row" }, h("div", null, h("b", null, c.full_name), h("small", null, celebLine(c))))) : h("p", { class: "muted" }, "No birthdays or anniversaries in the next two weeks."))));
    wrap.append(h("div", { class: "cta-row" }, h("a", { class: "btn soft", href: "#portal/id" }, "My digital ID"), h("a", { class: "btn soft", href: "#portal/attendance" }, "Check in"), h("a", { class: "btn soft", href: "#give" }, "Give"), h("a", { class: "btn soft", href: "#pray/room" }, "Prayer room")));
    return wrap;
  }),

  profile: (me) => {
    const keys = ["full_name", "email", "phone", "church_location", "dob", "anniversary", "address"];
    const priv = ["directory_visible", "show_phone", "show_email", "share_dates"];
    const pick = (ks) => ks.map((k) => RES.profiles.fields.find((d) => d.k === k)).map((d) => k2(d));
    const k2 = (d) => d.k === "email" ? Object.assign({}, d, { readonly: true, help: "Your login email. Contact the church office to change it." }) : d;
    const details = buildForm(pick(keys), me), privacy = buildForm(pick(priv), me);
    const msg = h("p", { class: "note", role: "status" });
    const save = async (form, extra) => {
      msg.textContent = "";
      if (!form.validate()) { msg.textContent = "Please fill in the highlighted fields."; msg.className = "note bad-text"; return; }
      const vals = form.values(); delete vals.email;
      try { await DB.update("profiles", me.id, vals); await DB.refreshProfile(); renderHeader(); toast("Saved", "ok"); msg.textContent = ""; }
      catch (e) { msg.textContent = e.message || "Could not save."; msg.className = "note bad-text"; }
    };
    return h("div", { class: "stack" },
      h("div", { class: "card" }, h("h3", null, "My details"), h("p", { class: "muted" }, "Member no. " + me.member_no + (me.joined_on ? " · Member since " + fmtDate(me.joined_on) : "")), details.el, h("div", { class: "row end" }, h("button", { class: "btn primary", type: "button", onclick: () => save(details) }, "Save my details"))),
      h("div", { class: "card pastel-lav" }, h("h3", null, "Privacy controls"), h("p", { class: "muted" }, "You decide what other members can see in the directory. Church staff can always see your details to serve you."), privacy.el, h("div", { class: "row end" }, h("button", { class: "btn primary", type: "button", onclick: () => save(privacy) }, "Save privacy settings"))), msg);
  },

  family: (me) => crud("family_members", { filter: { profile_id: me.id }, defaults: { profile_id: me.id }, title: "People in your family" }),

  id: (me) => digitalId(me),

  attendance: (me) => {
    if (me.role === "leader") return h("div", {class:"card"}, h("p",null,"Use assigned ministry attendance recording. Attendance history is restricted."), h("a",{class:"btn primary",href:"#admin/attendance"},"Record ministry attendance"));
    const root = h("div", { class: "stack" });
    const sel = h("select", { "aria-label": "Which service?" });
    const todayDay = istNow().getUTCDay();
    const svc = D.schedule.slice().sort((a, b) => (a.day === todayDay ? -1 : 0) - (b.day === todayDay ? -1 : 0));
    svc.forEach((s) => sel.append(h("option", { value: s.id }, t(s.nameKey) + " · " + t("day." + s.day))));
    const list = h("div");
    const msg = h("p", { class: "note", role: "status" });
    async function load() {
      const rows = await safeList("attendance", { filter: { profile_id: me.id }, order: ["service_date", false] });
      clear(list);
      list.append(rows.length ? h("div", { class: "card list-card" }, rows.map((r) => h("div", { class: "list-row" }, h("div", null, h("b", null, r.service), h("small", null, r.location || "")), h("span", { class: "accent" }, fmtDate(r.service_date))))) : emptyState("No attendance yet", "Check in when you arrive, or the church team will mark you present."));
    }
    const checkin = h("button", { class: "btn primary", type: "button", onclick: async () => {
      msg.textContent = ""; const s = D.schedule.find((x) => x.id === sel.value), name = t(s.nameKey);
      const rows = await safeList("attendance", { filter: { profile_id: me.id, service_date: todayIST() } });
      if (rows.some((r) => r.service === name)) { msg.textContent = "You are already checked in for this service today."; return; }
      try { await DB.insert("attendance", { profile_id: me.id, guest_name: null, service_date: todayIST(), service: name, location: s.online ? "Online" : D.locations[s.loc].name, marked_by: "self" }); toast("Checked in. God bless you!", "ok"); load(); }
      catch (e) { msg.textContent = e.message || "Could not check in."; msg.className = "note bad-text"; }
    } }, icon("check", 16), "I am here today");
    root.append(h("div", { class: "card pastel-mint" }, h("h3", null, "Check in"), h("p", null, "Let us know you joined us today, at church or online."), h("div", { class: "row" }, h("div", { class: "grow" }, sel), checkin), msg), list);
    load();
    return root;
  },

    groups: (me) => lazy(async () => {
    const [mm, cells] = await Promise.all([
      safeList("ministry_members", {
        filter: { profile_id: me.id }
      }),
      safeList("cell_groups", {
        filter: { active: true },
        order: ["name", true]
      })
    ]);

    const wrap = h("div", { class: "stack" });

    const mineAndrews = mm.find(
      (x) => x.ministry_slug === "andrews"
    );

    const myCell = mineAndrews && cells.find(
      (c) => c.id === mineAndrews.cell_group_id
    );

    wrap.append(
      h("div", { class: "card pastel-mint" },
        h("span", { class: "eyebrow" },
          "Andrew's Ministry"),

        h("h3", null,
          myCell
            ? "Your cell group: " + myCell.name
            : "Cell group assignment"),

        myCell
          ? h("p", null,
              h("b", null, "Leader: "),
              myCell.leader_name || "Not assigned",
              " · ",
              [
                myCell.meeting_day,
                myCell.meeting_time
              ].filter(Boolean).join(" "))
          : h("p", { class: "muted" },
              "No active cell group is currently displayed."),

        h("p", { class: "muted small" },
          "Please contact the church administration to join or change your cell group.")
      )
    );

    wrap.append(
      h("div", { class: "card" },
        h("h3", null, "My ministries"),

        h("p", { class: "muted" },
          "Your ministry assignments are managed by the authorized church team."),

        mm.length
          ? mm.map((row) => {
              const it = hubItem(
                "ministries",
                row.ministry_slug
              );

              return h("div", { class: "list-row" },
                h("div", null,
                  h("b", null,
                    it
                      ? itemTitle(it)
                      : cap(row.ministry_slug)),

                  h("small", null,
                    row.joined_on
                      ? "Joined " + fmtDate(row.joined_on)
                      : "Assigned ministry")
                ),

                h("span", { class: "badge ok" },
                  row.role === "leader"
                    ? "Ministry leader"
                    : "Member")
              );
            })
          : h("p", { class: "muted" },
              "No ministry memberships are currently displayed."),

        h("div", { class: "cta-row" },
          h("a", {
            class: "btn soft",
            href: "#contact"
          }, "Contact church administration"))
      )
    );

    return wrap;
  }),
  events: (me) => lazy(async () => {
    const [regs, evs] = await Promise.all([safeList("event_registrations", { filter: { profile_id: me.id }, order: ["created_at", false] }), safeList("events", { order: ["starts_at", true] })]);
    const byId = Object.fromEntries(evs.map((e) => [e.id, e]));
    const regIds = new Set(regs.map((r) => r.event_id));
    const up = evs.filter((e) => new Date(e.starts_at) > new Date() && !regIds.has(e.id));
    const reload = () => { const old = $(".app-main"); if (old) { old.replaceChildren(h("h1", null, "My events"), SECTIONS.events(me)); } };
    return h("div", { class: "stack" },
      h("div", { class: "card" }, h("h3", null, "My registrations"), regs.length ? regs.map((r) => { const e = byId[r.event_id]; return h("div", { class: "list-row" }, h("div", null, h("b", null, e ? e.title : "Event"), h("small", null, e ? fmtDateTime(e.starts_at) : "")), h("span", { class: "badge " + (e && new Date(e.starts_at) < new Date() ? "info" : "ok") }, e && new Date(e.starts_at) < new Date() ? "Attended / past" : "Registered")); }) : h("p", { class: "muted" }, "You have not registered for any event yet.")),
      h("div", { class: "card pastel-sky" }, h("h3", null, "Open for registration"), up.length ? up.map((e) => h("div", { class: "list-row" }, h("div", null, h("b", null, e.title), h("small", null, fmtDateTime(e.starts_at) + (e.location ? " · " + e.location : ""))), h("button", { class: "btn primary sm", type: "button", onclick: async () => { try { await DB.insert("event_registrations", { event_id: e.id, profile_id: me.id, name: me.full_name, phone: me.phone }); toast("You are registered", "ok"); reload(); } catch (err) { toast(err.message || "Could not register", "bad"); } } }, "Register"))) : h("p", { class: "muted" }, "No other upcoming events right now.")));
  }),

  prayers: (me) => {
    const root = h("div", { class: "stack" }), list = h("div");
    const form = buildForm([f("request", "What would you like us to pray for?", "textarea", { req: 1 }), f("is_public", "Share on the public prayer wall after approval (first name only)", "bool")], {});
    const msg = h("p", { class: "note", role: "status" });
    async function load() {
      const rows = await safeList("prayer_requests", { filter: { profile_id: me.id }, order: ["created_at", false] });
      clear(list);
      list.append(rows.length ? h("div", { class: "stack" }, rows.map((r) => h("article", { class: "card" }, h("div", { class: "row" }, h("span", { class: "eyebrow" }, fmtDate(r.created_at)), badge(r.status)), h("p", null, r.request), r.answered_note ? h("div", { class: "answered" }, h("b", null, "God answered: "), r.answered_note) : null))) : emptyState("No requests yet", "Your private prayer requests will be listed here."));
    }
    root.append(h("div", { class: "card form-card" }, h("h3", null, "New prayer request"), form.el, h("div", { class: "row end" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
      msg.textContent = ""; if (!form.validate()) { msg.textContent = "Please write your request."; msg.className = "note bad-text"; return; }
      const v = form.values();
      try { await DB.insert("prayer_requests", { name: v.is_public ? me.full_name.split(/\s+/)[0] : me.full_name, request: v.request, is_public: !!v.is_public, status: "pending", answered_note: "", profile_id: me.id }); toast("Sent to the prayer team", "ok"); form.el.querySelector("textarea").value = ""; load(); }
      catch (e) { msg.textContent = e.message || "Could not send."; msg.className = "note bad-text"; }
    } }, "Send request")), msg), h("h3", null, "My requests"), list);
    load();
    return root;
  },

  volunteer: (me) => h("div", { class: "stack" }, h("p", { class: "muted" }, "Log the time you give to serving. It helps us thank and support our volunteers."),
    crud("volunteer_records", { filter: { profile_id: me.id }, defaults: { profile_id: me.id }, hideFields: ["profile_id"], cols: ["service_date", "team", "hours", "notes"], canEdit: false, canDelete: false })),

  giving: (me) => h("div", { class: "stack" }, receiptsTab(), h("div", { class: "cta-row" }, h("a", { class: "btn primary", href: "#give/online" }, "Give now"), h("a", { class: "btn soft", href: "#give/transparency" }, "Financial transparency and projects"))),

  directory: () => lazy(async () => {
    const rows = await Promise.resolve().then(() => DB.view("directory")).catch(() => []);
    const q = h("input", { type: "search", placeholder: "Search by name or church…", "aria-label": "Search the member directory" });
    const list = h("div", { class: "card" });
    const draw = () => {
      const s = q.value.trim().toLowerCase();
      const r = rows.filter((x) => !s || (x.full_name + " " + (x.church_location || "")).toLowerCase().includes(s));
      clear(list);
      if (!r.length) { list.append(h("p", { class: "muted" }, "No members found.")); return; }
      r.sort((a, b) => a.full_name.localeCompare(b.full_name)).forEach((p) => list.append(h("div", { class: "person" }, h("span", { class: "avatar" }, initials(p.full_name)), h("div", { class: "grow" }, h("b", null, p.full_name), h("small", { class: "muted", style: { display: "block" } }, p.church_location || "")),
        h("div", null, p.phone ? h("a", { class: "btn soft sm", href: "tel:" + p.phone.replace(/\s/g, "") }, icon("phone", 14), "Call") : null, " ", p.email ? h("a", { class: "btn soft sm", href: "mailto:" + p.email }, "Email") : null))));
    };
    q.addEventListener("input", debounce(draw, 120));
    draw();
    return h("div", { class: "stack" }, h("div", { class: "card pastel-lav" }, h("p", null, "Only members who chose to appear in the directory are shown, and each person decides whether their phone and email are visible. You can change yours in ", h("a", { href: "#portal/profile" }, "My profile"), ".")), h("div", { class: "search-box" }, icon("search", 16), q), list);
  }),

  celebrations: () => lazy(async () => {
    const rows = await upcomingCelebrations(45);
    if (!rows.length) return emptyState("Nothing in the next 45 days", "Members who share their dates will appear here.");
    return h("div", { class: "card list-card" }, rows.map((c) => h("div", { class: "list-row" }, h("div", null, h("b", null, c.full_name), h("small", null, celebLine(c))), h("span", { class: "badge " + (c.in <= 1 ? "ok" : "info") }, c.kind === "birthday" ? "Birthday" : "Anniversary"))));
  }),

  notifications: (me) => lazy(async () => {
    const [rows, ann] = await Promise.all([safeList("notifications", { filter: { profile_id: me.id }, order: ["created_at", false] }), loadAnnouncements()]);
    const root = h("div", { class: "stack" });
    const memberAnn = ann.filter((a) => a.audience !== "public");
    if (memberAnn.length) root.append(h("div", { class: "card pastel-butter" }, h("h3", null, "Announcements"), memberAnn.map((a) => h("div", { class: "list-row" }, h("div", null, h("b", null, a.title), a.body ? h("small", null, a.body) : null)))));
    const box = h("div", { class: "card", style: { padding: 0 } });
    async function mark(n) { await DB.update("notifications", n.id, { is_read: true }); n.is_read = true; draw(); const c = $(".app-side .count"); if (c) { const left = rows.filter((x) => !x.is_read).length; c.textContent = left; c.hidden = !left; } }
    function draw() {
      clear(box);
      if (!rows.length) { box.append(h("div", { class: "empty" }, h("p", null, "You have no notifications."))); return; }
      rows.forEach((n) => box.append(h("div", { class: "notif" + (n.is_read ? "" : " unread") }, h("span", { class: "nd" }, ""), h("div", { class: "grow" }, h("b", null, n.title), n.body ? h("p", { class: "muted", style: { margin: 0 } }, n.body) : null, h("small", { class: "muted" }, fmtDateTime(n.created_at))), n.is_read ? null : h("button", { class: "btn soft sm", type: "button", onclick: () => mark(n) }, "Mark read"))));
    }
    draw();
    root.append(rows.some((n) => !n.is_read) ? h("div", { class: "row end" }, h("button", { class: "btn ghost sm", type: "button", onclick: async () => { for (const n of rows.filter((x) => !x.is_read)) await mark(n); } }, "Mark all as read")) : null, box);
    return root;
  })
};

/* ---------- digital ID card ---------- */
function drawIdCard(canvas, me) {
  const W = 840, H = 520, c = canvas.getContext("2d");
  canvas.width = W; canvas.height = H;
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#e6e0f8"); g.addColorStop(.6, "#fbe3d6"); g.addColorStop(1, "#fbf0c9");
  const rr = (x, y, w, h2, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h2, r); c.arcTo(x + w, y + h2, x, y + h2, r); c.arcTo(x, y + h2, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  rr(0, 0, W, H, 36); c.fillStyle = g; c.fill();
  c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.arc(W - 40, 20, 190, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#4b3fa0"; c.fillRect(0, 0, W, 14);
  c.fillStyle = "#1f2440"; c.font = "700 34px Fraunces, Georgia, serif"; c.fillText("Zion Miracle Harvest Church", 44, 82);
  c.fillStyle = "#565c7a"; c.font = "600 18px 'DM Sans', system-ui, sans-serif"; c.fillText("ZIGO MINISTRIES · MEMBER ID", 44, 112);
  c.fillStyle = "#1f2440"; c.font = "700 44px Fraunces, 'Noto Sans Kannada', Georgia, serif";
  let name = me.full_name; while (c.measureText(name).width > 480 && name.length > 4) name = name.slice(0, -2);
  c.fillText(name === me.full_name ? name : name + "…", 44, 250);
  c.fillStyle = "#4b3fa0"; c.font = "700 30px 'DM Sans', system-ui, sans-serif"; c.fillText(me.member_no || "", 44, 304);
  c.fillStyle = "#565c7a"; c.font = "500 21px 'DM Sans', system-ui, sans-serif";
  c.fillText(me.church_location || "Zion Miracle Harvest Church", 44, 352);
  c.fillText("Member since " + (me.joined_on ? fmtDate(me.joined_on) : "—"), 44, 386);
  c.fillStyle = "rgba(31,36,64,.7)"; c.font = "500 16px 'DM Sans', system-ui, sans-serif"; c.fillText("Show this QR code to the welcome team to check in.", 44, 470);
  /* QR code on a white tile */
  rr(W - 292, H - 312, 252, 252, 22); c.fillStyle = "#fff"; c.fill();
  if (typeof qrcode !== "undefined") {
    const q = qrcode(0, "M"); q.addData("ZMHC|" + (me.member_no || me.id)); q.make();
    const n = q.getModuleCount(), cell = Math.floor(216 / n), off = (252 - cell * n) / 2;
    c.fillStyle = "#1f2440";
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect(W - 292 + off + k * cell, H - 312 + off + r * cell, cell, cell);
  }
}
function digitalId(me) {
  const canvas = h("canvas", { "aria-label": "Digital member ID card for " + me.full_name, role: "img" });
  const redraw = () => drawIdCard(canvas, me);
  redraw();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
  const dl = h("button", { class: "btn primary", type: "button", onclick: () => { const a = h("a", { href: canvas.toDataURL("image/png"), download: "Zion-ID-" + (me.member_no || "member") + ".png" }); document.body.append(a); a.click(); a.remove(); } }, icon("download", 16), "Download ID as image");
  return h("div", { class: "id-wrap" }, canvas, h("div", { class: "stack" }, h("div", { class: "card" }, h("h3", null, "Your digital church ID"), h("p", null, "Save this on your phone. The church team can scan the QR code to confirm your membership and mark your attendance."),
    h("div", { class: "cta-row" }, dl, null), h("p", { class: "muted small" }, "The QR code holds only your member number. Keep your ID private.")),
    h("div", { class: "card pastel-lav" }, h("dl", { class: "kv" }, h("dt", null, "Name"), h("dd", null, me.full_name), h("dt", null, "Member no."), h("dd", null, me.member_no || "—"), h("dt", null, "Church"), h("dd", null, me.church_location || "—"), h("dt", null, "Role"), h("dd", null, cap(me.role))))));
}
