/* Zion Miracle Harvest Church | ZIGO Ministries — UI kit: fields, forms, tables, CRUD, tabs. */
const TONES = {
  ok: ["approved", "paid", "active", "done", "joined", "answered", "published", "member", "true"],
  warn: ["pending", "new", "in-progress", "contacted", "visited-again", "leader"],
  bad: ["rejected", "failed", "inactive", "not-interested", "false"],
  info: ["admin", "pastor", "financial", "project"]
};
const toneOf = (v) => { const s = String(v).toLowerCase(); return Object.keys(TONES).find((k) => TONES[k].includes(s)) || "info"; };
const badge = (v) => h("span", { class: "badge " + toneOf(v) }, cap(v));

function tabsBar(items, active, onPick, label) {
  const bar = h("div", { class: "tabs", role: "tablist", "aria-label": label || "Sections" });
  items.forEach((it) => bar.append(h("button", { class: "tab", type: "button", role: "tab", ...(Site.frame&&it.href?{"data-editor-tab":it.href}:{}), "aria-selected": it.id === active ? "true" : "false", onclick: () => onPick(it.id) }, it.label)));
  return bar;
}

/* ---------- a single form field ---------- */
async function refOptions(table) {
  const rows = await safeList(table, { order: table === "events" ? ["starts_at", false] : null, limit: 500 });
  const lab = (r) => table === "profiles" ? r.full_name + (r.member_no ? " (" + r.member_no + ")" : "") : table === "events" ? r.title : r.name || r.title || r.id;
  return rows.map((r) => [r.id, lab(r)]).sort((a, b) => a[1].localeCompare(b[1]));
}
function buildField(d, value, opts) {
  opts = opts || {};
  const id = "f" + Math.random().toString(36).slice(2, 8);
  let control, get;
  const dis = !!d.readonly;
  if (d.t === "bool") {
    control = h("input", { type: "checkbox", id, checked: !!value, disabled: dis });
    get = () => control.checked;
    const row = h("label", { class: "check", for: id }, control, h("span", null, d.l));
    return { wrap: h("div", { class: "field" }, row, d.help ? h("p", { class: "help" }, d.help) : null), get, control };
  }
  if (d.t === "textarea") { control = h("textarea", { id, rows: d.rows || 4, maxLength: 3000, placeholder: d.ph || "", disabled: dis }); control.value = value || ""; get = () => control.value.trim(); }
  else if (d.t === "select") {
    control = h("select", { id, disabled: dis });
    (d.options || []).forEach((o) => control.append(h("option", { value: o, selected: o === value }, o === "" ? "None" : cap(o))));
    if (!value && d.placeholderOption) control.prepend(h("option", { value: "", selected: true }, d.placeholderOption));
    get = () => control.value;
  } else if (d.t === "ref") {
    control = h("select", { id, disabled: dis }, h("option", { value: "" }, "Loading…"));
    refOptions(d.ref).then((opts) => {
      clear(control);
      control.append(h("option", { value: "" }, d.req ? "Choose…" : "None"));
      opts.forEach(([v, l]) => control.append(h("option", { value: v, selected: v === value }, l)));
      if (value) control.value = value;
    });
    get = () => control.value || null;
  } else if (d.t === "number") { control = h("input", { id, type: "number", step: "any", min: "0", disabled: dis }); control.value = value == null ? "" : value; get = () => control.value === "" ? null : Number(control.value); }
  else if (d.t === "date") { control = h("input", { id, type: "date", disabled: dis }); control.value = value ? String(value).slice(0, 10) : ""; get = () => control.value || null; }
  else if (d.t === "datetime") { control = h("input", { id, type: "datetime-local", disabled: dis }); control.value = toLocalInput(value); get = () => fromLocalInput(control.value); }
  else {
    control = h("input", { id, type: d.t === "email" ? "email" : d.t === "tel" ? "tel" : d.t === "url" ? "url" : "text", maxLength: 300, placeholder: d.ph || "", disabled: dis, autocomplete: d.ac || "off" });
    control.value = value || ""; get = () => control.value.trim();
  }
  const kids = [h("label", { for: id }, d.l + (d.req ? " *" : "")), control];
  if (!CONFIG.edgeDesk && d.upload && ((DB.isLocalStack() && DB.role()==="admin" && ["url","poster_url","notes_url"].includes(d.k)))) {
    const pick = h("input", { type: "file", accept:d.k==="notes_url"?".txt,.pdf,.jpg,.jpeg,.png,.webp":"image/jpeg,image/png,image/webp", hidden: true });
    const btn = h("button", { class: "btn soft sm", type: "button", onclick: () => pick.click() }, icon("download", 14), "Upload a file");
    pick.addEventListener("change", async () => {
      if (!pick.files[0]) return;
      btn.disabled = true;
      btn.setAttribute("aria-busy","true");
      const error=h("small",{role:"alert",class:"bad-text"});
      btn.parentElement.querySelector("[role=alert]")?.remove();
      try { control.value = await DB.upload(pick.files[0], d.k); toast("File uploaded", "ok"); } catch (e) { error.textContent=e.message||"Upload failed. Choose a different file.";btn.after(error) }
      finally{btn.removeAttribute("aria-busy");btn.disabled=false;pick.value=""}
    });
    kids.push(h("div", { class: "upload-row" }, btn, pick));
  }
  if (d.help) kids.push(h("p", { class: "help" }, d.help));
  return { wrap: h("div", { class: "field" }, kids), get, control };
}

/* A form built from field definitions. Returns { el, values(), validate() }. */
function buildForm(fields, values, o) {
  o = o || {};
  const built = fields.map((d) => { const v = (values || {})[d.k]; return { d, f: buildField(d, v === undefined ? d.def : v, o) }; });
  const el = h("div", { class: "form-grid" });
  built.forEach(({ d, f }) => { const w = f.wrap; if (d.t === "textarea" || d.wide) w.classList.add("full"); el.append(w); });
  const values_ = () => { const out = {}; built.forEach(({ d, f }) => { out[d.k] = f.get(); }); return out; };
  const validate = () => {
    let ok = true;
    built.forEach(({ d, f }) => {
      const v = f.get();
      const missing = d.req && (v === "" || v === null || v === undefined || v === false && d.t !== "bool");
      const invalidEmail=o.publicForm&&d.t==="email"&&f.control.validity.typeMismatch;
      const bad=missing||invalidEmail;
      f.wrap.classList.toggle("invalid", !!bad);
      if(bad)ok=false;
      f.control?.setAttribute("aria-invalid",String(Boolean(bad)));
      const msg=f.wrap.querySelector(".field-error");
      if(!bad)msg?.remove();
      else {
        const message=invalidEmail?ds("Enter a valid email address.","ಮಾನ್ಯ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.","मान्य ईमेल पता दर्ज करें।"):
          o.publicForm?ds("Please complete this field.","ದಯವಿಟ್ಟು ಈ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಿ.","कृपया यह जानकारी भरें।"):"Please complete this field.";
        if(msg)msg.textContent=message;
        else f.wrap.append(h("small",{class:"field-error bad-text",role:"alert"},message));
      }
    });
    return ok;
  };
  return { el, values: values_, validate };
}

/* ---------- public forms (database first, WhatsApp as a fallback) ---------- */
function formSuccess(title, text, extra) {
  return h("div", { class: "card success", role: "status" }, h("div", { class: "ok-dot" }, icon("check", 22)), h("h3", null, title), h("p", null, text), extra || null);
}
function publicForm(cfg) {
  const me = DB.profile;
  const pre = (d) => d.k === "name" && me ? me.full_name : d.k === "phone" && me ? me.phone : d.k === "email" && me ? me.email : "";
  const fields = cfg.fields.map((d) => Object.assign({}, d, { ac: d.k === "name" ? "name" : d.k === "phone" ? "tel" : d.k === "email" ? "email" : "off" }));
  const form = buildForm(fields, Object.fromEntries(fields.map((d) => [d.k, pre(d)])), {publicForm:true});
  const status = h("p", { class: "note", role: "status" });
  const consent = cfg.consent ? buildField({ k: "_c", l: cfg.consent, t: "bool" }, false) : null;
  const send = h("button", { class: "btn primary", type: "submit" }, cfg.submit || "Send", icon("arrow", 16));
  const root = h("div");
  const box = h("form", { class: "card form-card", novalidate: true });
  const prayer=cfg.table==="prayer_requests";
  if (cfg.heading) box.append(h("h3", null, cfg.heading));
  if (cfg.intro) box.append(h("p", { class: "muted" }, cfg.intro));
  box.append(form.el);
  if (!prayer) box.append(h("p",{class:"help"},({en:"Church administrators review submissions. Only material you consent to share may be published after review.",kn:"ಚರ್ಚ್ ನಿರ್ವಾಹಕರು ಅರ್ಜಿಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ. ನಿಮ್ಮ ಒಪ್ಪಿಗೆ ಇರುವ ವಿಷಯವನ್ನು ಮಾತ್ರ ಪರಿಶೀಲನೆಯ ನಂತರ ಪ್ರಕಟಿಸಬಹುದು.",hi:"चर्च प्रशासक जानकारी की समीक्षा करते हैं। आपकी सहमति से ही समीक्षा के बाद सामग्री प्रकाशित की जा सकती है।"})[lang]));
  if (consent) {
    if(prayer)consent.control.required=true;
    if(prayer)consent.control.onchange=()=>{consent.wrap.classList.remove("invalid");status.textContent=""};
    box.append(consent.wrap);
  }
  if(prayer){
    box.classList.add("wall-request");
    status.tabIndex=-1;
    box.append(status);
  }
  box.append(h("div", { class: "row" }, send));
  if(!prayer)box.append(status);
  if (DB.mode === "none" && !cfg.confidential) box.append(h("p", { class: "help" }, "Your message will open in WhatsApp so it reaches the church team."));
  box.addEventListener("submit", async (e) => {
    e.preventDefault();
    if(send.disabled)return;
    status.textContent = "";
    if (!form.validate()) { status.textContent = prayer?ds("Please enter your prayer request.","ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರಾರ್ಥನಾ ವಿನಂತಿಯನ್ನು ಬರೆಯಿರಿ.","कृपया अपना प्रार्थना अनुरोध लिखें।"):ds("Please check the highlighted fields.","ಗುರುತಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.","कृपया चिह्नित जानकारी जाँचें।");
      box.querySelector("[aria-invalid=true]")?.focus();
      return; }
    if (consent && !consent.get()) { status.textContent = prayer?ds("Please allow the prayer team to read your request. Public sharing is optional.","ತಂಡಕ್ಕೆ ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಓದಲು ಅನುಮತಿಸಿ. ಸಾರ್ವಜನಿಕ ಹಂಚಿಕೆ ಐಚ್ಛಿಕ.","कृपया टीम को अनुरोध पढ़ने की अनुमति दें। सार्वजनिक रूप से साझा करना वैकल्पिक है।"):ds("Please tick the box to continue.","ಮುಂದುವರಿಯಲು ಪೆಟ್ಟಿಗೆಯನ್ನು ಗುರುತಿಸಿ.","आगे बढ़ने के लिए बॉक्स पर निशान लगाएँ।");
      consent.wrap.classList.add("invalid");consent.control.focus();return; }
    const vals = form.values();
    send.disabled = true;
    status.textContent=ds("Sending…","ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…","भेज रहे हैं…");
    try {
      let via = "db";
      try { await DB.insert(cfg.table || "requests", cfg.row(vals)); }
      catch (err) {
        if (err.message === "no-backend" && !cfg.confidential) { via = "wa"; window.open(waLink(cfg.wa(vals)), "_blank", "noopener"); }
        else throw err;
      }
      root.replaceChildren(formSuccess(cfg.successTitle || "Thank you", via === "wa" ? "WhatsApp has opened with your message. Please press send there so it reaches us." : (cfg.success || "We have received your message and will be in touch soon."), cfg.after || null));
      if(prayer){const message=root.firstElementChild;message.tabIndex=-1;message.focus();}
      if (via === "db") toast("Sent", "ok");
    } catch (err) {
      if(prayer){
        status.textContent=ds("We could not confirm delivery. Check your connection before trying again. Your request is still here.","ತಲುಪಿರುವುದು ಖಚಿತವಾಗಿಲ್ಲ. ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ. ವಿನಂತಿ ಇಲ್ಲೇ ಇದೆ.","अनुरोध भेजने की पुष्टि नहीं हुई। अपना कनेक्शन जाँचें। आपका अनुरोध यहाँ सुरक्षित है।");
        status.focus();
      }else status.textContent=err.code==="23505"?
        ds("An application with those details has already been received.","ಈ ವಿವರಗಳ ಅರ್ಜಿ ಈಗಾಗಲೇ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.","इन विवरणों वाला आवेदन पहले ही मिल चुका है।"):
        ds("Could not send your request. Please try again later.","ವಿನಂತಿಯನ್ನು ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.","अनुरोध नहीं भेजा जा सका। कृपया बाद में फिर से प्रयास करें।");
      send.disabled = false;
    }
  });
  root.append(box);
  return root;
}
/* Shortcut for the common "contact the church" request (stored in the requests inbox). */
function requestForm(kind, o) {
  o = o || {};
  const fields = [
    f("name", ds("Your name","ನಿಮ್ಮ ಹೆಸರು","आपका नाम"), "text", { req: 1 }),
    f("phone", ds("Phone","ದೂರವಾಣಿ","फ़ोन"), "tel", { req: !o.noPhoneRequired }),
    f("email", o.requireEmail?ds("Email","ಇಮೇಲ್","ईमेल"):ds("Email (optional)","ಇಮೇಲ್ (ಐಚ್ಛಿಕ)","ईमेल (वैकल्पिक)"), "email",{req:!!o.requireEmail})
  ].concat(o.fields || [], [f("details", o.messageLabel||ds("Message","ಸಂದೇಶ","संदेश"), "textarea", { rows: 4 })]);
  return publicForm({
    confidential:["membership","pastor","counselling","member_care"].includes(kind), heading: o.heading, intro: o.intro, fields, submit: o.submit, consent: o.consent || ds("I agree that the church team may contact me about this.","ಈ ವಿಷಯದ ಕುರಿತು ಚರ್ಚ್ ತಂಡವು ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.","मैं सहमत हूँ कि चर्च की टीम इस विषय में मुझसे संपर्क कर सकती है।"),
    row: (v) => { const extra = (o.fields || []).map((d) => d.l + ": " + (v[d.k] || "-")).join("\n"); return { kind, name: v.name, phone: v.phone, email: v.email, details: (o.prefix || "") + (extra ? extra + "\n\n" : "") + (v.details || ""), status: "new", profile_id: DB.user ? DB.user.id : null }; },
    wa: (v) => (o.prefix || "") + (KIND_LABEL[kind] || "Request") + " — " + v.name + "\nPhone: " + v.phone + (v.email ? "\nEmail: " + v.email : "") + "\n" + (o.fields || []).map((d) => d.l + ": " + (v[d.k] || "-")).join("\n") + "\n\n" + (v.details || ""),
    success: o.success, successTitle: o.successTitle, after: o.after
  });
}

/* ---------- tables ---------- */
function cellValue(d, v, refMap) {
  if (v === null || v === undefined || v === "") return "—";
  if (d.t === "bool") return v ? "Yes" : "No";
  if (d.t === "date") return fmtDate(v);
  if (d.t === "datetime") return fmtDateTime(v);
  if (d.t === "ref") return (refMap[d.ref] && refMap[d.ref][v]) || "—";
  if (d.t === "url") return h("a", { href: v, target: "_blank", rel: "noopener" }, "Open link");
  if (d.t === "number" && /amount|raised|goal/.test(d.k)) return money(v);
  if (d.t === "select" && /status|role|kind|audience/.test(d.k)) return badge(KIND_LABEL[v] || v);
  const s = String(v);
  return s.length > 90 ? s.slice(0, 90) + "…" : s;
}
const colDef = (res, k) => res.fields.find((x) => x.k === k) || (k === "created_at" ? { k, l: "Date", t: "datetime" } : k === "member_no" ? { k, l: "Member no.", t: "text" } : { k, l: cap(k), t: "text" });

/* ---------- generic CRUD view ---------- */
function crud(key, o) {
  o = o || {};
  const res = RES[key];
  const root = h("div", { class: "crud" });
  const cols = (o.cols || res.list).map((k) => colDef(res, k));
    const canAdd = o.canAdd !== false;    const canEdit = (row) =>     typeof o.canEdit === "function"       ? o.canEdit(row)       : o.canEdit !== false;    const canDelete = (row) =>     typeof o.canDelete === "function"       ? o.canDelete(row)       : o.canDelete !== false;
  let rows = [], refMap = {}, query = "", statusPick = "all";
  const batchSize=200;
  let offset=0,more=false,loading=false,generation=0;
  const statusField = res.fields.find((x) => x.k === "status" && x.t === "select");
  const search = h("input", { type: "search", placeholder: "Search…", "aria-label": "Search " + res.label, oninput: debounce((e) => { query = e.target.value.toLowerCase(); draw(); }, 150) });
  const pick = statusField ? h("select", { "aria-label": "Filter by status", onchange: (e) => { statusPick = e.target.value; draw(); } }, h("option", { value: "all" }, "All statuses"), statusField.options.map((x) => h("option", { value: x }, cap(x)))) : null;
  const count = h("span", { class: "muted small", role:"status" });
  const exportCsv=o.private?null:h("button",{class:"btn soft sm",type:"button",disabled:true,
    onclick:()=>saveFile(key+".csv",toCSV(filtered(),cols.map(c=>({k:c.k,l:c.l}))),"text/csv")},icon("download",14),"Export CSV");
  const moreRecords=h("button",{class:"btn ghost sm",type:"button",hidden:true,onclick:()=>loadBatch(false)},"Load more records");
  const tools = h("div", { class: "toolbar" }, h("div", { class: "search-box" }, icon("search", 16), search), pick, count, h("span", { class: "grow" }), o.toolbar || null,
    moreRecords,exportCsv,
    canAdd ? h("button", { class: "btn primary sm", type: "button", onclick: () => openForm(null) }, icon("plus", 14), "Add " + res.singular.toLowerCase()) : null);
  const wrap = h("div", { class: "tbl-wrap" });
  if (o.title) root.append(h("h3", { class: "crud-title" }, o.title));
  root.append(tools, wrap);

  const sortable=cols.filter(c=>!["actions","html","attachment"].includes(c.k));
  const order=h("select",{"aria-label":"Sort "+res.label,onchange:()=>draw()},
    h("option",{value:""},"Default order"),sortable.flatMap(c=>[
      h("option",{value:c.k},c.l+" · ascending"),
      h("option",{value:"-"+c.k},c.l+" · descending")
    ]));
  if(sortable.length)tools.insertBefore(order,count);
  const read=(record,c)=>c.t==="ref"?(refMap[c.ref]?.[record[c.k]]??""):record[c.k]??"";
  const compare=new Intl.Collator(undefined,{numeric:true,sensitivity:"base"});
  const filtered = () => {
    const result=rows.filter(r=>{
      if(statusPick!=="all"&&r.status!==statusPick)return false;
      if(!query)return true;
      return (res.search||cols.map(c=>c.k)).some(k=>String(r[k]??"").toLowerCase().includes(query))||
        cols.some(c=>c.t==="ref"&&String(read(r,c)).toLowerCase().includes(query));
    });
    if(!order.value)return result;
    const descending=order.value.startsWith("-");
    const column=sortable.find(c=>c.k===(descending?order.value.slice(1):order.value));
    return result.sort((a,b)=>(descending?-1:1)*compare.compare(String(read(a,column)),String(read(b,column))));
  };
  let page=0,previousQuery="";
  function draw() {
    const list = filtered();
    const signature=query+"|"+statusPick+"|"+order.value;
    if(signature!==previousQuery)page=0;
    previousQuery=signature;
    page=Math.min(page,Math.max(0,Math.ceil(list.length/20)-1));
    count.textContent=list.length+" of "+rows.length+(more?" loaded · load more to search the remaining records":"");
    moreRecords.hidden=!more;moreRecords.disabled=loading;
    if(exportCsv)exportCsv.disabled=loading||more||!list.length;
    clear(wrap);
    if (!list.length) { wrap.append(h("div", { class: "empty" }, h("p", null, rows.length ? "Nothing matches your search." : "Nothing here yet."))); return; }
    const head = h("tr", null, cols.map((c) => h("th", { scope: "col" }, c.l)), h("th", { scope: "col", class: "actions-col" }, "Actions"));
    const body = list.slice(page*20,page*20+20).map((r) => {
      const acts = h("td", { class: "actions-col" });
      (o.actions || []).forEach((a) => { if (!a.show || a.show(r)) acts.append(h("button", { class: "btn soft sm", type: "button", onclick: async () => { try { await a.fn(r, load); } catch (e) { toast(e.message || "Failed", "bad"); } } }, a.label)); });
      if (canEdit(r)) acts.append(h("button", { class: "icon-btn", type: "button", "aria-label": "Edit", title: "Edit", onclick: () => openForm(r) }, icon("edit", 16)));
      if (canDelete(r)) acts.append(h("button", { class: "icon-btn danger", type: "button", "aria-label": "Delete", title: "Delete", onclick: () => del(r) }, icon("trash", 16)));
      return h("tr", null, cols.map((c) => h("td", { "data-label": c.l }, cellValue(c, r[c.k], refMap))), acts);
    });
    wrap.append(h("table", { class: "tbl" }, h("thead", null, head), h("tbody", null, body)));
    if(list.length>20)wrap.append(h("div",{class:"desk-row"},
      h("button",{type:"button",class:"btn ghost",disabled:page===0,onclick:()=>{page--;draw()}},"Previous"),
      h("span",{"aria-live":"polite"},"Page "+(page+1)+" of "+Math.ceil(list.length/20)),
      h("button",{type:"button",class:"btn ghost",disabled:(page+1)*20>=list.length,onclick:()=>{page++;draw()}},"Next")));
  }
    async function del(r) {     if (!canDelete(r)) {       toast("You do not have permission to delete this record.", "bad");       return;     }
    if (!(await confirmBox("Delete this " + res.singular.toLowerCase() + "? This cannot be undone."))) return;
    try { await DB.remove(key, r.id); await DB.retireAttachment(key,r); toast("Deleted", "ok"); load(); if (o.afterSave) o.afterSave(); } catch (e) { toast(e.message || "Could not delete", "bad"); }
  }
  function openForm(row) {
    if (row ? !canEdit(row) : !canAdd) {
      toast("You do not have permission to perform this action.", "bad");
      return;
    }
    let saving = false;
    const actor = DB.user?.id;
    const hiddenDefaults = Object.assign({}, o.defaults || {});
    const fields = res.fields.filter((d) => !(o.hideFields || []).includes(d.k) && !(d.hidden && (hiddenDefaults[d.k] !== undefined || row)))
      .filter((d) => !(d.hidden && !row && hiddenDefaults[d.k] === undefined && false))
      .map((d) => Object.assign({}, d, { readonly: d.readonly || (d.adminOnly && DB.role() !== "admin") }));
    const visible = fields.filter((d) => !d.hidden).sort((a,b)=>Number(!!b.req)-Number(!!a.req));
    const form = buildForm(visible, row || hiddenDefaults);
    const optional=[...form.el.children].filter((el,i)=>!visible[i].req&&!["is_public","is_published","status","starts_at","description","body","location","email","phone","speaker","notes_text","notes_url","preached_on","video_url","capacity","poster_url"].includes(visible[i].k));
    if(optional.length>=3){
     const more=h("details",{class:"full",open:!!row},h("summary",null,"Additional details"),h("div",{class:"form-grid"},optional));form.el.append(more)
    }
    const err = h("p", { class: "note bad-text", role: "alert" });
    const save = h("button", { class: "btn primary", type: "submit" }, row ? "Save changes" : "Add " + res.singular.toLowerCase());
    const m = modal({ canClose: () => !saving, title: (row ? "Edit " : "Add ") + res.singular.toLowerCase(), wide: visible.length > 6, body: h("form", { novalidate: true, onsubmit: async (e) => {
      e.preventDefault(); if (saving) return; err.textContent = "";
      if (DB.user?.id !== actor || !DB.accountAccess?.access_allowed) { err.textContent = "Session changed. Reopen the form."; return; }
      if(form.el.querySelector(".upload-row [aria-busy=true]")){err.textContent="Wait for the upload to finish.";return}
      if (!form.validate()) { err.textContent = "Please fill in the highlighted fields."; return; }
      const vals = Object.assign({}, hiddenDefaults, form.values());
      const beginning=key==="announcements"?vals.starts_at:vals.publish_from;
      const ending=key==="announcements"?vals.ends_at:vals.publish_until;
      if(beginning&&ending&&Date.parse(ending)<=Date.parse(beginning)){
        err.textContent="Choose a hide time after the show time (India time).";return
      }
      if(key==="membership_records")for(const k of ["member_no","dob","anniversary","joined_on"])if(!vals[k])vals[k]=null;
      visible.forEach((d) => { if (d.readonly) delete vals[d.k]; });
      saving = true; save.disabled = true;
      try {
        if (row) { await DB.update(key,row.id,vals); await DB.retireAttachment(key,row,vals); } else await DB.insert(key, Object.assign({}, vals));
        saving = false; m.close(); toast("Saved", "ok"); load(); if (o.afterSave) o.afterSave();
      } catch (ex) { console.error(ex); err.textContent = ex.message || "Could not save"; } finally { saving = false; save.disabled = false; }
    } }, form.el, err, h("div", { class: "row end" }, h("button", { class: "btn ghost", type: "button", onclick: () => m.close() }, "Cancel"), save)) });
  }
  let selectedRecord=false;
  function load(){return loadBatch(true)}
  async function loadBatch(reset){
    if(!reset&&(loading||!more))return;
    const run=++generation;
    const start=reset?0:offset;
    loading=true;moreRecords.disabled=true;
    if(exportCsv)exportCsv.disabled=true;
    if(reset){clear(wrap);wrap.append(h("p",{role:"status"},"Loading…"))}
    else count.textContent="Loading more records…";
    try {
      const refs=reset?[...new Set(cols.filter(c=>c.t==="ref").map(c=>c.ref))]:[];
      const [batch,labels]=await Promise.all([
        DB.list(key,{legacyGallery:key==="media_items",filter:o.filter,order:o.order||res.order,offset:start,limit:batchSize}),
        Promise.all(refs.map(async r=>[r,Object.fromEntries(await refOptions(r))]))
      ]);
      if(run!==generation||!root.isConnected)return;
      Object.assign(refMap,Object.fromEntries(labels));
      const incoming=o.include?batch.filter(o.include):batch;
      const records=new Map((reset?[]:rows).map(r=>[r.id,r]));
      incoming.forEach(r=>records.set(r.id,r));
      rows=[...records.values()];offset=start+batch.length;more=batch.length===batchSize;
      loading=false;draw();
      const {page,sub,rest}=parseHash();
      if(!selectedRecord&&page==="admin"&&(rest[0]==="edit"||["events","prayer_programs"].includes(key)&&rest[0]==="album")&&({events:"events",programs:"prayer_programs",ministries:"ministries",sermons:"sermons",members:"membership_records",media:"media_items",announcements:"announcements",outreach:"outreach_reports",testimonies:"testimonies",prayers:"prayer_requests"})[sub]===key&&DB.isAdmin()){
        selectedRecord=true;
        const id=rest[1];
        let record=rows.find(r=>r.id===id);
        if(!record&&typeof id==="string"&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id)){
          const [match]=await DB.list(key,{legacyGallery:key==="media_items",filter:{...o.filter,id},limit:1});
          if(match&&(!o.include||o.include(match)))record=match;
        }
        if(record&&canEdit(record)&&root.isConnected){if(rest[0]==="album")await editEventAlbum({...record,prayerProgram:key==="prayer_programs"});else openForm(record);}else toast("This record is unavailable.","bad");
      }
    } catch (e) {
      if(run!==generation||!root.isConnected)return;
      loading=false;
      if(!reset){draw();count.textContent="Could not load more records. Try again.";return}
      rows=[];more=false;draw();
      if(exportCsv)exportCsv.disabled=true;
      wrap.replaceChildren(h("p",{class:"bad-text",role:"alert"},"Could not load this list."),
        h("button",{type:"button",class:"btn ghost",onclick:load},"Retry"));
    }
  }
  if(canAdd&&parseHash().page==="admin"&&parseHash().rest[0]==="new"&&["announcements","events","membership_records"].includes(key))queueMicrotask(()=>{if(root.isConnected)openForm(null)});
  root.reload = load;
  load();
  return root;
}

/* ---------- misc small components ---------- */
function emptyState(title, text, action) { return h("div", { class: "empty card" }, h("h3", null, title), text ? h("p", null, text) : null, action || null); }
function ctaBtn(c) {
  const a = h("a", { class: "btn " + (c.kind || "primary"),...Site.sharedField(c.sharedField) }, c.label, icon(c.icon || "arrow", 16));
  if (c.wa) { a.href = waLink(c.wa); a.target = "_blank"; a.rel = "noopener noreferrer"; }
  else { a.href = c.href; if (/^https?:/.test(c.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; } }
  return a;
}
