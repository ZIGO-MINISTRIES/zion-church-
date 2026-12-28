const DB = (() => {
const cfg=CONFIG.supabase, managedStack=(location.origin==="https://www.zigoministries.org"&&CONFIG.environment==="production"&&CONFIG.supabase.url==="https://hzrjqdiqghmvhrewwvlf.supabase.co"), validatedUploads=managedStack, mode=managedStack?"supabase":"none";
  let initialized = false;
  let authEpoch = 0;
  let recovery = false;
  let recoveryUser = null;
  const listeners = new Set();
  const state = { user: null, profile: null, accountAccess: null };
  let accessRevision = 0;
  let sb = null;
  const uid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "id" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  const nowISO = () => new Date().toISOString();
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const emit = () => listeners.forEach((fn) => { try { fn(state); } catch (e) { console.error(e); } });

  /* ===================== PUBLIC API ===================== */
  async function init() {
    if (mode === "supabase" && !initialized) {
      await loadScript("assets/vendor/supabase.js");
      sb = window.supabase.createClient(cfg.url, cfg.anonKey, { auth: {
storageKey:"zion-admin"+(Site.frame?"-preview":""),storage:sessionStorage,persistSession:!CONFIG.staticPublic&&!Site.frame,
autoRefreshToken:!CONFIG.staticPublic&&!Site.frame,detectSessionInUrl:false
      }});
      if(CONFIG.staticPublic){initialized=true;return state;}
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
    if(table==="membership_records" && !o.limit && o.offset===undefined){
      const rows=[],actor=state.user?.id;
      if(!actor||role()!=="admin")throw Error("Administrator required.");
      while(true){
        const chunk=await list(table,{...o,offset:rows.length,limit:200});
        if(state.user?.id!==actor)throw Error("Session changed.");
        rows.push(...chunk);
        if(chunk.length<200)return rows;
      }
    }
    if (mode === "none") return table === "sermons" ? clone(D.sermons) : [];
   const columns = table === "ministries"
  ? "id,slug,name,description,leader_name,meeting_info,active,created_at,gender_eligibility"
  : table === "cell_groups" ? "id,name,area,landmark,meeting_day,meeting_time,is_public,active,created_at" : "*";
let q = sb.from(table).select(o.summaryOnly&&["requests","testimonies","prayer_requests"].includes(table)?"id":table==="media_items" && o.albumIndex ? "id,title,url,kind,is_published" : columns); if(table==="media_items" && o.legacyGallery) q=q.not("url","like","%#events/gallery/%"); if(table==="media_items" && o.albumIndex) q=q.like("url","%#events/gallery/%");
    Object.entries(o.filter || {}).forEach(([k, v]) => { q = Array.isArray(v) ? q.in(k, v) : v === null ? q.is(k, null) : q.eq(k, v); });
    if (o.search && o.search.q) {
      const s = o.search.q.replace(/[,()%*]/g, " ").trim();
      if (s) q = q.or(o.search.cols.map((c) => c + ".ilike.%" + s + "%").join(","));
    }
    if(table==="events"&&o.startsAfter)q=q.gt("starts_at",o.startsAfter); if (o.order) q = q.order(o.order[0], { ascending: !!o.order[1] });
    if (o.offset!==undefined) q=q.order("id").range(o.offset,o.offset+o.limit-1);
    else if (o.limit) q = q.limit(o.limit);
    const { data, error, status } = await q;
    if (error && status>=500) {
      await new Promise(resolve=>setTimeout(resolve,350));
      const retry=await q;
      if(retry.error)throw retry.error;
      return retry.data||[];
    }
    if (error) throw error;
    return data || [];
  }
  async function view(name) {
    if (mode === "none") return [];
    const endpoint = name === "directory" ? "zion_directory" : name === "celebrations" ? "zion_celebrations" : null;
    const epoch = authEpoch;
    const id = state.user?.id;
    if (endpoint && (!id || state.accountAccess?.access_allowed !== true)) throw new Error("Portal access required.");
    const { data, error } = endpoint ? await sb.rpc(endpoint, {}) : await sb.from(name).select("*");
    if (endpoint && (epoch !== authEpoch || state.user?.id !== id || state.accountAccess?.access_allowed !== true)) throw new Error("Session changed.");
    if (error) throw error;
    return data || [];
  }
  async function insert(table, row) {
    if (["donations","giving_orders"].includes(table)) throw new Error(t("giving.off"));
    if (mode === "none") throw new Error("no-backend");
    if (Array.isArray(row)) {
      const { error } = await sb.from(table).insert(row);
      if (error) throw error;
      return row;
    }
    /* Public forms insert without reading the row back (anonymous visitors are not allowed to read it). */
    const { error } = await sb.from(table).insert(row);
    if (error) throw Error(error.code==="23505"?"Already submitted. Please contact the church for changes.":"Submission could not be confirmed. Please contact the church before retrying.");
    return row;
  }
  async function insertReturning(table, row) {
    if (["donations","giving_orders"].includes(table)) throw new Error(t("giving.off"));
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
    if (["donations","giving_orders"].includes(table)) throw new Error(t("giving.off"));
    if (mode === "none") throw new Error("no-backend");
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
    if (["donations","giving_orders"].includes(table)) throw new Error(t("giving.off"));
    if (mode === "none") throw new Error("no-backend");
    const { error, count } = await sb.from(table).delete({ count: "exact" }).eq("id", id);
    if (error) throw error;
    if (count !== 1) throw new Error("Deletion not confirmed. Record may be missing or access denied.");
  }
  async function validateImage(file) {
    if (!file || file.size <= 0 || file.size > 10000000) throw new Error("Image must be between 1 byte and 10 MB.");
    const b = new Uint8Array(await file.slice(0,12).arrayBuffer());
    const png = [137,80,78,71,13,10,26,10].every((v,i)=>b[i]===v);
    const jpg = b[0]===255 && b[1]===216 && b[2]===255;
    const webp = String.fromCharCode(...b.slice(0,4))==="RIFF" && String.fromCharCode(...b.slice(8,12))==="WEBP";
    if (!((file.type==="image/png" && png)||(file.type==="image/jpeg" && jpg)||(file.type==="image/webp" && webp))) throw new Error("Only JPEG, PNG and WebP images are accepted.");
  }
  const isLocalStack = () => managedStack;
  async function checkedUpload(kind,file) {
throw Error("Administrator workstation required.");
  }
  async function memberMedia(file) {
    if(role()!=="admin"||!validatedUploads)throw Error("Administrator required.");
    await validateImage(file);
    return checkedUpload("member",file);
  }
  async function removePhoto(path) {
    const actor=state.user?.id;
    if(!managedStack || !actor || !state.accountAccess?.access_allowed || !path.startsWith(actor+"/") ||
      !/^[a-f0-9-]{36}\/[a-f0-9-]{36}\.(jpg|png|webp)$/.test(path)) throw new Error("Invalid photo");
    const result=await sb.from("profiles").update({photo_url:null}).eq("id",actor).eq("photo_url",path).select("id").single();
    if(result.error) throw result.error;
    const {error,data}=await sb.storage.from("zion-member-images").remove([path]);
    await refreshProfile();
    if(error || !data?.length) throw new Error("Private file cleanup needs review.");
  }
  async function retireAttachment(table,row,next=null) {
    if(!managedStack || state.profile?.role!=="admin") return;
    const field={sermons:"notes_url",media_items:"url",events:"poster_url"}[table];
    if(!field || !row[field] || (next && (!(field in next) || next[field]===row[field]))) return;
    let path=row[field], bucket="sermon-notes";
    if(field!=="notes_url"){
      bucket="zion-public-images";
      const prefix=CONFIG.supabase.url+"/storage/v1/object/public/"+bucket+"/";
      if(!path.startsWith(prefix)) return;
      path=path.slice(prefix.length);
      if(!/^promotional\/[a-f0-9-]{36}\.(jpg|png|webp)$/.test(path)) return;
    } else if(!/^notes\/[a-f0-9-]{36}\.(pdf|txt|jpg|png|webp)$/.test(path)) return;
    try {
      const {error,data}=await sb.storage.from(bucket).remove([path]);
      if(error || !data?.length) throw new Error();
    } catch { toast("Previous attachment retained. Check shared references.", "bad"); }
  }
  async function readMemberMedia(path) {
    if (mode !== "supabase" || !sb || !state.user || state.accountAccess?.access_allowed !== true) throw new Error("Portal access required.");
    const uuid = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
    if (typeof path !== "string" || !new RegExp("^" + uuid + "/" + uuid + "\\.(jpg|png|webp)$").test(path)) throw new Error("Invalid private image path.");
    const epoch = authEpoch, actor = state.user.id;
    if (path.split("/")[0] !== actor && state.profile?.role !== "admin") throw new Error("Private image access denied.");
    const {data, error} = await sb.storage.from("zion-member-images").download(path);
    if (epoch !== authEpoch || state.user?.id !== actor || state.accountAccess?.access_allowed !== true) throw new Error("Session changed.");
    if (error) throw error;
    return data; // Blob only; never persist a public or signed URL.
  }
  async function downloadNotes(path){
    if(!managedStack || !/^notes\/[a-f0-9-]{36}\.(pdf|txt|jpg|png|webp)$/.test(path))throw new Error("Invalid notes path");
    const {data,error}=await sb.storage.from("sermon-notes").download(path);
    if(error)throw error;
    return data;
  }
  async function upload(file, folder) {
    if(managedStack && folder==="notes_url"){
      if(state.profile?.role!=="admin" || !state.accountAccess?.access_allowed) throw new Error("Administrator required.");
      if(!file.size || file.size>10000000) throw new Error("Choose a file up to 10 MB.");
      const ext={"text/plain":"txt","application/pdf":"pdf","image/jpeg":"jpg","image/png":"png","image/webp":"webp"}[file.type];
      if(!ext) throw new Error("Choose text, PDF, JPEG, PNG or WebP.");
      if(file.type.startsWith("image/")) await validateImage(file);
      if(ext==="pdf" && await file.slice(0,5).text()!=="%PDF-") throw new Error("Invalid PDF.");
      if(ext==="txt") new TextDecoder("utf-8",{fatal:true}).decode(await file.arrayBuffer());
      if(validatedUploads)return checkedUpload("notes",file);
      const path="notes/"+crypto.randomUUID()+"."+ext;
      const {error}=await sb.storage.from("sermon-notes").upload(path,file,{upsert:false});
      if(error)throw error;
      return path;
    }
    if (file && (file.type.startsWith("image/") || ["url","poster_url"].includes(folder))) await validateImage(file);
    if (mode === "supabase") {
      if (!managedStack || !["url","poster_url"].includes(folder) || state.profile?.role !== "admin" || !state.accountAccess?.access_allowed) {
        throw new Error("Only an administrator may upload approved promotional images.");
      }
      if (!window.confirm("Publish this approved promotional image publicly? Do not upload private member photos.")) {
        throw new Error("Upload cancelled.");
      }
      const ext = {"image/jpeg":"jpg","image/png":"png","image/webp":"webp"}[file.type];
      const path = validatedUploads?await checkedUpload("poster",file):"promotional/" + crypto.randomUUID() + "." + ext;
      const bucket = sb.storage.from("zion-public-images");
      const { error } = validatedUploads?{}:await bucket.upload(path,file,{upsert:false});
      if (error) throw error;
      return bucket.getPublicUrl(path).data.publicUrl;

    }
throw Error("Upload unavailable.");
  }

  /* ---------- auth ---------- */
  const auth = {
  };
  // Account operations are authorized on the server, never by UI role alone.
  async function accountRpc(name, args = {}) {
    if (mode !== "supabase" || !sb || !state.user) throw new Error("Sign in to the live website first.");
    const { data, error } = await sb.rpc(name, args);
    if (error) throw error;
    return data;
  }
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
    get mode() { return mode; }, get recovery() { return recovery; }, state, init, list, view, insert, insertReturning, update, remove, upload, downloadNotes, isLocalStack, memberMedia, readMemberMedia, removePhoto, retireAttachment, auth,
    get accountAccess() { return state.accountAccess; },
    lookupMinistryMember, getMinistryMemberNames, getMinistryLeaderPhone, cells,
    onChange: (fn) => listeners.add(fn), refreshProfile,
    get user() { return state.user; }, get profile() { return state.profile; },
    role, isStaff: () => role()==="admin", isAdmin: () => role()==="admin",
  };
})();

/* Safe read used by public pages: never throws, falls back to a default. */
async function safeList(table, o, fallback) {
  try { return await DB.list(table, o); } catch (e) { console.warn("Could not load " + table, e); return fallback || []; }
}