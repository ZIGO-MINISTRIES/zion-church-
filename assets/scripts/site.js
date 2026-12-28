/* Site content adapter. No user markup is passed to innerHTML. */
const Site=(()=>{
 const local=(location.origin==="https://www.zigoministries.org"&&CONFIG.environment==="production"&&CONFIG.supabase.url==="https://hzrjqdiqghmvhrewwvlf.supabase.co");
 const frame=window.parent!==window && new URLSearchParams(location.search).has("content-preview");
 let pages={},ready=!local,preview=null,pictures=new Map();
 const language=()=>I18N.langs.indexOf(lang);
 const localize=(v)=>v?.[language()]||v?.[0]||"";
 const canonical=(r)=>({"":"welcome","home/calendar":"home","home/services":"home",connect:"ministries",watch:"watch/live",pray:"pray/request","gatherings/weekly":"gatherings","contact/locations":"contact","contact/forms":"contact","home/wall":"home","events/upcoming":"events","events/calendar":"events","events/gallery":"events","give/online":"give","give/receipts":"give","give/transparency":"give"})[r]||r;
 function lookup(route){
   const key=canonical(route);
   return Object.keys(pages).find(k=>k!=="settings"&&(k===key || pages[k].content?.slug===route || pages[k].aliases.includes(route)))||key;
 }
 function settings(){
   const d=pages.settings?.content;
   if(!d)return;
   Object.assign(CONFIG,{churchName:d.church,phones:d.phones,email:d.email,whatsapp:d.whatsapp,yearTheme:d.theme});
   Object.assign(CONFIG.social,d.social,{whatsapp:"https://wa.me/"+d.whatsapp,instagram:""});
   CONFIG.live.youtubeChannelId=d.channel;
   D.verseOptions=d.verseOptions||{};

   D.schedule=d.schedule;const order=d.locationOrder||Object.keys(d.locations);
   D.locations=Object.fromEntries(order.filter(k=>d.locations[k]).map(k=>[k,d.locations[k]]));
   D.churchList=Object.values(D.locations).map(x=>x.place);
   Object.assign(I18N.T,d.names,{"footer.tag":d.footer});
 }
 async function rpc(name,body){
   const result=await fetch(CONFIG.supabase.url+"/rest/v1/rpc/"+name,{
     method:"POST",headers:{apikey:CONFIG.supabase.anonKey,"Content-Type":"application/json"},
     body:JSON.stringify(body),signal:AbortSignal.timeout(5000),redirect:"error"});
   if(!result.ok)throw Error("Unavailable");
   return result.json();
 }
 function prepare(r){
   if(!local||!(CONFIG.staticPublic||CONFIG.edgeDesk))return null;
   const key=route({...r}),cache=pictures;
   const docs=[pages.settings,pages[key],key==="home"?pages.welcome:null].filter(Boolean);
   const visits=[];
   function scan(node){
     if(!node||typeof node!=="object")return;
     for(const field of Object.keys(node)){
       const value=node[field];
       if(typeof value==="string"&&/^\/content\/image\/[a-f0-9]{32}$/.test(value)){
         if(!cache.has(value))cache.set(value,rpc("public_picture",{asset:value})
           .then(data=>data?"data:image/webp;base64,"+data:"").catch(()=> ""));
         visits.push(cache.get(value).then(image=>{
           if(node[field]===value)node[field]=image;
         }));
       }else scan(value);
     }
   }
   docs.forEach(scan);
   return visits.length?Promise.all(visits):null;
 }
 async function init(){
   if(!local)return;
   try{
     if(CONFIG.staticPublic||CONFIG.edgeDesk){
       pages=await rpc("public_edition",{});
       pictures=new Map();
       await prepare(parseHash());
     }
     if(!pages.settings)throw Error();
     settings();ready=true;
   }catch{
     pages={};ready=!!(CONFIG.staticPublic||CONFIG.edgeDesk);
     if(ready)CONFIG.fallback=true;
   }
   if(frame){
     window.addEventListener("message",ev=>{
       if(ev.origin!==location.origin||ev.source!==parent||ev.data?.type!=="site-preview")return;
       preview=ev.data;
       lang=preview.language;document.documentElement.lang=lang;
       pages[preview.key]={aliases:[],content:preview.value};
       settings();render(true);
       document.body.inert=true;
       parent.postMessage({type:"visual-ready"},location.origin);
     });
     parent.postMessage({type:"preview-ready"},location.origin);
   }
 }
 function route(r){
    const path=[r.page,r.sub].filter(Boolean).join("/");
    const id=pages[lookup(path)]?lookup(path):pages[lookup(r.page)]?lookup(r.page):lookup(path);
    if(!r.sub && pages[id] && path!==id && canonical(path)!==id && !id.startsWith("page-")){
        [r.page,r.sub=""]=id.split("/");
    }
    return id;
 }
 const sharedField=label=>frame&&label?{"data-shared-field":label}:{};
 function sharedLinkAttrs(link){
   return frame&&link?{"data-shared-link":JSON.stringify(link)}:{};
 }
 function menu(links){
   const settings=pages.settings?.content;
   const rows=settings?.header;
   const current=rows?rows.flatMap((x,i)=>{
      if(x.hidden||!availableLink(x.href))return [];
      const ref=links.find(l=>l.href===x.href);
      return {...ref,id:ref?.id||"nav-"+i,href:x.href,label:localize(x.text),sharedLink:frame?["header",i,x.href]:null}
   }):links;
   return current.map(link=>{
     const items=settings?.submenus?.[link.id];
     if(!Array.isArray(items))return link;
     const visible=items.flatMap((item,i)=>item.hidden||!availableLink(item.href)?[]:[{
       href:item.href,label:localize(item.text),sharedLink:frame?["submenu-"+link.id,i,item.href]:null
     }]);
     return {...link,items:visible.length?visible:undefined};
   })
 }
 function nav(links){
   if(!local||CONFIG.fallback)return links;
   const map=new Map(links.map(n=>[lookup(n.href.slice(1)),n]));
   const seen=new Set();
   return Object.entries(pages).filter(([k,x])=>k!=="settings"&&x.content?.nav)
    .sort((a,b)=>a[1].content.position-b[1].content.position)
    .map(([k,x])=>{
      const n=map.get(k),d=x.content;
      return {...n,id:n?.id||k,href:d.slug===k&&n?n.href:"#"+d.slug,label:localize(d.label)||n?.label||d.title,
       items:n?.items?.filter(it=>pages[lookup(it.href.slice(1))]?.content!==null).map(it=>{
          const doc=pages[lookup(it.href.slice(1))]?.content;
          return n.id==="about"&&doc?{href:"#"+doc.slug,label:localize(doc.label)||it.label}:it;
       })};
    }).concat((pages.settings?.content?.menu||[]).filter(it=>!it.hidden&&availableLink(it.href)).map((it,i)=>({id:"extra"+i,href:it.href,label:localize(it.text)}))).filter(n=>{
      const id=n.href.startsWith("#")?lookup(n.href.slice(1)):n.href;
      if(seen.has(id))return false;
      seen.add(id);return true;
    });
 }
 function availableLink(href){return !href.startsWith("#")||pages[lookup(href.slice(1))]?.content!==null}
 function paintDevices(el,devices={},{element=false,photo=false,canHide=true}={}){
   const rules={
     size:[16,48,"px"],lineHeight:[120,200,"%"],padding:[0,64,"px"],spacing:[0,48,"px"],columns:[1,4,""],width:[20,100,"%"],
     align:["left","center","right","justify"],fit:["cover","contain"]
   };
   if(element){
     el.dataset.responsiveElement="";
     for(const k of photo?["size","lineHeight","align","columns"]:["width","fit","columns"])delete rules[k];
   }
   for(const device of ["phone","tablet","desktop"]){
     const group=devices[device]||{};
     for(const [key,rule] of Object.entries(rules)){
       const setting=group[key],property=(element?"--ve-":"--cms-")+device+"-"+key.toLowerCase();
       const numeric=typeof rule[0]==="number";
       const allowed=numeric?Number.isInteger(setting)&&setting>=rule[0]&&setting<=rule[1]:rule.includes(setting);
       if(allowed)el.style.setProperty(property,numeric?setting+rule[2]:setting);else el.style.removeProperty(property)
     }
     el.toggleAttribute("data-cms-hide-"+device,canHide&&group.hidden===true);
     if(!element&&["stack","split","media-first"].includes(group.layout))el.setAttribute("data-cms-layout-"+device,group.layout);
     else el.removeAttribute("data-cms-layout-"+device);

   }
 }
 function paintBackground(el,s){
   const allowed=prop=>/^#[a-f0-9]{6}$/i.test(s[prop]);
   const opacity=Number.isInteger(s.backgroundShade)&&s.backgroundShade>=0&&s.backgroundShade<=100?s.backgroundShade:60;
   const overlay=allowed("backgroundOverlay")?s.backgroundOverlay:"#0b0e14";
   for(const property of ["--cms-backdrop","--cms-backdrop-fit","--cms-backdrop-position"])el.style.removeProperty(property);
   if(s.backgroundKind==="gradient"&&allowed("bg")&&allowed("backgroundEnd")){
     el.style.setProperty("--cms-backdrop","linear-gradient(135deg,"+s.bg+","+s.backgroundEnd+")");
   }
   const src=s.backgroundImage;
   if(s.backgroundKind==="image"&&/^(?:assets\/media\/[a-z0-9._/-]+|\/content\/image\/[a-f0-9]{32}|data:image\/webp;base64,[a-z0-9+/=]+|blob:[^"\s\\()]+)$/i.test(src||"")){
     const shade="color-mix(in srgb,"+overlay+" "+opacity+"%,transparent)";
     el.style.setProperty("--cms-backdrop","linear-gradient("+shade+","+shade+"),url("+JSON.stringify(src)+")");
     el.style.setProperty("--cms-backdrop-fit",s.backgroundFit==="contain"?"contain":"cover");
     el.style.setProperty("--cms-backdrop-position",["left","center","right","top","bottom"].includes(s.backgroundPosition)?s.backgroundPosition:"center");
   }
 }
 function paint(el,s={},nativeMedia=false){
   paintDevices(el,s.devices);
   paintBackground(el,s);
   for(const [key,choices] of [["buttonShape",["soft","pill","square"]],["surface",["soft","flat","raised"]],["texture",["dots","linen"]]]){
     if(choices.includes(s[key]))el.dataset[key]=s[key];else delete el.dataset[key]
   }
   if(Number.isInteger(s.corner)&&s.corner>=0&&s.corner<=32)el.style.setProperty("--cms-corner",s.corner+"px");
   else el.style.removeProperty("--cms-corner");
   const tokens={text:"color-text",bg:"color-bg",primary:"color-primary",heading:"font-heading",body:"font-body",size:"font-scale",space:"section-gap"};
   for(const [k,name] of Object.entries(tokens)){
     const v=s[k],p="--"+name;
     el.style.removeProperty(p);el.removeAttribute("data-style-"+k);
     if(["text","bg","primary"].includes(k)?/^#[0-9a-f]{6}$/i.test(v):["body","heading"].includes(k)?Object.hasOwn(SiteFonts,v):Number.isInteger(v)&&v>=8&&v<=40){
       el.style.setProperty(p,typeof v==="number"?v+"px":Object.hasOwn(SiteFonts,v)?SiteFonts[v]:v);
       el.setAttribute("data-style-"+k,"")
     }
   }
   for(const prop of ["bold","italic","round"])el.toggleAttribute("data-copy-"+prop,s[prop]===true);
   for(const [property,setting] of [["--cms-weight",["400","500","600","700","800"].includes(s.weight)?s.weight:""],
      ["--cms-tracking",Object.hasOwn(textTracking,s.tracking)?textTracking[s.tracking]:""],
      ["--cms-case",["none","uppercase","lowercase","capitalize"].includes(s.textCase)?s.textCase:""]]){
     if(setting)el.style.setProperty(property,setting);else el.style.removeProperty(property)
   }
   if(["left","center","right","justify"].includes(s.align))el.dataset.copyAlign=s.align;else delete el.dataset.copyAlign;
   for(const [k,min,max,unit] of [["width",40,100,"%"],["height",0,800,"px"]]){
     const valid=Number.isInteger(s[k])&&s[k]>=min&&s[k]<=max;
     el.toggleAttribute("data-copy-"+k,valid);
     if(valid)el.style.setProperty("--copy-"+k,s[k]+unit);else el.style.removeProperty("--copy-"+k)
   }
   const hasMedia=nativeMedia||el.classList.contains("cms-piece")&&el.querySelector(":scope > .cms-gallery");
   if(hasMedia&&["stack","split","split-image"].includes(s.layout))el.dataset.cmsLayout=s.layout;
   else delete el.dataset.cmsLayout;
   for(const [k,prop,min,max,unit] of [["lineHeight","--cms-line-height",130,200,"%"],["paragraphGap","--cms-paragraph-gap",0,48,"px"]]){
     if(Number.isInteger(s[k])&&s[k]>=min&&s[k]<=max)el.style.setProperty(prop,s[k]+unit);
     else el.style.removeProperty(prop)
   }
   el.style.removeProperty("--button-ink");
   if(/^#[0-9a-f]{6}$/i.test(s.primary)){
     const [r,g,b]=s.primary.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
     el.style.setProperty("--button-ink",.2126*r+.7152*g+.0722*b>.179?"#000":"#fff")
   }
 }
 function cards(el,items,group=0){
   el.replaceChildren(...items.flatMap((c,i)=>{
     if(c.hidden||!availableLink(c.href))return [];
     const attrs={class:"card link",href:c.href};
     if(frame){attrs["data-edit-card"]=i;attrs["data-edit-card-group"]=group}
     return [h("a",attrs,h("h3",null,localize(c.title)),localize(c.body)?h("p",null,localize(c.body)):null)]
   }))
 }
 function editorialItems(body){
   return body.split("\n").filter(line=>line.trim()).map(line=>{
     const [title,...content]=line.split("|");
     return {title:title.trim(),description:content.join("|").trim()}
   });
 }
 function editorialTabs(items,label){
   const content=h("div",{class:"cms-tab-panels"});
   const prefix="cms-"+crypto.randomUUID();
   const tabs=h("div",{class:"tabs",role:"tablist","aria-label":label});
   function pick(index,focus=false){
     for(let i=0;i<items.length;i++){
       tabs.children[i].setAttribute("aria-selected",String(i===index));
       tabs.children[i].tabIndex=i===index?0:-1;
       content.children[i].hidden=i!==index
     }
     if(focus)tabs.children[index].focus();
   }
   items.forEach(({title,description},i)=>{
     tabs.append(h("button",{type:"button",class:"tab",role:"tab",id:prefix+"-tab-"+i,"aria-controls":prefix+"-panel-"+i,onclick:()=>pick(i),onkeydown:e=>{
       const index={ArrowLeft:(i+items.length-1)%items.length,ArrowRight:(i+1)%items.length,Home:0,End:items.length-1}[e.key];
       if(index===undefined)return;
       e.preventDefault();pick(index,true)
     }},title));
     content.append(h("div",{id:prefix+"-panel-"+i,role:"tabpanel","aria-labelledby":prefix+"-tab-"+i,tabIndex:0},h("p",null,description)));
   });
   pick(0);
   return h("div",null,tabs,content)
 }
 function block(b){
   if(b.hidden)return null;
   const title=localize(b.title),body=localize(b.body),cap=localize(b.caption);
   const section=h("section",{class:"container cms-piece cms-"+b.tone+" cms-"+b.align+" cms-"+b.type.toLowerCase()+" crop-"+b.crop});
   const text=h("div",{class:"cms-copy"});
   const link=()=>h("a",{class:"btn primary",href:b.href},cap||title||b.href,icon("arrow",16));
   if(b.type==="Divider")return h("hr",{class:"container cms-rule"});
   if(b.type==="FAQ")return h("details",{class:"container cms-piece cms-"+b.tone},h("summary",null,title),h("p",null,body));
   if(b.type==="Button"){section.append(link());return section}
   if(title)text.append(h(b.type==="Hero"?"h1":"h2",null,title));
   if(["Scripture","Testimonial"].includes(b.type))text.append(h("blockquote",null,body));
   else if(b.type==="Timeline")text.append(h("ol",{class:"cms-timeline"},editorialItems(body).map(item=>h("li",null,h("strong",null,item.title),item.description?h("p",null,item.description):null))));
   else if(b.type==="Tabs"&&body.trim())text.append(editorialTabs(editorialItems(body),title||ds("Sections","ವಿಭಾಗಗಳು","अनुभाग")));
   else if(["Columns","Bento","Feature"].includes(b.type))text.append(h("div",{class:"cms-columns"},body.split("\n").filter(Boolean).map(x=>h("article",null,x))));
   else if(b.type==="Rich"){
    let group=null;
    for(let line of body.split("\n")){
     const list=/^- /.test(line)?"ul":/^\d+\. /.test(line)?"ol":"";
     const lineNode=h(list?"li":line.startsWith("## ")?"h3":"p");
     if(list){
      if(group?.localName!==list){group=h(list);text.append(group)}
      group.append(lineNode);
     }else{group=null;text.append(lineNode)}
     line=line.replace(/^(?:## |- |\d+\. )/,"");
     for(const word of line.split(/(\*\*[^*]+\*\*|_[^_]+_|~[^~]+~|\[[^\]]+\]\(#[a-z0-9/-]+\))/g)){
       const link=/^\[([^\]]+)\]\((#[a-z0-9/-]+)\)$/.exec(word);
       if(link&&!/^#(?:admin|login|portal|register|reset-password)(?:\/|$)/.test(link[2]))lineNode.append(h("a",{href:link[2]},link[1]));
       else if(/^\*\*[^*]+\*\*$/.test(word))lineNode.append(h("strong",null,word.slice(2,-2)));
       else if(/^_[^_]+_$/.test(word))lineNode.append(h("em",null,word.slice(1,-1)));
       else if(/^~[^~]+~$/.test(word))lineNode.append(h("u",null,word.slice(1,-1)));
       else lineNode.append(word)
     }
    }
   }
   else if(body)text.append(h("p",null,body));
   if(b.type==="Cards"){const grid=h("div",{class:"grid g3"});cards(grid,b.cards?.[0]||[]);text.append(grid)}
   if(b.type==="Events")text.append(calendarWidget(x=>x.type!=="schedule",undefined,undefined,{openGallery:true}));
   if(b.type==="PrayerCalendar")text.append(calendarWidget(x=>x.type==="schedule"?x.s.id==="yp":x.e.prayerProgram||x.e.ministry==="prayer"||/prayer/i.test(x.e.title),undefined,undefined,{openGallery:true}));
   if(b.type==="VisitorForm"||b.type==="PrayerForm"){
     const form=b.type==="VisitorForm"?visitorForm():prayerRequestForm();
     if(frame){
       for(const control of form.querySelectorAll("input,select,textarea,button"))control.disabled=true;
       form.addEventListener("submit",e=>{e.preventDefault();e.stopImmediatePropagation()},true);
     }
     text.append(form)
   }
   if(b.type==="Contact")CONFIG.phones.forEach(p=>text.append(h("a",{class:"btn ghost",href:"tel:"+p},p)));
   if(b.type==="Schedule")text.append(h("a",{class:"btn soft",href:"#gatherings/weekly"},t("weekly.title")));
   if(b.type==="Video" && b.href)text.append(createPlayer(youtubeId(b.href),{title:title||"YouTube"}));
   else if(b.href)text.append(link());
   section.append(text);
   if(b.media?.length){
     const gallery=h("div",{class:"cms-gallery"},b.media.map((src,i)=>{
       const image=h("img",{src,loading:"lazy",alt:localize(b.alt)});
       return h("figure",null,b.type==="Carousel"?h("button",{type:"button",class:"album-zoom",onclick:()=>{
         photoViewer(b.media.map(url=>({src:url,caption:cap||localize(b.alt)})),i)
       }},image):image)
     }));
     section.append(gallery);
   }
   if(cap&&(!b.href||b.type==="Video"))section.append(h("small",{class:"cms-caption"},cap));
   return section;
 }
 function show(main,key){
    const row=pages[key],d=row?.content;
    if(!d||key==="settings")return;
    const custom=key.startsWith("page-");
    const wrap=custom?h("div",{class:"cms-custom"}):main.firstElementChild;
    if(custom)main.replaceChildren(wrap);
    const grouped=["home","welcome"].includes(key);
    const sections=custom?[]:SiteFields.sections(main,key);
    const base=custom?null:sections[0]?.[1];
    const container=grouped||custom?wrap:main;
    const parts=[];
    for(const b of d.blocks){
      if(b.type!=="Native"){const el=block(b);if(el){paint(el,b.design);if(frame)el.dataset.piece=d.blocks.indexOf(b);parts.push(el)}continue}
      const el=sections[b.index]?.[1];if(!el)continue;
      if(b.hidden){el.remove();continue}
      if(key==="about/zion-today"&&b.facts)el.querySelector("[data-zion]")?.replaceWith(zionSnapshot(b.facts));
      if(b.cards)el.querySelectorAll(":scope>.grid").forEach((grid,i)=>{if(b.cards[i])cards(grid,b.cards[i],i)});
      if(frame)el.dataset.nativeSection=d.blocks.indexOf(b);
      paint(el,b.design,SiteFields.nativeMediaLayout(key,b.index));const inputs=SiteFields.fields(el,key);
      inputs.forEach(({node,label,value},i)=>{
        const f=b.fields[i];if(!f||f.label!==label)return;
        if(key==="welcome"&&label==="Paragraph"&&f.value[language()]&&f.value[language()].trim()!==t("welcome.p").trim())node.dataset.customIntro="true";
        node._nativeId=b.index+":"+i;
        if(frame)node.dataset.editField=d.blocks.indexOf(b)+":"+i;
        const v=localize(f.value);
        // Preserve explicit editor changes, but let renamed native pages replace their old defaults.
        if(node.matches("h1")&&(
          (key==="gatherings"&&["Daily Prayer Programs","ದೈನಂದಿನ ಪ್ರಾರ್ಥನಾ ಕಾರ್ಯಕ್ರಮಗಳು","दैनिक प्रार्थना कार्यक्रम"].includes(v))||
          (key==="ministries/andrews"&&["Andrews Ministry","Andrews Ministry · Life Groups"].includes(v))||
          (key.startsWith("pray/")&&v==="Pray with us")
        ))return;
        if(f.href && !(key==="home" && b.index===0 && f.href==="#visit") && !(key==="home" && b.index===2 && f.href.startsWith("https://www.youtube.com/")))node.setAttribute("href",f.href);
        if(label==="Image"){if(v)node.src=v;if(localize(b.description))node.alt=localize(b.description);return}
        if(!v||v===value)return;
        if(v.includes("\n"))node.style.whiteSpace="pre-line";
        else if(v.replace(/\s+/g," ")===value.replace(/\s+/g," ")&&!value.includes("\n"))return;
        if(label==="Button"){
           const svg=node.querySelector("svg");node.replaceChildren(v);if(svg)node.append(svg);
        }else if(node.matches("h1")&&v.includes("\n")){
           const [first,...more]=v.split("\n");node.replaceChildren(first,h("br"),h("em",null,more.join("\n")));
        }else node.textContent=v;
      });
      if(key==="home"&&b.index===0 && b.fields.find(f=>f.label==="Button")?.href==="#visit"){const a=el.querySelector(".cta-row a");if(a)a.href=pages.settings.content.cta};
      if(key==="welcome"&&b.index===0&&b.photo)el.style.setProperty("--welcome-image",'url("'+b.photo+'")');
      if(b.extra)SiteFields.extra(el,key).forEach((x,i)=>{const v=localize(b.extra[i]);if(v){x.textContent=v;if(v.includes("\n"))x.style.whiteSpace="pre-line"}});
      parts.push(el);
    }
    if(custom||grouped)container.replaceChildren(...parts);
    else if(base&&parts.length>1)container.replaceChildren(...parts);
    if(custom&&!wrap.querySelector("h1"))wrap.prepend(h("header",{class:"container section"},h("h1",null,localize(d.label)||d.title)));
 }
 const description=document.querySelector('meta[name="description"]')?.content;
 function finish(main,key){
   const global=pages.settings?.content;
   if(!global)return;
   const d=pages[key]?.content;
   const isPublic=!["admin","login","portal","reset-password"].includes(key);
   paint(main,isPublic?{...global.design,...d?.design}:{});
   for(const part of document.querySelectorAll("#site-header,footer"))paint(part,isPublic?global.design:{});
   const brand=document.querySelector("#site-header .brand");
   if(brand){
     brand.querySelector("img").src=global.logo;
     brand.querySelector(".name").replaceChildren(global.brand,h("small",frame?{"data-shared-field":"Abbreviations"}:null,global.abbr));
     brand.setAttribute("aria-label",global.brand+" home");
   }
   const fb=document.querySelector(".foot-brand .brand");
   if(fb){fb.textContent=global.church;if(frame)fb.dataset.sharedField="Church name";}
   const footerMessage=document.querySelector(".foot-brand p");
   if(frame&&footerMessage)footerMessage.dataset.sharedField="Footer message";
   const explore=document.querySelector(".foot-grid>div:nth-child(2) ul");
   if(explore&&global.explore)explore.replaceChildren(...global.explore.filter(x=>!x.hidden&&availableLink(x.href)).map(x=>h("li",null,h("a",{href:x.href,...sharedLinkAttrs(["explore",global.explore.indexOf(x),x.href])},localize(x.text)))));
   const links=document.querySelector(".foot-grid>div:last-child ul");
   links?.querySelectorAll(".shared-extra").forEach(x=>x.remove());
   for(const it of global.footlinks||[])if(!it.hidden&&availableLink(it.href)&&![...document.querySelectorAll(".foot-grid a")].some(a=>a.getAttribute("href")===it.href))links?.append(h("li",{class:"shared-extra"},h("a",{href:it.href,...sharedLinkAttrs(["footlinks",global.footlinks.indexOf(it),it.href])},localize(it.text))));
   const copyright=document.querySelector(".foot-bottom span")||document.querySelector(".foot-bottom");
   if(copyright){
     copyright.textContent="© "+new Date().getFullYear()+" "+global.copyright;
     if(frame)copyright.dataset.sharedField="Copyright";
   }
   main.querySelector(".cms-notice")?.remove();
   if(d&&localize(global.notice))main.prepend(h("p",{class:"cms-notice"},localize(global.notice)));
   if(key==="welcome" && global.church!== "Zion Miracle Harvest Church"){
      const title=main.querySelector(".entry-top h1 em,.welcome-photo h1 em");
      if(title&&title.textContent.includes("Zion Miracle Harvest Church"))title.textContent=global.church;
   }
   if(d&&isPublic)VisualMap.apply(main,key,d,lang,frame);
   if(d)document.title=(localize(d.seo)||d.title)+" | "+global.church;
   const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=localize(d?.description)||description||"";
   for(const [prop,value] of [["og:image",d?.image?new URL(d.image,location.href).href:""],["og:title",document.title],["og:description",meta?.content||""]]){
     let tag=document.querySelector('meta[property="'+prop+'"]');
     if(!tag){tag=h("meta",{property:prop});document.head.append(tag)}
     tag.content=value;
   }
   if(key.startsWith("page-")&&d)document.querySelector('meta[name="robots"]')?.setAttribute("content","index, follow");
   if(d)document.querySelectorAll('main a[href^="#"],footer a[href^="#"]').forEach(a=>{
      const k=lookup(a.hash.slice(1)),x=pages[k];
      if(!x)return;
      if(!x.content)a.remove();
      else if(k!==x.content.slug&&a.hash==="#"+k)a.href="#"+x.content.slug;
   });
   if(pages[key]&&!d)document.querySelector('meta[name="robots"]')?.setAttribute("content","noindex, nofollow");
 }
 function reading(k){const b=pages[k]?.content?.blocks.find(x=>x.type==="Native"&&!x.hidden);return b?.fields?.map(f=>localize(f.value))||[]}
 return {signIn:()=>localize(pages.settings?.content?.loginMessage)||"Authorized administrators only.",menu,sharedLinkAttrs,sharedField,prepare,readings:()=>pages.settings?.content?.readings?.map(item=>[localize(item.text),localize(item.reference)])||[],pageLabel:(route,fallback)=>localize(pages[lookup(route)]?.content?.label)||fallback,paint,reading,init,nav,route,show,finish,block,local,frame,available:r=>pages[lookup(r)]?.content!==null,paintDevices,hidden:k=>local&&(!ready||pages[k]?.content===null)&&!["login","register","reset-password","portal","admin"].includes(k),
 custom:k=>k.startsWith("page-")&&!!pages[k]?.content};
})();

// Only stable editorial copy is addressable. Never capture submitted or operational content.
const SiteFonts=Object.freeze({
  Poppins:"Poppins, sans-serif", Rounded:"Rounded, sans-serif", Georgia:"Georgia, serif",
  Arial:"Arial, sans-serif", Verdana:"Verdana, sans-serif",
  Editorial:"'Palatino Linotype', Palatino, Georgia, serif",
  Classic:"'Times New Roman', Times, serif",
  Humanist:"'Segoe UI', Tahoma, sans-serif",
  Monospace:"'Cascadia Mono', Consolas, monospace"
});
const textTracking={tight:"-.02em",normal:"0",wide:".045em"};
const VisualMap=(()=>{
 const selector="h1,h2,h3,h4,h5,h6,p,a,button,label,legend,summary,li,figcaption,blockquote,span,small,strong,em,b,img,dt,dd,time,th";
 const restricted="[data-zion],input,select,textarea,option,script,style,svg,video,audio,iframe,form [role=status],.field-error,.bad-text,[aria-live],.cal,.lazy,.ticker,.next-card,.od-reading,.od-service,.countdown,.san-countdown,.media-card,.cms-piece,[data-managed],.san-stars,.prayer-node,.prayer-list,.prayer-wall,.gallery,.toast,.form-result,.error,.player,.location-social,.contact-direct,.welcome-details,.od-invite,.od-feed,.od-story,.od-days,.tb article";
 function fingerprint(str){
   let a=2166136261,b=5381;
   for(const c of str){a=Math.imul(a^c.codePointAt(0),16777619);b=Math.imul(b,33)^c.codePointAt(0)}
   return (a>>>0).toString(36)+"-"+(b>>>0).toString(36)
 }
 function scan(root,key,code){
   const found=[],counts=new Map();
   if(!root||["admin","portal","login","reset-password","register","give"].includes(key))return found;
   for(const el of root.querySelectorAll(selector)){
     if((el.closest(restricted)&&!el.matches(".player-label,.contact-direct h2,.contact-direct h3,.od-story a,.od-invite h2,.od-invite h3"))||el.closest("form")&&!el.matches("label,legend,form h2,form h3,.form-card p.muted,button[type=submit]")||el.matches(".way-mark,.way-arrow"))continue;
     if(el.closest(".way-card")&&["about","ministries","visit"].includes(key))continue;
     const photo=el.tagName==="IMG";
     const imageSource=photo?el.getAttribute("src")||"":"";
     const nativeImage=photo&&Boolean(el._nativeId);
     const hydratedNative=nativeImage&&/^(?:data:image\/webp;base64,|blob:)/.test(imageSource);
     if(photo&&!hydratedNative&&!/^(?:assets\/media\/|\/content\/image\/[a-f0-9]{32}$)/.test(imageSource))continue;
     const text=[...el.childNodes].find(n=>n.nodeType===3&&/[\p{L}\p{N}]/u.test(n.data));
     const from=photo?(hydratedNative?el._nativeId:imageSource):text?.data.trim();
     if(!from||from.length>48000)continue;
     if(/^\d+$/.test(from)&&(!el.matches("p,b,strong,span,dd")||el.closest("button,time,.cal,.facts,.countdown,.san-countdown")))continue;
     if(!photo&&/^[+\d: ]+$/.test(from)&&!/^[0-9]+$/.test(from))continue;
     const a=el.closest("a"),url=a?.getAttribute("href")||"";
     if(/^(?:mailto|tel):|wa\.me|maps\.|^#(?:admin|login|portal|register|reset-password)/i.test(url))continue;
     const sig=fingerprint(el._nativeId||[el.tagName,el.parentElement.tagName,from,url].join("|"));
     const i=counts.get(sig)||0;counts.set(sig,i+1);
     found.push({id:code+"-"+sig+"-"+i,el,text,from,photo,a,url});
   }
   return found
 }
 function apply(root,key,doc,code,editing){
   if(!editing&&!doc?.visual)return;
   const nodes=scan(root,key,code);
   for(const item of nodes){
     const {el,id,text,photo,a}=item;
     const rule=doc?.visual?.[id];
     if(editing){el.dataset.visual=id;el._visual=item}
     if(!rule)continue;
     const canHide=!el.closest("form,[data-managed],.cal,.lazy,.tb,.way-card")&&!el.matches("button,label,summary,legend,h1")&&!el.querySelector("input,button,select,form,textarea");
     if(rule.hidden===true&&canHide){
       el.hidden=true;el.style.setProperty("display","none","important");continue
     }
     if(photo){
       if(rule.src&&/^(?:assets\/media\/|\/content\/image\/|blob:|data:image\/webp;base64,)/.test(rule.src)){el.removeAttribute("srcset");el.src=rule.src}
       if(rule.alt!=null)el.alt=rule.alt
     }else if(rule.text&&text){text.data=text.data.replace(text.data.trim(),()=>rule.text);if(rule.text.includes("\n"))el.style.whiteSpace="pre-line"}
     if(a&&rule.href&&/^(?:#[a-z0-9/-]+|https:\/\/[^\s\\]+)$/i.test(rule.href)&&!/^#(?:admin|portal|register|login|reset-password)\b/i.test(rule.href))a.href=rule.href;
     if(rule.devices)Site.paintDevices(el,rule.devices,{element:true,photo,canHide});
     const deviceTokens={"font-size":"size",padding:"padding","margin-block":"spacing","text-align":"align","line-height":"lineheight",width:"width","object-fit":"fit"};
     const style=(k,v)=>el.style.setProperty(k,rule.devices&&deviceTokens[k]?"var(--ve-active-"+deviceTokens[k]+", "+v+")":v,"important");
     if(/^#[0-9a-f]{6}$/i.test(rule.color))style("color",rule.color);
     if(/^#[0-9a-f]{6}$/i.test(rule.bg))style("background-color",rule.bg);
     for(const [k,prop,min,max] of [["size","font-size",16,80],["pad","padding",0,48],["radius","border-radius",0,48],["space","margin-block",0,48]]){
       if(Number.isInteger(rule[k])&&rule[k]>=min&&rule[k]<=max)style(prop,k==="size"?"clamp(16px, "+Math.max(5,rule[k]/8)+"vw, "+rule[k]+"px)":rule[k]+"px")
     }
     if(Number.isInteger(rule.width)&&rule.width>=10&&rule.width<=100){
       style("box-sizing","border-box");style("max-width","100%");
       style("width",photo?rule.width+"%":"min(100%, max("+rule.width+"%, min(15rem,100%)))");
       if(photo)style("height","auto");
       else {style("overflow-wrap","anywhere");if(getComputedStyle(el).display==="inline")style("display","inline-block")}
     }
     if(Number.isInteger(rule.height)&&rule.height>=0&&rule.height<=800){
       if(photo&&rule.height){style("height","min("+rule.height+"px,80vh)");style("object-fit","contain")}
       else if(!photo)style("min-height",rule.height+"px")
     }
     if(["left","center","right","justify"].includes(rule.align))style("text-align",rule.align);
     if(Object.hasOwn(SiteFonts,rule.font))style("font-family",SiteFonts[rule.font]);
     if(["400","500","600","700","800"].includes(rule.weight))style("font-weight",rule.weight);
     else if(rule.bold)style("font-weight","700");
     if(rule.italic)style("font-style","italic");
     if(!photo){
       if(Object.hasOwn(textTracking,rule.tracking))style("letter-spacing",textTracking[rule.tracking]);
       if(["none","uppercase","lowercase","capitalize"].includes(rule.textCase))style("text-transform",rule.textCase);
       const decoration=[rule.underline&&"underline",rule.strike&&"line-through"].filter(Boolean).join(" ");
       if(decoration)style("text-decoration-line",decoration)
     }
     if(!photo&&Number.isInteger(rule.lineHeight)&&rule.lineHeight>=130&&rule.lineHeight<=200)style("line-height",rule.lineHeight+"%");
     if(photo&&["contain","cover"].includes(rule.fit))style("object-fit",rule.fit);
     if(photo&&["center","top","bottom","left","right"].includes(rule.focus))style("object-position",rule.focus);
     if(rule.border)style("border","1px solid currentColor");
     if(rule.shadow)style("box-shadow","0 8px 22px #0003");
     if(rule.motion==="lift")el.classList.add("ve-lift");
     if(["arrow","book","calendar","heart","map","play"].includes(rule.icon)&&Object.hasOwn(ICONS,rule.icon)){
       const svg=el.querySelector("svg");if(svg)svg.replaceWith(icon(rule.icon,18));else el.prepend(icon(rule.icon,18))
     }
   }
 }
 return {scan,apply,selector,restricted}
})();
