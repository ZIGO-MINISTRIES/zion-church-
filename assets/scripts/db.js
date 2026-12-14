/* Zion Miracle Harvest Church | ZIGO Ministries — data layer.
   One API, three modes:
     "supabase" — the real database (set CONFIG.supabase url + anonKey)
     "demo"     — sample data kept in this browser (only on a file or localhost)
     "none"     — no backend yet: public pages use built-in content and forms fall back to WhatsApp */
const DB = (() => {
  const local = location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  let mode = "none";
  if (typeof window.__ZION_MODE === "string") mode = window.__ZION_MODE;
  else if (CONFIG.supabase.url && CONFIG.supabase.anonKey) mode = "supabase";
  else if (CONFIG.demo && local) mode = "demo";

  const listeners = new Set();
  const state = { user: null, profile: null, accountAccess: null };
  let accessRevision = 0;
  let sb = null;
  const uid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "id" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  const nowISO = () => new Date().toISOString();
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const emit = () => listeners.forEach((fn) => { try { fn(state); } catch (e) { console.error(e); } });

  /* ===================== DEMO STORE ===================== */
  const KEY = "zion-demo-v2";
  let store = null;
  const day = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
  const dt = (n, hh) => { const d = new Date(Date.now() + n * 864e5); d.setUTCHours(hh - 5, 30 - 0, 0, 0); return d.toISOString(); };
  const md = (n) => { const d = new Date(Date.now() + n * 864e5); return "1990-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()); };

  function seed() {
    const people = [
      { email: "admin@zion.demo", full_name: "Pastor Demo", role: "pastor", church: 0, dob: "1975-03-14" },
      { email: "leader@zion.demo", full_name: "Leader Demo", role: "leader", church: 0, dob: md(3) },
      { email: "member@zion.demo", full_name: "Member Demo", role: "member", church: 1, dob: "1992-08-22", anniv: md(10) },
      { email: "grace@zion.demo", full_name: "Grace Thomas (sample)", role: "member", church: 0, dob: md(6) },
      { email: "joseph@zion.demo", full_name: "Joseph Kumar (sample)", role: "member", church: 2, dob: "1985-11-02" },
      { email: "anita@zion.demo", full_name: "Anita Mathew (sample)", role: "member", church: 1, dob: "1998-01-19" }
    ];
    const users = [], profiles = [];
    people.forEach((p, i) => {
      const id = uid();
      users.push({ id, email: p.email, password: "demo1234" });
      profiles.push({
        id, member_no: "ZMHC-" + String(101 + i).padStart(6, "0"), full_name: p.full_name, email: p.email, phone: "+91 90000 0" + (1000 + i),
        role: p.role, status: "active", church_location: D.churchList[p.church], dob: p.dob, anniversary: p.anniv || null, address: "", joined_on: day(-400 + i * 30),
        directory_visible: i !== 4, show_phone: i === 3, show_email: i < 4, share_dates: i !== 4, photo_url: "", created_at: nowISO()
      });
    });
    const P = (e) => profiles.find((p) => p.email === e + "@zion.demo");
    const T = {
      profiles, family_members: [
        { id: uid(), profile_id: P("member").id, name: "Sarah Demo", relation: "Spouse", dob: "1994-05-12", notes: "", created_at: nowISO() },
        { id: uid(), profile_id: P("member").id, name: "Ethan Demo", relation: "Son", dob: "2018-09-03", notes: "Sunday School", created_at: nowISO() }
      ],
      visitors: [
        { id: uid(), name: "Ravi Shankar (sample)", phone: "+91 90000 11111", email: "", first_visit: day(-1), location: D.churchList[0], how_heard: "Friend or family", status: "new", assigned_to: "", notes: "Came with a friend.", created_at: new Date(Date.now() - 3 * 864e5).toISOString() },
        { id: uid(), name: "Mary Joseph (sample)", phone: "+91 90000 22222", email: "mary@example.com", first_visit: day(-8), location: D.churchList[1], how_heard: "YouTube", status: "contacted", assigned_to: "Leader Demo", notes: "", created_at: new Date(Date.now() - 8 * 864e5).toISOString() },
        { id: uid(), name: "Daniel Raj (sample)", phone: "", email: "", first_visit: day(-15), location: D.churchList[2], how_heard: "Outreach", status: "visited-again", assigned_to: "", notes: "", created_at: new Date(Date.now() - 15 * 864e5).toISOString() }
      ],
      followups: [],
      requests: [
        { id: uid(), kind: "counselling", name: "Anonymous (sample)", phone: "+91 90000 33333", email: "", details: "Preferred: phone call. Topic: family.", status: "new", assigned_to: "", profile_id: null, created_at: nowISO() },
        { id: uid(), kind: "baptism", name: "Sample Enquirer", phone: "+91 90000 44444", email: "", details: "I would like to be baptised.", status: "in-progress", assigned_to: "Pastor Demo", profile_id: null, created_at: nowISO() }
      ],
      prayer_requests: [
        { id: uid(), name: "Grace T.", request: "Please pray for my mother's recovery after surgery.", is_public: true, status: "approved", answered_note: "", profile_id: P("grace").id, created_at: new Date(Date.now() - 2 * 864e5).toISOString() },
        { id: uid(), name: "Anonymous", request: "Pray for wisdom as I make a career decision.", is_public: true, status: "pending", answered_note: "", profile_id: null, created_at: nowISO() },
        { id: uid(), name: "Joseph K.", request: "Thank God, my son found a job after months of prayer.", is_public: true, status: "answered", answered_note: "He started his new job this month. God is faithful.", profile_id: P("joseph").id, created_at: new Date(Date.now() - 30 * 864e5).toISOString() },
        { id: uid(), name: "Member Demo", request: "Please pray for our family's health.", is_public: false, status: "pending", answered_note: "", profile_id: P("member").id, created_at: nowISO() }
      ],
      testimonies: [
        { id: uid(), name: "Anita M.", place: "Bengaluru", text: "I came to Zion during a very hard season. The prayers and the love of this church family carried me through, and I found peace.", status: "approved", profile_id: P("anita").id, created_at: new Date(Date.now() - 20 * 864e5).toISOString() },
        { id: uid(), name: "A visitor", place: "Bengaluru", text: "Our family was healed and restored. We give God all the glory.", status: "pending", profile_id: null, created_at: nowISO() }
      ],
      events: [
        { id: "ev1", title: "Night of Prayer (sample)", description: "A night of worship and prayer for the new year.", starts_at: dt(9, 21), location: "Chikkamanahaalli", capacity: 150, ministry: "prayer", is_public: true, created_at: nowISO() },
        { id: "ev2", title: "Family Fellowship Lunch (sample)", description: "Lunch and fellowship after the service.", starts_at: dt(16, 13), location: "Gottigere", capacity: null, ministry: "", is_public: true, created_at: nowISO() },
        { id: "ev3", title: "Leaders Meeting (sample)", description: "Planning meeting for ministry leaders.", starts_at: dt(5, 19), location: "Chikkamanahaalli", capacity: 30, ministry: "", is_public: false, created_at: nowISO() }
      ],
      event_registrations: [{ id: uid(), event_id: "ev1", profile_id: P("member").id, name: "Member Demo", phone: "", created_at: nowISO() }],
      sermons: D.sermons.map((s) => Object.assign({ created_at: nowISO() }, s)),
      media_items: [
        { id: uid(), kind: "song", title: "Worship songs (sample)", url: "https://www.youtube.com/@ZionChurchBanglore1999", description: "Songs from our worship services.", is_published: true, created_at: nowISO() },
        { id: uid(), kind: "inspiration", title: "A short word of encouragement (sample)", url: "https://www.youtube.com/watch?v=EQY-RG33x80", description: "Short inspirational message.", is_published: true, created_at: nowISO() }
      ],
      ministries: D.ministries.map((slug, i) => ({ id: uid(), slug, name: I18N.T["min." + slug + ".n"][0], description: I18N.T["min." + slug + ".d"][0], leader_name: i === 1 ? "Leader Demo" : "", leader_phone: "", meeting_info: "", active: true, created_at: nowISO() })),
      ministry_members: [
        { id: uid(), ministry_slug: "andrews", profile_id: P("member").id, role: "member", joined_on: day(-120), created_at: nowISO() },
        { id: uid(), ministry_slug: "youth", profile_id: P("anita").id, role: "member", joined_on: day(-60), created_at: nowISO() }
      ],
      cell_groups: [
        { id: uid(), name: "Andrews Cell – Chikkamanahaalli (sample)", area: "Chikkamanahaalli", landmark: "Near the church", leader_name: "Leader Demo", leader_phone: "+91 90000 55555", meeting_day: "Friday", meeting_time: "7:30 PM", is_public: true, active: true, created_at: nowISO() },
        { id: uid(), name: "Andrews Cell – Gottigere (sample)", area: "Gottigere", landmark: "", leader_name: "Joseph Kumar", leader_phone: "", meeting_day: "Saturday", meeting_time: "6:00 PM", is_public: true, active: true, created_at: nowISO() }
      ],
      outreach_reports: [
        { id: uid(), title: "Community gospel outreach (sample)", report_date: day(-12), location: "Kariyapanahalli", summary: "Our Andrews Ministry team visited families, prayed with them and shared the gospel. Several asked for follow-up visits.", people_reached: 85, decisions: 12, is_public: true, created_at: nowISO() }
      ],
      attendance: [
        { id: uid(), profile_id: P("member").id, guest_name: "", service_date: day(-7), service: "English Service", location: D.churchList[1], marked_by: "Leader Demo", created_at: nowISO() },
        { id: uid(), profile_id: P("grace").id, guest_name: "", service_date: day(-7), service: "English Service", location: D.churchList[0], marked_by: "Leader Demo", created_at: nowISO() },
        { id: uid(), profile_id: P("member").id, guest_name: "", service_date: day(-14), service: "Tamil–Kannada Service", location: D.churchList[1], marked_by: "Leader Demo", created_at: nowISO() }
      ],
      volunteer_records: [{ id: uid(), profile_id: P("member").id, team: "Media and livestream", service_date: day(-7), hours: 3, notes: "Livestream camera", created_at: nowISO() }],
      donations: [
        { id: uid(), profile_id: P("member").id, donor_name: "Member Demo", email: "member@zion.demo", phone: "", amount: 5000, fund: "tithe", method: "upi", reference: "UPI-DEMO-001", status: "paid", receipt_no: "ZMHC-R-0001", donated_on: day(-20), created_at: nowISO() },
        { id: uid(), profile_id: P("member").id, donor_name: "Member Demo", email: "member@zion.demo", phone: "", amount: 1000, fund: "offering", method: "razorpay", reference: "pay_demo002", status: "paid", receipt_no: "ZMHC-R-0002", donated_on: day(-5), created_at: nowISO() },
        { id: uid(), profile_id: P("grace").id, donor_name: "Grace Thomas (sample)", email: "", phone: "", amount: 2500, fund: "mission", method: "cash", reference: "", status: "paid", receipt_no: "ZMHC-R-0003", donated_on: day(-3), created_at: nowISO() }
      ],
      transparency_reports: [
        { id: uid(), kind: "financial", title: "Monthly financial summary (sample)", period: "Last month", body: "Total giving received and how it was used for church operations, outreach and missions. Replace this sample with your real report.", goal_amount: null, raised_amount: null, file_url: "", created_at: nowISO() },
        { id: uid(), kind: "project", title: "Build to Impact (sample)", period: "In progress", body: "Sample project update (demo data only).", goal_amount: 1000000, raised_amount: 350000, file_url: "", created_at: nowISO() }
      ],
      announcements: [
        { id: uid(), title: "Welcome to the new Zion website (sample)", body: "Members can now log in to see their profile, events and notifications.", audience: "public", starts_at: dt(-1, 8), ends_at: dt(20, 8), repeat: "none", repeat_day: "", pinned: true, created_at: nowISO() },
        { id: uid(), title: "Members update (sample)", body: "Member directory is now open. Choose your privacy settings in your profile.", audience: "members", starts_at: dt(-2, 8), ends_at: dt(25, 8), repeat: "none", repeat_day: "", pinned: false, created_at: nowISO() }
      ],
      notifications: [
        { id: uid(), profile_id: P("member").id, title: "Welcome, Member Demo", body: "Your Zion member portal is ready.", is_read: false, created_at: nowISO() }
      ],
      monthly_reports: [
        { id: uid(), ministry_slug: "youth", month: day(-30).slice(0, 7), attendance_avg: 28, summary: "Weekly youth prayer continued online. New young people joined.", highlights: "Night of prayer.", challenges: "Need more volunteers.", submitted_by: "Leader Demo", created_at: nowISO() }
      ]
    };
    return { v: 2, users, tables: T, session: null, counter: { member: 200, receipt: 10 } };
  }
  function loadStore() {
    try { store = JSON.parse(localStorage.getItem(KEY)); } catch (e) { store = null; }
    if (!store || !store.tables) store = seed();
    saveStore();
  }
  function saveStore() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* storage blocked */ } }
  const cmp = (a, b) => (a == null && b == null) ? 0 : a == null ? 1 : b == null ? -1 : a < b ? -1 : a > b ? 1 : 0;

  function demoList(table, o) {
    o = o || {};
    let rows = (store.tables[table] || []).slice();
    rows = rows.filter((r) => Object.entries(o.filter || {}).every(([k, v]) => Array.isArray(v) ? v.includes(r[k]) : v === null ? r[k] == null : r[k] === v));
    if (o.search && o.search.q) {
      const q = o.search.q.toLowerCase();
      rows = rows.filter((r) => o.search.cols.some((c) => String(r[c] == null ? "" : r[c]).toLowerCase().includes(q)));
    }
    if (o.order) rows.sort((a, b) => cmp(a[o.order[0]], b[o.order[0]]) * (o.order[1] ? 1 : -1));
    if (o.limit) rows = rows.slice(0, o.limit);
    return clone(rows);
  }
  function demoView(name) {
    const profs = store.tables.profiles;
    if (name === "directory") return clone(profs.filter((p) => p.directory_visible && p.status === "active").map((p) => ({ id: p.id, full_name: p.full_name, photo_url: p.photo_url, church_location: p.church_location, phone: p.show_phone ? p.phone : null, email: p.show_email ? p.email : null })));
    if (name === "celebrations") {
      const out = [];
      profs.filter((p) => p.share_dates && p.status === "active").forEach((p) => {
        if (p.dob) out.push({ full_name: p.full_name, kind: "birthday", month: Number(p.dob.slice(5, 7)), day: Number(p.dob.slice(8, 10)) });
        if (p.anniversary) out.push({ full_name: p.full_name, kind: "anniversary", month: Number(p.anniversary.slice(5, 7)), day: Number(p.anniversary.slice(8, 10)) });
      });
      return out;
    }
    return [];
  }

  /* ===================== PUBLIC API ===================== */
  async function init() {
    if (mode === "demo") {
      loadStore();
      if (store.session) { state.user = store.users.find((u) => u.id === store.session) || null; await refreshProfile(); }
    } else if (mode === "supabase") {
    
      try {
        await loadScript("assets/vendor/supabase.js");

        sb = window.supabase.createClient(
          CONFIG.supabase.url,
          CONFIG.supabase.anonKey,
          {
            auth: {
              persistSession: true,
              autoRefreshToken: true,
              detectSessionInUrl: true
            }
          }
        );

        sb.auth.onAuthStateChange((_e, session) => {
          if (_e === "PASSWORD_RECOVERY" && session) {
            setTimeout(() => {
              location.hash = "#reset-password";
            }, 0);
          }

          setTimeout(async () => {
            // Read the current session outside the auth callback lock.
            const { data, error } = await sb.auth.getSession();
            if (error) { clearIdentity(); emit(); return; }
            await applySession(data?.session || null);
            emit();
          }, 0);
        });

        const { data } = await sb.auth.getSession();
        await applySession(data?.session || null);

      } catch (e) {
        console.error("Supabase could not start", e);
        mode = "none";
      }
    }
    return state;
  }
  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("Could not load " + src)); document.head.append(s); });
  }
  function clearIdentity() {
    ++accessRevision;
    state.user = null;
    state.profile = null;
    state.accountAccess = null;
  }
  async function applySession(session) {
    if (!session?.user) { clearIdentity(); return; }
    state.user = session.user;
    await refreshProfile();
  }
  async function refreshProfile() {
    const revision = ++accessRevision;
    const id = state.user?.id;
    state.profile = null;
    state.accountAccess = null;
    if (!id) return null;
    const current = () => revision === accessRevision && state.user?.id === id;
    try {
      if (mode === "supabase") {
        const access = await accountRpc("get_my_account_access");
        if (!current()) return null;
        if (!access || typeof access.access_allowed !== "boolean") throw new Error("Invalid account access response.");
        state.accountAccess = access;
        if (access.access_allowed !== true) return null;
        // The portal helper additionally enforces the fresh-session requirement.
        const allowed = await accountRpc("has_portal_access");
        if (!current()) return null;
        if (allowed !== true) {
          state.accountAccess = { ...access, access_allowed: false, reason: "session_access_denied" };
          return null;
        }
      }
      const rows = await list("profiles", { filter: { id }, limit: 1 });
      if (!current()) return null;
      state.profile = rows[0] || null;
      if (mode === "demo") state.accountAccess = { access_allowed: state.profile?.status === "active", reason: "demo" };
      if (mode === "supabase" && !state.profile) state.accountAccess = { ...state.accountAccess, access_allowed: false, reason: "profile_unavailable" };
    } catch (_) {
      if (current()) {
        state.profile = null;
        state.accountAccess = { access_allowed: false, reason: "access_check_failed" };
      }
    }
    return state.profile;
  }

  async function list(table, o) {
    o = o || {};
    if (mode === "demo") return demoList(table, o);
    if (mode === "none") return table === "sermons" ? clone(D.sermons) : [];
   const columns = table === "ministries"
  ? "id,slug,name,description,leader_name,meeting_info,active,created_at,gender_eligibility"
  : table === "cell_groups" ? "id,name,area,landmark,meeting_day,meeting_time,is_public,active,created_at" : "*";
let q = sb.from(table).select(columns);
    Object.entries(o.filter || {}).forEach(([k, v]) => { q = Array.isArray(v) ? q.in(k, v) : v === null ? q.is(k, null) : q.eq(k, v); });
    if (o.search && o.search.q) {
      const s = o.search.q.replace(/[,()%*]/g, " ").trim();
      if (s) q = q.or(o.search.cols.map((c) => c + ".ilike.%" + s + "%").join(","));
    }
    if (o.order) q = q.order(o.order[0], { ascending: !!o.order[1] });
    if (o.limit) q = q.limit(o.limit);
    const { data, error } = await q;
    if (error) throw error;
    return data || [];
  }
  async function view(name) {
    if (mode === "demo") return demoView(name);
    if (mode === "none") return [];
    const { data, error } = await sb.from(name).select("*");
    if (error) throw error;
    return data || [];
  }
  async function insert(table, row) {
    if (mode === "none") throw new Error("no-backend");
    if (Array.isArray(row)) {
      if (mode === "demo") { const out = []; for (const r of row) out.push(await insert(table, r)); return out; }
      const { error } = await sb.from(table).insert(row);
      if (error) throw error;
      return row;
    }
    if (mode === "demo") {
      const r = Object.assign({ id: uid(), created_at: nowISO() }, clone(row));
      if (table === "donations" && !r.receipt_no && r.status === "paid") r.receipt_no = "ZMHC-R-" + String(++store.counter.receipt).padStart(4, "0");
      (store.tables[table] = store.tables[table] || []).push(r);
      saveStore();
      return clone(r);
    }
    /* Public forms insert without reading the row back (anonymous visitors are not allowed to read it). */
    const { error } = await sb.from(table).insert(row);
    if (error) throw error;
    return row;
  }
  async function insertReturning(table, row) {
    if (mode !== "supabase") return insert(table, row);
    const columns = table === "ministries"
  ? "id,slug,name,description,leader_name,meeting_info,active,created_at,gender_eligibility"
  : table === "cell_groups" ? "id,name,area,landmark,meeting_day,meeting_time,is_public,active,created_at" : "*";

const { data, error } = await sb.from(table)
  .insert(row)
  .select(columns)
  .single();
    if (error) throw error;
    return data;
  }
  async function update(table, id, patch) {
    if (mode === "none") throw new Error("no-backend");
    if (mode === "demo") {
      const r = (store.tables[table] || []).find((x) => x.id === id);
      if (!r) throw new Error("Not found");
      Object.assign(r, clone(patch)); saveStore();
      if (table === "profiles" && state.profile && state.profile.id === id) state.profile = clone(r);
      return clone(r);
    }
    const columns = table === "ministries"
  ? "id,slug,name,description,leader_name,meeting_info,active,created_at,gender_eligibility"
  : table === "cell_groups" ? "id,name,area,landmark,meeting_day,meeting_time,is_public,active,created_at" : "*";

const { data, error } = await sb.from(table)
  .update(patch)
  .eq("id", id)
  .select(columns)
  .single();
    if (error) throw error;
    if (table === "profiles" && state.profile && state.profile.id === id) state.profile = data;
    return data;
  }
  async function remove(table, id) {
    if (mode === "none") throw new Error("no-backend");
    if (mode === "demo") { store.tables[table] = (store.tables[table] || []).filter((x) => x.id !== id); saveStore(); return; }
    const { error, count } = await sb.from(table).delete({ count: "exact" }).eq("id", id);
    if (error) throw error;
    if (count !== 1) throw new Error("Deletion not confirmed. Record may be missing or access denied.");
  }
  async function upload(file, folder) {
    if (mode === "supabase") {
      const path = (folder || "files") + "/" + Date.now() + "-" + file.name.replace(/[^A-Za-z0-9._-]/g, "_");
      const { error } = await sb.storage.from("media").upload(path, file, { upsert: false });
      if (error) throw error;
      return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
    }
    if (mode === "demo" && file.size < 700000) {
      return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(file); });
    }
    throw new Error("Uploads need the database to be connected (demo mode accepts files under 700 KB).");
  }

  /* ---------- auth ---------- */
  const auth = {
    async signUp(o) {
      if (mode === "demo") {
        if (store.users.some((u) => u.email.toLowerCase() === o.email.toLowerCase())) throw new Error("An account with this email already exists.");
        const id = uid();
        store.users.push({ id, email: o.email, password: o.password });
        store.tables.profiles.push({ id, member_no: "ZMHC-" + String(++store.counter.member).padStart(6, "0"), full_name: o.full_name, email: o.email, phone: o.phone || "", role: "member", status: "active", church_location: o.church_location || "", dob: null, anniversary: null, address: "", joined_on: todayIST(), directory_visible: false, show_phone: false, show_email: false, share_dates: false, photo_url: "", created_at: nowISO() });
        store.session = id; saveStore();
        state.user = store.users.find((u) => u.id === id); await refreshProfile(); emit();
        return { needsConfirm: false };
      }
      if (mode !== "supabase") throw new Error("Member registration opens when the church connects its database.");
      const { data, error } = await sb.auth.signUp({ email: o.email, password: o.password, options: { data: { full_name: o.full_name, phone: o.phone || "", church_location: o.church_location || "" } } });
      if (error) throw error;
      return { needsConfirm: !data.session };
    },
    async signIn(email, password) {
      if (mode === "demo") {
        const u = store.users.find((x) => x.email.toLowerCase() === email.toLowerCase() && x.password === password);
        if (!u) throw new Error("Incorrect email or password.");
        store.session = u.id; saveStore(); state.user = u; await refreshProfile(); emit();
        return;
      }
      if (mode !== "supabase") throw new Error("Member login opens when the church connects its database.");
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await applySession(data.session);
      emit();
      return state.accountAccess;
    },
    async signOut() {
      if (mode === "demo") { store.session = null; saveStore(); } else if (mode === "supabase") { const { error } = await sb.auth.signOut(); if (error) throw error; }
      clearIdentity(); emit();
    },
   async resetPassword(email) {
  if (mode === "demo") return;
  if (mode !== "supabase") throw new Error("Not available yet.");
  const { error } = await sb.auth.resetPasswordForEmail(email, {
    redirectTo: "https://zigoministries.org/"
  });
  if (error) throw error;
},
async updatePassword(password) {
  if (mode !== "supabase") throw new Error("Not available yet.");
  const access = await accountRpc("get_my_account_access");
  if (access?.must_change_password !== false) throw new Error("Use mandatory password setup or contact the administrator.");
  const { error } = await sb.auth.updateUser({ password });
  if (error) throw error;
}
  };
  // Account operations are authorized on the server, never by UI role alone.
  async function accountRpc(name, args = {}) {
    if (mode !== "supabase" || !sb || !state.user) throw new Error("Sign in to the live website first.");
    const { data, error } = await sb.rpc(name, args);
    if (error) throw error;
    return data;
  }
  async function accountEdge(name, body) {
    if (mode !== "supabase" || !sb || !state.user) throw new Error("Sign in to the live website first.");
    const { data, error } = await sb.auth.getSession();
    if (error || !data?.session?.access_token || data.session.user.id !== state.user.id) throw new Error("Sign in again.");
    const response = await fetch(CONFIG.supabase.url.replace(/\/$/, "") + "/functions/v1/" + name, {
      method: "POST", cache: "no-store", redirect: "error",
      headers: { apikey: CONFIG.supabase.anonKey, Authorization: "Bearer " + data.session.access_token, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || result?.success !== true) {
      const err = new Error(typeof result?.error === "string" ? result.error : "Account operation unsuccessful. Check account status before retrying.");
      err.status = response.status;
      // Retain only recovery metadata; never attach returned credentials.
      for (const k of ["code", "reason", "profile_id", "request_id", "audit_id", "manual_recovery_required", "password_reissue_required"]) {
        if (result && Object.hasOwn(result, k)) err[k] = result[k];
      }
      throw err;
    }
    return result;
  }
  const accounts = Object.freeze({
    getAccess: () => accountRpc("get_my_account_access"),
    refreshAccess: async () => { await refreshProfile(); emit(); return state.accountAccess; },
    getPending: () => accountRpc("get_pending_registrations"),
    review: (profileId, decision) => {
      if (!["approve", "reject"].includes(decision)) throw new Error("Invalid registration decision.");
      return accountRpc("review_member_registration", { p_profile_id: profileId, p_decision: decision });
    },
    create: (payload) => accountEdge("create-member-account", payload),
    completePassword: async (currentPassword, newPassword, confirmPassword) => {
      const result = await accountEdge("complete-member-password", { current_password: currentPassword, new_password: newPassword, confirm_password: confirmPassword });
      // Completion requires a new login even if server-side revocation failed.
      try {
        const { error } = await sb.auth.signOut({ scope: "local" });
        if (error) throw error;
      } catch (_) {
        // Server completion succeeded; report local logout separately.
        result.local_logout_failed = true;
      } finally { clearIdentity(); emit(); }
      return result;
    },
    reissue: (payload) => accountEdge("reissue-member-password", { ...payload, confirm: "REISSUE_PASSWORD" }),
    checkArchival: (profileId) => accountRpc("check_account_archival", { p_profile_id: profileId }),
    delete: (profileId, confirmation) => {
      if (confirmation !== "PERMANENT_DELETE") throw new Error("Explicit deletion confirmation required.");
      return accountEdge("delete-member-account", { profile_id: profileId, confirm: confirmation });
    }
  });
  // Secure ministry functions: authorization is enforced by Supabase.
  async function ministryRpc(name, args) {
    if (mode !== "supabase" || !state.user) {
      throw new Error("Sign in to the live website to access ministry records.");
    }
    const { data, error } = await sb.rpc(name, args);
    if (error) throw error;
    return data;
  }
  async function lookupMinistryMember(slug, memberNo) {
    return (await ministryRpc("lookup_ministry_member", {
      p_ministry_slug: slug, p_member_no: String(memberNo || "").trim()
    })) || [];
  }
  async function getMinistryMemberNames(slug) {
    return (await ministryRpc("get_ministry_member_names", {
      p_ministry_slug: slug
    })) || [];
  }
  async function getMinistryLeaderPhone(slug) {
    return await ministryRpc("get_ministry_leader_phone", {
      p_ministry_slug: slug
    });
  }
  async function cellRpc(name, args) {
    if (mode !== "supabase" || !sb) throw new Error("Cell groups require the live database.");
    if (name !== "get_public_cell_group_leaders" && (!state.user || !state.accountAccess?.access_allowed)) throw new Error("Portal access required.");
    const {data,error} = await sb.rpc(name,args);
    if(error) throw error;
    return data;
  }
  const cells = {
    roster: id => cellRpc("get_cell_group_roster", {p_cell_group_id:id}),
    lookup: (id,no) => cellRpc("lookup_cell_group_member", {p_cell_group_id:id,p_member_no:no}),
    contacts: id => cellRpc("get_cell_group_leader_contacts", {p_cell_group_id:id}),
    publicLeaders: id => cellRpc("get_public_cell_group_leaders", {p_cell_group_id:id}),
    enroll: (id,person,role) => cellRpc("enroll_cell_group_member", {p_cell_group_id:id,p_profile_id:person,p_role:role}),
    remove: (id,person) => cellRpc("remove_cell_group_member", {p_cell_group_id:id,p_profile_id:person}),
    transfer: (person,id) => cellRpc("transfer_cell_group_member", {p_profile_id:person,p_destination_group_id:id})
  };
  const role = () => (state.profile && state.profile.role) || null;
  return {
    get mode() { return mode; }, state, init, list, view, insert, insertReturning, update, remove, upload, auth, accounts,
    get accountAccess() { return state.accountAccess; },
    lookupMinistryMember, getMinistryMemberNames, getMinistryLeaderPhone, cells,
    onChange: (fn) => listeners.add(fn), refreshProfile,
    get user() { return state.user; }, get profile() { return state.profile; },
    role, isStaff: () => ["leader", "admin", "pastor"].includes(role()), isAdmin: () => ["admin", "pastor"].includes(role()),
    reset() { if (mode === "demo") { localStorage.removeItem(KEY); store = seed(); saveStore(); clearIdentity(); emit(); } }
  };
})();

/* Safe read used by public pages: never throws, falls back to a default. */
async function safeList(table, o, fallback) {
  try { return await DB.list(table, o); } catch (e) { console.warn("Could not load " + table, e); return fallback || []; }
}
