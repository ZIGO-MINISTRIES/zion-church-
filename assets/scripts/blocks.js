/* Zion Miracle Harvest Church | ZIGO Ministries — content blocks, section pages, shared widgets. */
const paragraphs = (v) => String(L(v)).split(/\n\s*\n/).filter(Boolean);
const itemTitle = (item) => item.tk ? t(item.tk + ".n") : L(item.title);
const itemDesc = (item) => item.tk ? t(item.tk + ".d") : L(item.desc);

function lazy(fn, loading) {
  const box = h("div", { class: "lazy" }, h("p", { class: "muted", role:"status" }, loading || "Loading…"));
  fn().then((n) => box.replaceChildren(n)).catch((e) => { console.error(e); box.replaceChildren(h("p", { class: "muted", role:"status" }, "Could not load this section right now.")); });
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
    wrap.append(h("div", { class: "list-row", ...(Site.frame&&s.id?{"data-service":s.id}:{}) }, h("div", null, h("b", null, t(s.nameKey)), h("small", null, loc.name + " · " + loc.place)), h("strong", { class: "accent" }, fmtTime(s) + " · " + t("day." + s.day))));
  });
  return wrap;
}
function locationLinks() {
  const wrap = h("div", { class: "card list-card" });
  Object.entries(D.locations).forEach(([id,loc]) => wrap.append(h("a", { class: "list-row link-row", ...(Site.frame?{"data-location":id}:{}), href: loc.map, target: "_blank", rel: "noopener noreferrer" }, h("div", null, h("b", null, loc.name), h("small", null, loc.city)), h("span", { class: "accent" }, t("contact.dirs")))));
  return wrap;
}
function createPlayer(videoId, opts) {
  opts = opts || {};
  const channel=opts.channel?CONFIG.live.youtubeChannelId:"";
  const candidate=videoId||CONFIG.live.youtubeVideoId||(D.sermons[0]&&youtubeId(D.sermons[0].video_url));
  const id=!channel&&/^[A-Za-z0-9_-]{11}$/.test(candidate||"")?candidate:null;
  const channelSettings=Site.sharedField(opts.channel?"YouTube channel ID":null);
  if(!channel&&!id)return h("div",{class:"note-card",...channelSettings},h("p",null,t("watch.offline")),
    CONFIG.social.youtube?ctaBtn({label:"YouTube",href:CONFIG.social.youtube,sharedField:"YouTube",kind:"ghost",icon:"ext"}):null);
  const box = h("div", { class: id ? "player" : "player channel-art" });
  const btn = h("button", { class: "player-btn", ...channelSettings, type: "button", "aria-label": "Play video" }, id ? h("img", { src: "https://img.youtube.com/vi/" + id + "/hqdefault.jpg", alt: "", loading: "lazy", width: 480, height: 360 }) : null, h("span", { class: "play-ico" }, icon("play", 26)), h("span", { class: "player-label" }, opts.label || "Play video"));
  btn.addEventListener("click", () => {
    const src = channel
      ? "https://www.youtube-nocookie.com/embed/live_stream?channel=" + encodeURIComponent(channel) + "&autoplay=1&rel=0"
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
function managedRecord(area, id) {
  return Site.frame && id ? { "data-managed": area, "data-record": id } : {};
}
function reportsList(limit) {
  return lazy(async () => {
    const rows = await safeList("outreach_reports", { filter: { is_public: true }, order: ["report_date", false], limit: limit || 20 });
    if (!rows.length) return pendingNote("Outreach reports will be shared here after each outreach.");
    const list = h("div", { class: "stack" });
    rows.forEach((r) => list.append(h("article", { class: "card", ...managedRecord("outreach", r.id) },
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
    rows.forEach((x) => grid.append(h("figure", { class: "card quote-card", ...managedRecord("testimonies", x.id) }, h("blockquote", null, "“" + x.text + "”"), h("figcaption", null, "— " + [x.name || "A church member", x.place].filter(Boolean).join(", ")))));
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
const galleryFilter={kind:"gallery",is_published:true};
async function galleryIndex(){
 const [legacy,albums]=await Promise.all([safeList("media_items",{filter:galleryFilter,legacyGallery:true}),safeList("media_items",{filter:galleryFilter,albumIndex:true})]);
 return [...legacy,...albums].filter(m=>m.kind==="gallery"&&m.is_published===true);
}
function galleryVideoId(source){
  try{
    const url=new URL(source);
    if(!["https://www.youtube.com","https://youtube.com","https://youtu.be"].includes(url.origin)||url.username||url.password)return "";
    return youtubeId(url.href)
  }catch{return ""}
}
function homeGallery(){
  const title=ds("Life at Zion","ಜಿಯೋನ್‌ನಲ್ಲಿ ಜೀವನ","ज़ायन में जीवन");
  const fallback={title:ds("Worship at Zion","ಜಿಯೋನ್‌ನಲ್ಲಿ ಆರಾಧನೆ","ज़ायन में आराधना"),src:"assets/media/backgrounds/home-hero.jpg"};
  const panel=h("section",{class:"container section home-gallery","aria-label":title},h("h2",null,title));
  const visual=h("div",{class:"home-gallery-viewport"});
  const caption=h("p",{class:"home-gallery-caption","aria-live":"off"});
  const dots=h("div",{class:"home-gallery-dots",role:"group",
    "aria-label":ds("Choose a slide","ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ","स्लाइड चुनें")});
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let slides=[fallback],index=0,timer,active=true,visible=false,manualPause=motion.matches,hovering=false,viewer=false;
  const toggle=h("button",{type:"button",class:"btn soft",onclick:()=>{manualPause=!manualPause;sync()}});
  const previous=ds("Previous slide","ಹಿಂದಿನ ಚಿತ್ರ","पिछली स्लाइड");
  const next=ds("Next slide","ಮುಂದಿನ ಚಿತ್ರ","अगली स्लाइड");
  const button=(text,dir)=>h("button",{type:"button",class:"btn soft","aria-label":text,onclick:()=>go(index+dir,true)},dir<0?"←":"→");
  const controls=h("div",{class:"home-gallery-controls","data-gallery-controls":"",hidden:true},button(previous,-1),dots,button(next,1),toggle);
  panel.append(visual,h("div",{class:"home-gallery-meta"},caption,controls));

  function sync(){
    clearTimeout(timer);
    const focused=panel.contains(document.activeElement)&&document.activeElement!==toggle;
    const playing=active&&visible&&!document.hidden&&!manualPause&&!hovering&&!focused&&!viewer&&slides.length>1;
    panel.classList.toggle("is-rotating",playing);
    caption.setAttribute("aria-live",playing?"off":"polite");
    toggle.textContent=manualPause?ds("Play slideshow","ಚಿತ್ರ ಸರಣಿ ಚಲಾಯಿಸಿ","स्लाइडशो चलाएँ"):
      ds("Pause slideshow","ಚಿತ್ರ ಸರಣಿ ವಿರಾಮ","स्लाइडशो रोकें");
    if(playing)timer=setTimeout(()=>go(index+1),4000)
  }
  function go(nextIndex,user=false){
    index=(nextIndex+slides.length)%slides.length;
    const slide=slides[index];
    const image=h("img",{src:slide.src,alt:"",decoding:"async",loading:"lazy"});
    image.addEventListener("error",()=>{if(image.getAttribute("src")!==fallback.src)image.src=fallback.src},{once:true});
    const name=slide.video?ds("Play video","ವೀಡಿಯೊ ಚಲಾಯಿಸಿ","वीडियो चलाएँ"):ds("Enlarge photo","ಚಿತ್ರ ಹಿಗ್ಗಿಸಿ","फ़ोटो बड़ी करें");
    const card=h("button",{type:"button",class:"home-gallery-media","aria-label":name+": "+slide.title,
      ...managedRecord("media",slide.id),onclick:()=>{
        viewer=true;sync();
        const dialog=slide.video?dsTheater({title:slide.title,video_url:"https://youtu.be/"+slide.video}):
          dsDialog(slide.title,h("div",{class:"album-slide"},h("img",{src:slide.src,alt:slide.title,decoding:"async"})),"event-day album-large");
        dialog?.addEventListener("close",()=>{viewer=false;sync()},{once:true})
      }},image,h("span",{class:"home-gallery-action","aria-hidden":"true"},icon(slide.video?"play":"ext",21),name));
    visual.replaceChildren(card);
    caption.textContent=slide.title;
    for(const [i,dot] of [...dots.children].entries())dot.setAttribute("aria-current",String(i===index));
    if(user)manualPause=true;
    sync();
  }
  function onMotion(){manualPause=motion.matches;sync()}
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.25});
  observer.observe(visual);
  panel.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){hovering=true;sync()}});
  panel.addEventListener("pointerleave",()=>{hovering=false;sync()});
  panel.addEventListener("focusin",sync);
  panel.addEventListener("focusout",()=>queueMicrotask(sync));
  panel.addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight"].includes(e.key)||slides.length<2)return;
    e.preventDefault();go(index+(e.key==="ArrowRight"?1:-1),true);dots.children[index].focus()
  });
  document.addEventListener("visibilitychange",sync);
  motion.addEventListener("change",onMotion);
  onLeave(()=>{
    active=false;
    observer.disconnect();clearTimeout(timer);
    document.removeEventListener("visibilitychange",sync);
    motion.removeEventListener("change",onMotion)
  });
  go(0);
  safeList("media_items",{filter:galleryFilter,legacyGallery:true,order:["created_at",false],limit:12}).then(rows=>{
    if(!active)return;
    const nextSlides=[];
    for(const row of rows){
      if(row.kind!=="gallery"||row.is_published!==true||!row.title)continue;
      const video=galleryVideoId(row.url);
      const src=video?"https://img.youtube.com/vi/"+video+"/hqdefault.jpg":row.url;
      if(!/^(?:https:\/\/[^\s]+|assets\/media\/[^\s]+)$/i.test(src||"")||nextSlides.some(x=>x.src===src))continue;
      nextSlides.push({title:row.title,src,video,id:row.id})
    }
    if(!nextSlides.length)return;
    slides=nextSlides;
    if(slides.every(x=>x.video))slides.unshift(fallback);
    controls.hidden=slides.length<2;
    dots.replaceChildren(...slides.map((slide,i)=>h("button",{type:"button",
      "aria-label":(i+1)+". "+slide.title,onclick:()=>go(i,true)})));
    go(0)
  });
  return panel
}
const eventTitleKey=value=>String(value||"").trim().toLowerCase();
function eventMediaAssociation(events,media){
 const album=Boolean(media.url?.includes("#events/gallery/"));
 const id=album?media.id:media.event_id||/^event:\s*([\w-]+)/i.exec(media.description||"")?.[1];
 const title=eventTitleKey(media.title);
 const matches=events.filter(e=>id?e.id===id:title&&eventTitleKey(e.title)===title);
 return {album,explicit:Boolean(id),event:matches.length===1?matches[0]:null,ambiguous:matches.length>1};
}
function datedCalendarRecords(events,programs){
 return [...events,...programs.filter(p=>p.status==="published").map(p=>({...p,ministry:"prayer",prayerProgram:true,description:p.details}))];
}
function eventPhotos(events,media){
 const photos=[];
 function add(src,caption,event,mediaId){
  if(!/^(https:\/\/|\/?assets\/)/i.test(src||"")||photos.some(p=>p.src===src&&p.event?.id===event?.id))return;
  photos.push({src,caption,event,mediaId});
 }
 for(const m of media){
  const {album,explicit,event}=eventMediaAssociation(events,m);
  if(explicit&&!event)continue;
  if(album)photos.unshift({album:m.id,url:m.url,event});
  else if(!galleryVideoId(m.url))add(m.url,m.title,event,m.id);
 }
 for(const e of events)add(e.poster_url,e.title,e);
 for(const pic of D.gallery){
  const {event}=eventMediaAssociation(events,{title:pic.caption});
  add(pic.src,pic.caption,event);
 }
 return photos;
}
async function expandPhotos(items){
 const result=[];
 for(const item of items){
  if(!item.album){result.push(item);continue}
  const [row]=await DB.list("media_items",{filter:{...galleryFilter,id:item.album}});
  if(!row?.is_published||row.url!==item.url)continue;
  let photos;
  try{photos=JSON.parse(row.description)}catch{continue}
  if(!Array.isArray(photos))continue;
  for(const pic of photos)if(pic&&[pic.src,pic.thumb].every(s=>/^data:image\/webp;base64,UklGR/.test(s)))result.push({...pic,event:item.event,album:item.album});
 }
 return result;
}
const photoError=()=>ds("Photos unavailable. Please try again.","ಚಿತ್ರಗಳು ಲಭ್ಯವಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.","तस्वीरें उपलब्ध नहीं हैं। फिर कोशिश करें।");
function fullGallery(items,title){
 const body=h("div",{class:"album-grid"},"…");
 const dlg=dsDialog(title,body,"event-day album-all");
 expandPhotos(items).then(list=>{
  if(!dlg.open)return;
  clear(body);
  if(!list.length)body.textContent=ds("No photos yet","ಚಿತ್ರಗಳಿಲ್ಲ","अभी तस्वीरें नहीं हैं");
  list.forEach((p,i)=>body.append(h("button",{type:"button",...(Site.frame&&p.event?.id&&p.album?managedRecord(p.event.prayerProgram ? "program-album" : "album", p.event.id):Site.frame&&p.mediaId?{"data-managed":"media","data-record":p.mediaId}:Site.frame&&p.event?{"data-managed":"events","data-record":p.event.id}:{}),onclick:()=>photoViewer(list,i)},
   h("img",{src:p.thumb||p.src,alt:p.caption||p.event?.title||title,loading:"lazy"}),h("span",null,p.event?.title||p.caption))));
 }).catch(()=>body.textContent=photoError());
}
function photoViewer(list,index,container){
 const pane=h("div",{class:"album-slide","aria-live":"polite"});
 const body=h("div",{class:"album-view"},pane);
 if(container)container.replaceChildren(body);
 const parent=container?.closest("[role=dialog]")||dsDialog(ds("Photos","ಚಿತ್ರಗಳು","तस्वीरें"),body,"event-day album-large");
 function draw(){
  const p=list[index],e=p.event;
  clear(pane);
  if(e)pane.append(h("strong",null,e.title),h("small",null,[fmtDateTime(e.starts_at),e.location].filter(Boolean).join(" · ")));
  if(p.src){
   const image=h("img",{src:p.src,alt:p.alt||p.caption||e?.title||"",decoding:"async"});
   image.onerror=()=>image.replaceWith(h("span",null,photoError()));
   pane.append(container?h("button",{type:"button",class:"album-zoom",onclick:()=>photoViewer(list.filter(x=>x.src),list.slice(0,index).filter(x=>x.src).length)},image):image);
   if(p.caption&&p.caption!==e?.title)pane.append(h("span",null,p.caption));
  }
  if(/^https:\/\/(?:(?:www\.)?youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{11}$/.test(p.video||""))pane.append(h("a",{href:p.video,target:"_blank",rel:"noopener noreferrer"},ds("Watch event video","ಕಾರ್ಯಕ್ರಮದ ವೀಡಿಯೊ ನೋಡಿ","कार्यक्रम का वीडियो देखें")));
  if(container&&e?.description)pane.append(h("p",null,e.description.slice(0,180)));
  if(container&&e&&!e.prayerProgram&&Date.parse(e.starts_at)>Date.now()-3600000)pane.append(h("a",{href:"#events/register/"+encodeURIComponent(e.id)},ds("Register","ನೋಂದಾಯಿಸಿ","पंजीकरण")));
 }
 draw();
 if(container)container.onkeydown=null;
 if(list.length<2)return;
 const counter=h("span",null,(index+1)+" / "+list.length);
 function step(by){index=(index+by+list.length)%list.length;counter.textContent=(index+1)+" / "+list.length;draw()}
 function arrow(label,by,name){const b=dsButton(label,()=>step(by),"icon-btn");b.setAttribute("aria-label",name);return b}
 body.prepend(h("div",{class:"album-controls"},arrow("←",-1,ds("Previous","ಹಿಂದಿನ","पिछला")),counter,arrow("→",1,ds("Next","ಮುಂದಿನ","अगला"))));
 (container||parent).onkeydown=ev=>{if(["ArrowLeft","ArrowRight"].includes(ev.key)){ev.preventDefault();step(ev.key==="ArrowLeft"?-1:1)}};
 let start;
 body.ontouchstart=e=>start=e.touches[0];
 body.ontouchend=e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.clientX;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY))step(dx<0?1:-1);start=null};
}
function eventPopover(day,anchor,photos,full){
 const controller=new AbortController(),signal=controller.signal;
 const content=h("div",null,"…"),close=dsButton("×",()=>dismiss(true),"icon-btn");
 close.setAttribute("aria-label",t("close"));
 const datePhotos=photos.filter(p=>day.some(e=>e.id===p.event?.id));
 const panel=h("div",{class:"album-pop",role:"dialog","aria-label":day[0].title},close,content,dsButton(full,()=>{dismiss(true);fullGallery(datePhotos,full)}));
 document.body.append(panel);
 let timer;
 function dismiss(focus=false){
  if(signal.aborted)return;
  controller.abort();clearTimeout(timer);observer.disconnect();
  panel.inert=true;panel.classList.add("leaving");setTimeout(()=>panel.remove(),160);
  if(focus)anchor.focus({preventScroll:true});
 }
 function position(){
  const r=anchor.getBoundingClientRect(),w=panel.offsetWidth,h=panel.offsetHeight;
  const x=r.right+8+w<=innerWidth-8?r.right+8:r.left>w+16?r.left-w-8:(innerWidth-w)/2;
  panel.style.left=Math.max(8,Math.min(innerWidth-w-8,x))+"px";
  panel.style.top=Math.max(8,Math.min(innerHeight-h-8,r.top-h/2+r.height/2))+"px";
 }
 const observer=new ResizeObserver(position);observer.observe(panel);position();
 window.addEventListener("resize",position,{signal});window.addEventListener("scroll",position,{signal,passive:true});
 for(const el of [anchor,panel]){
  el.addEventListener("pointerenter",()=>clearTimeout(timer),{signal});
  el.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")timer=setTimeout(()=>{if(!panel.matches(":hover")&&!anchor.matches(":hover")&&!document.querySelector("dialog[open]"))dismiss(panel.contains(document.activeElement))},300)},{signal});
 }
 document.addEventListener("pointerdown",e=>{if(!panel.contains(e.target)&&!anchor.contains(e.target)&&!e.target.closest("dialog"))dismiss()},{signal});
 document.addEventListener("keydown",e=>{
  if(e.key!=="Escape"||e.defaultPrevented||document.querySelector("dialog[open]"))return;
  e.preventDefault();dismiss(true);
 },{signal});
 panel.onkeydown=e=>{if(e.key==="Tab"){const a=panel.querySelectorAll("button,a[href],select");if(e.shiftKey&&e.target===close){e.preventDefault();a[a.length-1].focus()}else if(!e.shiftKey&&e.target===a[a.length-1]){e.preventDefault();close.focus()}}};
 close.focus({preventScroll:true});
 function renderAlbums(list){
  if(signal.aborted)return;
  const albums=new Map(day.map(event=>[event.id,{event,photos:[]}]));
  for(const photo of list)albums.get(photo.event?.id)?.photos.push(photo);
  const slides=h("div",{class:"date-album"});
  function show(id){
   const album=albums.get(id);
   if(!album)return;
   photoViewer(album.photos.length?album.photos:[{event:album.event}],0,slides);
   position();
  }
  const picker=day.length>1?h("label",null,ds("Choose an event","ಕಾರ್ಯಕ್ರಮವನ್ನು ಆಯ್ಕೆಮಾಡಿ","कार्यक्रम चुनें"),
    h("select",{onchange:e=>show(e.target.value)},day.map(event=>h("option",{value:event.id},event.title)))):null;
  content.replaceChildren(picker,slides);
  show(day[0].id);
 }
 expandPhotos(datePhotos).then(renderAlbums).catch(()=>{
  if(signal.aborted)return;
  renderAlbums([]);content.append(photoError());
 });
 return dismiss;
}

function calendarWidget(filterFn,publicEvents,onRefresh,{openGallery=false}={}) {
  const wall = istNow();
  let year = wall.getUTCFullYear(), month = wall.getUTCMonth(), selected = null, events = [];
  const box = h("div", { class: "cal" });
  const detail = h("div", { class: "cal-detail card" });
  let refreshing=false,photos=[],active;
  const locale={en:"en-IN",kn:"kn-IN",hi:"hi-IN"}[lang]||"en-IN";
  const dateFormat=new Intl.DateTimeFormat(locale,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  const dateText=(y,m,d)=>dateFormat.format(new Date(Date.UTC(y,m,d)));
  const countText=n=>ds(n+" items",n+" ಕಾರ್ಯಕ್ರಮಗಳು",n+" कार्यक्रम");
  const full=ds("View full gallery","ಎಲ್ಲಾ ಚಿತ್ರಗಳು","पूरी गैलरी देखें");
  box.preview=(e,anchor)=>openDay([e],anchor);
  function openDay(day,anchor){
    active?.();
    active=eventPopover(day,anchor,photos,full);
  }
  onLeave(()=>active?.());
  async function load(initial=false){
    if(refreshing)return;
    refreshing=true;
    try{
      const [eventRows,media,programs]=await Promise.all([initial&&publicEvents?publicEvents:calendarEvents(),galleryIndex(),
        safeList("prayer_programs",{filter:{status:"published"},order:["starts_at",true]})]);
      const rows=datedCalendarRecords(eventRows,programs);
      const next=eventPhotos(rows,media);
      if(!initial&&JSON.stringify(rows)===JSON.stringify(events)&&JSON.stringify(next)===JSON.stringify(photos))return;
      events=rows;photos=next;
      if(!initial&&onRefresh)onRefresh(eventRows);
      const focused=box.contains(document.activeElement)?document.activeElement.getAttribute("aria-label"):null;
      draw();
      if(initial&&openGallery&&box.isConnected&&parseHash().page==="events"&&parseHash().sub==="gallery")fullGallery(photos,full);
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
    active?.();clear(box);
    const first = new Date(Date.UTC(year, month, 1)).getUTCDay(), days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    box.append(h("div", { class: "cal-head" },
      h("button", { class: "icon-btn", type: "button", "aria-label": ds("Previous month","ಹಿಂದಿನ ತಿಂಗಳು","पिछला महीना"), onclick: () => { month--; if (month < 0) { month = 11; year--; } selected = null; draw(); } }, "←"),
      h("h3", null, new Date(Date.UTC(year, month, 1)).toLocaleString(locale, { month: "long", year: "numeric", timeZone: "UTC" })),
      h("button", { class: "icon-btn", type: "button", "aria-label": ds("Next month","ಮುಂದಿನ ತಿಂಗಳು","अगला महीना"), onclick: () => { month++; if (month > 11) { month = 0; year++; } selected = null; draw(); } }, "→")));
    const grid = h("div", { class: "cal-grid", role: "grid" });
    DAYS.forEach((_,i) => grid.append(h("div", { class: "cal-dow", role: "columnheader" }, new Date(Date.UTC(2026,0,4+i)).toLocaleString(locale,{weekday:"short",timeZone:"UTC"}))));
    for (let i = 0; i < first; i++) grid.append(h("div", { class: "cal-cell blank" }));
    for (let d = 1; d <= days; d++) {
      const its = itemsFor(year, month, d), isToday = year === wall.getUTCFullYear() && month === wall.getUTCMonth() && d === wall.getUTCDate();
      const cell = h("button", { class: "cal-cell" + (isToday ? " today" : "") + (selected === d ? " sel" : ""), type: "button", "aria-label": dateText(year,month,d)+", "+countText(its.length), onclick: () => {
        selected=d;draw();
        box.querySelector(".cal-cell.sel")?.focus({preventScroll:true});
        const dayEvents=events.filter(e=>its.some(x=>x.kind==="event"&&x.id===e.id));
        if(dayEvents.some(e=>photos.some(p=>p.event?.id===e.id)))openDay(dayEvents,box.querySelector(".cal-cell.sel"));
      } }, h("span", { class: "cal-num" }, d), h("span", { class: "dots" }, its.slice(0, 4).map((x) => h("i", { class: "dot " + x.kind }))));
      if(Site.frame&&its.some(x=>x.kind==="event"))cell.dataset.eventIds=JSON.stringify(events.filter(e=>its.some(x=>x.kind==="event"&&x.id===e.id)).map(({id,title,prayerProgram})=>({id,title,prayerProgram})));
      if(isToday)cell.setAttribute("aria-current","date");
      if(its.some(x=>x.kind==="event")){
        cell.classList.add(new Date(Date.UTC(year,month,d+1))<=wall?"memory":"forthcoming");
        if(photos.some(p=>p.event&&its.some(x=>x.id===p.event.id))){
          cell.classList.add("has-images");
          cell.setAttribute("aria-label",cell.getAttribute("aria-label")+", "+ds("Photos","ಚಿತ್ರಗಳು","तस्वीरें"));
        }
      }
      grid.append(cell);
    }
    box.append(grid);
    const sel = selected || (year === wall.getUTCFullYear() && month === wall.getUTCMonth() ? wall.getUTCDate() : 1);
    const its = itemsFor(year, month, sel);
    clear(detail);
    detail.append(h("h4", null, dateText(year,month,sel)));
    if (!its.length) detail.append(h("p", { class: "muted" }, ds("Nothing scheduled.","ಯಾವುದೇ ಕಾರ್ಯಕ್ರಮ ನಿಗದಿಯಾಗಿಲ್ಲ.","कोई कार्यक्रम निर्धारित नहीं है।")));
    its.forEach((x) => detail.append(h("div", { class: "list-row" }, h("div", null, h("b", null, x.title), h("small", null, x.place)), h("span", { class: "accent" }, x.time))));
    box.append(detail);
    const matching=events.filter(e=>its.some(x=>x.kind==="event"&&x.id===e.id));
    if(matching.some(e=>photos.some(p=>p.event?.id===e.id))){
      const browse=dsButton(ds("Photos for this date","ಈ ದಿನದ ಚಿತ್ರಗಳು","इस तारीख की तस्वीरें"),()=>openDay(matching,box.querySelector(".cal-cell.sel")||box.querySelector(".cal-cell.today")||browse));
      browse.id="events-gallery";detail.append(browse);
    }else if(its.length){
      detail.append(h("p",{class:"muted"},ds("No photos have been published for this date.","ಈ ದಿನದ ಚಿತ್ರಗಳನ್ನು ಪ್ರಕಟಿಸಲಾಗಿಲ್ಲ.","इस तारीख के लिए तस्वीरें प्रकाशित नहीं हुई हैं।")));
    }
    box.append(h("div", { class: "legend" }, h("span", null, h("i", { class: "dot service" }), ds("Service","ಆರಾಧನೆ","आराधना")), h("span", null, h("i", { class: "dot online" }), t("online")), h("span", null, h("i", { class: "dot event" }), ds("Event","ಕಾರ್ಯಕ್ರಮ","कार्यक्रम"))));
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
    else if (b.visitor && Site.available("visit/first-time")) root.append(dsFormDrawer(ds("Plan your visit","ನಿಮ್ಮ ಭೇಟಿಯನ್ನು ಯೋಜಿಸಿ","अपनी यात्रा की योजना बनाएँ"),visitorForm()));
    else if (b.req) root.append(requestForm(b.req.kind, Object.assign({}, b.req, ctx.prefix ? { prefix: ctx.prefix } : {})));
    else if (b.gather) {
      const s = D.schedule.find((x) => x.id === b.gather);
      if (!s) return;
      const card = h("div", { class: "card pastel-lav gather-card", ...(Site.frame?{"data-service":s.id}:{}) }, h("span", { class: "eyebrow" }, t("every." + s.day)), h("h3", null, t(s.nameKey)), h("p", { class: "muted" }, fmtTime(s) + " · " + t("online")));
      card.append(ctaBtn(s.join ? { label: t("g.join"), href: s.join } : { label: t("g.link"), wa: "Hello Zion Miracle Harvest Church, please share the online link for " + I18N.T[s.nameKey][0] + "." }));
      root.append(card);
    } else if (b.zion) {
      root.append(zionSnapshot());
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

function zionDefaults(){
  return [[Object.keys(D.locations).length,t("contact.locations")],[onsite().length,t("zt.svc")],
    [4,t("zt.lang")],[D.ministries.length,t("nav.ministries")],[D.schedule.filter(s=>s.online).length,t("zt.onl")]];
}
function zionRows(){
  return zionDefaults().map((_,source)=>({source,number:"",labels:["","",""],hidden:false,size:32}))
}
function zionSnapshot(rows=zionRows()){
  const defaults=zionDefaults(),locale=I18N.langs.indexOf(lang);
  const box=h("div",{class:"facts","data-zion":""});
  rows.forEach((r,i)=>{
    if(r.hidden)return;
    const [n,label]=defaults[r.source]||["",""];
    const amount=h("b",null,r.number||String(n));
    if(r.size!==32&&Number.isInteger(r.size)&&r.size>=16&&r.size<=64)amount.style.setProperty("font-size",r.size+"px","important");
    const caption=r.labels[locale]||r.labels[0]||label;
    box.append(h("div",{class:"fact","data-fact":i},amount,h("span",null,caption)));
  });
  box.hidden=!box.children.length;return box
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
    body.append(h("h3", { class: "blk-h" }, t("m.involved")),
      dsFormDrawer(ds("Ask about this ministry","ಈ ಸೇವೆಯ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ","इस सेवकाई के बारे में पूछें"),
        requestForm("ministry", { heading: "Ask about " + itemTitle(item), prefix: "Ministry: " + itemTitle(item) + "\n", messageLabel: "What would you like to know?" })));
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
