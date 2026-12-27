/* Zion Miracle Harvest Church | ZIGO Ministries — shared helpers. */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const pad = (n) => String(n).padStart(2, "0");

/* Build DOM safely: h("div", {class:"x", onclick:fn}, "text", childNode). Text is never parsed as HTML. */
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;          /* only ever used with trusted, built-in strings */
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
      else if (k in el && k !== "list" && k !== "form" && k !== "type" && k !== "role") el[k] = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
const clear = (n) => { while (n.firstChild) n.removeChild(n.firstChild); return n; };

/* ---------- language ---------- */
let lang = "en";
const t = (key) => {
  const e = I18N.T[key];
  if (!e) return key;
  return e[I18N.langs.indexOf(lang)] || e[0];
};
const L = (v) => (v && typeof v === "object") ? (v[lang] || v.en || "") : (v || "");
const Q = (en, kn, hi) => ({ en, kn, hi });
const QT = (key) => { const v = I18N.T[key]; return Q(v[0], v[1], v[2]); };
const LOCALES = { en: "en-IN", kn: "kn-IN", hi: "hi-IN" };

/* ---------- icons ---------- */
const ICONS = {
  compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
  sunrise:'<path d="M2 17h20M5 21h14M7 17a5 5 0 0 1 10 0M12 3v4M4 7l3 3m13-3-3 3M2 13h2m16 0h2"/>',
  shield:'<path d="M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM9 12l2 2 4-5"/>',
  church:'<path d="M12 2v6M9 5h6M5 21V13l7-5 7 5v8H5zm5 0v-4a2 2 0 0 1 4 0v4"/>',
  leaf:'<path d="M5 18C0 5 14 7 20 3c1 13-4 19-15 15Zm-2 3 11-11"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  water:'<path d="M12 2C10 5 6 9 6 12a6 6 0 0 0 12 0c0-3-4-7-6-10ZM3 21q2-2 5 0t5 0 5 0 3 0"/>',
  question:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.01"/>',
  voice:'<path d="M4 6h16v12H4zM8 10v4m4-6v8m4-6v4"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  check: '<path d="M5 12l5 5 9-10"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.500-3.500"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>', calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  map: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  phone: '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  heart: '<path d="M12 20s-7-4.500-7-10a4 4 0 017-2.500A4 4 0 0119 10c0 5.500-7 10-7 10z"/>',
  download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', down: '<path d="M6 9l6 6 6-6"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5H5V6h5"/>', book: '<path d="M5 4h6a3 3 0 013 3v13a2 2 0 00-2-2H5zM19 4h-5v14"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.5-2 5.500-2 6 0M15 10h3M15 14h3"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>', send: '<path d="M4 12l16-8-6 16-3-7z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
  bell: '<path d="M6 17V11a6 6 0 1112 0v6l2 2H4zM10 21h4"/>', home: '<path d="M4 11l8-7 8 7v9H4z"/>',
  users: '<circle cx="9" cy="8" r="3.500"/><path d="M2 20c0-3.500 3-5.500 7-5.500s7 2 7 5.500M16 5a3.500 3.500 0 010 7M18 15c2.500.5 4 2 4 5"/>',
  gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v7h14v-7M12 8v12M12 8c-3 0-4-4-1.500-4S12 8 12 8zm0 0c3 0 4-4 1.500-4S12 8 12 8z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>'
};
const icon = (name, size) => h("span", { class: "ico", "aria-hidden": "true", html: '<svg viewBox="0 0 24 24" width="' + (size || 18) + '" height="' + (size || 18) + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || "") + "</svg>" });

/* ---------- formatting ---------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const istNow = () => new Date(Date.now() + CONFIG.timezoneOffsetMinutes * 60000);
const todayIST = () => istNow().toISOString().slice(0, 10);
function fmtDate(v) {
  if (!v) return "";
  const s = String(v).slice(0, 10), [y, m, d] = s.split("-").map(Number);
  if (!y) return String(v);
  return d + " " + MONTHS[m - 1] + " " + y;
}
function fmtDateTime(v) {
  if (!v) return "";
  const d = new Date(v);
  if (isNaN(d)) return String(v);
  const w = new Date(d.getTime() + CONFIG.timezoneOffsetMinutes * 60000);
  const hh = w.getUTCHours();
  return w.getUTCDate() + " " + MONTHS[w.getUTCMonth()] + " " + w.getUTCFullYear() + ", " + ((hh % 12) || 12) + ":" + pad(w.getUTCMinutes()) + (hh < 12 ? " AM" : " PM");
}
const fmtTime = (s) => ((s.h % 12) || 12) + ":" + pad(s.m) + (s.h < 12 ? " AM" : " PM");
const money = (n) => "₹" + new Intl.NumberFormat("en-IN").format(Number(n) || 0);
/* datetime-local input value <-> ISO (stored as IST wall time) */
const toLocalInput = (iso) => { if (!iso) return ""; const d = new Date(iso); if (isNaN(d)) return ""; return new Date(d.getTime() + CONFIG.timezoneOffsetMinutes * 60000).toISOString().slice(0, 16); };
const fromLocalInput = (v) => { if (!v) return null; const [d, tm] = v.split("T"); const [y, mo, da] = d.split("-").map(Number); const [hh, mi] = (tm || "00:00").split(":").map(Number); return new Date(Date.UTC(y, mo - 1, da, hh, mi) - CONFIG.timezoneOffsetMinutes * 60000).toISOString(); };
const cap = (s) => String(s || "").replace(/[-_]/g, " ").replace(/^./, (c) => c.toUpperCase());
const debounce = (fn, ms) => { let tm; return (...a) => { clearTimeout(tm); tm = setTimeout(() => fn(...a), ms); }; };
const youtubeId = (url) => { const m = String(url || "").match(/(?:youtu\.be\/|v=|\/live\/|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : ""; };
const youtubeList = (url) => { const m = String(url || "").match(/[?&]list=([A-Za-z0-9_-]+)/); return m ? m[1] : ""; };
const waLink = (text) => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
const onsite = () => D.schedule.filter((s) => !s.online);

function saveFile(name, text, type) {
  const blob = new Blob([text], { type: type || "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = h("a", { href: url, download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function toCSV(rows, cols) {
  const esc = (v) => { let s = v === null || v === undefined ? "" : String(v); if(/^\s*[=+@-]/.test(s))s="'"+s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  return [cols.map((c) => esc(c.l || c.k)).join(",")].concat(rows.map((r) => cols.map((c) => esc(r[c.k])).join(","))).join("\n");
}

/* ---------- toast + modal ---------- */
function toast(msg, kind) {
  let box = $("#toasts");
  if (!box) { box = h("div", { id: "toasts", "aria-live": "polite" }); document.body.append(box); }
  const el = h("div", { class: "toast " + (kind || "") }, msg);
  box.append(el);
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 300); }, 3800);
}
function modal(opts) {
  const prev = document.activeElement;
  const close = () => { if (opts.canClose && !opts.canClose()) return; back.remove(); document.removeEventListener("keydown", onKey); document.body.classList.remove("lock"); if (prev && prev.focus) prev.focus(); if (opts.onClose) opts.onClose(); };
  const onKey = (e) => {
    if(e.key!=="Escape"||e.defaultPrevented||document.querySelector("dialog:modal")||[...document.querySelectorAll(".modal-back")].at(-1)!==back)return;
    e.preventDefault();
    close();
  };
  const head = h("div", { class: "modal-head" }, h("h3", null, opts.title || ""), h("button", { class: "icon-btn", type: "button", "aria-label": "Close", onclick: close }, icon("close")));
  const box = h("div", { class: "modal" + (opts.wide ? " wide" : ""), role: "dialog", "aria-modal": "true", "aria-label": opts.title || "Dialog" }, head, h("div", { class: "modal-body" }, opts.body));
  const back = h("div", { class: "modal-back", onmousedown: (e) => { if (e.target === back) close(); } }, box);
  document.body.append(back);
  document.body.classList.add("lock");
  document.addEventListener("keydown", onKey);
  const first = box.querySelector("input,select,textarea,button.btn");
  (first || box.querySelector(".icon-btn")).focus();
  return { close, el: box };
}
const confirmBox = (message, okLabel) => new Promise((resolve) => {
  let done = false;
  const finish = (v) => { if (!done) { done = true; m.close(); resolve(v); } };
  const m = modal({ title: "Please confirm", body: h("div", null, h("p", null, message), h("div", { class: "row end" }, h("button", { class: "btn ghost", type: "button", onclick: () => finish(false) }, "Cancel"), h("button", { class: "btn " + (["Delete", "Remove", "Deactivate", "Reset", "Reject"].includes(okLabel || "Delete") ? "danger" : "primary"), type: "button", onclick: () => finish(true) }, okLabel || "Delete"))), onClose: () => { if (!done) { done = true; resolve(false); } } });
});

/* ---------- QR codes (library bundled in assets/vendor) ---------- */
function qrSvg(text, px) {
  if (typeof qrcode === "undefined") return h("div", { class: "note" }, "QR code unavailable");
  const q = qrcode(0, "M"); q.addData(text); q.make();
  const n = q.getModuleCount(), cell = 4, size = (n + 2) * cell;
  let path = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) path += "M" + ((c + 1) * cell) + " " + ((r + 1) * cell) + "h" + cell + "v" + cell + "h-" + cell + "z";
  const wrap = h("div", { class: "qr", role: "img", "aria-label": "QR code", html: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + " " + size + '" width="' + (px || 180) + '" height="' + (px || 180) + '"><rect width="100%" height="100%" fill="#fff"/><path d="' + path + '" fill="#1f2440"/></svg>' });
  return wrap;
}
