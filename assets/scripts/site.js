/* Site content adapter. No user markup is passed to innerHTML. */
const Site=(()=>{
 const local=(location.origin==="https://www.zigoministries.org"&&CONFIG.environment==="production"&&CONFIG.supabase.url==="https://hzrjqdiqghmvhrewwvlf.supabase.co");
 const frame=window.parent!==window && location.search==="?content-preview";
 let pages={},ready=!local, preview=null;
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
   D.readings=d.readings?.map(item=>[localize(item.text),localize(item.reference)])||[];
   D.schedule=d.schedule;const order=d.locationOrder||Object.keys(d.locations);
   D.locations=Object.fromEntries(order.filter(k=>d.locations[k]).map(k=>[k,d.locations[k]]));
   D.churchList=Object.values(D.locations).map(x=>x.place);
   Object.assign(I18N.T,d.names,{"footer.tag":d.footer});
 }
 async function init(){
   if(!local)return;
   try{
     async function rpc(name,body){
       const result=await fetch(CONFIG.supabase.url+"/rest/v1/rpc/"+name,{
         method:"POST",headers:{apikey:CONFIG.supabase.anonKey,"Content-Type":"application/json"},
         body:JSON.stringify(body),signal:AbortSignal.timeout(5000),redirect:"error"});
       if(!result.ok)throw Error("Unavailable");
       return result.json();
     }
     if(CONFIG.staticPublic||CONFIG.edgeDesk){
       pages=await rpc("public_edition",{});
       const pictures=new Map();
       function resolve(value){
         if(typeof value==="string" && /^\/content\/image\/[a-f0-9]{32}$/.test(value)){
           if(!pictures.has(value))pictures.set(value,rpc("public_picture",{asset:value}).then(data=>data?"data:image/webp;base64,"+data:"").catch(()=>""));
           return pictures.get(value);
         }
         if(value&&typeof value==="object")return Promise.all(Object.keys(value).map(async key=>{value[key]=await resolve(value[key])})).then(()=>value);
         return value;
       }
       await resolve(pages);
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
    }).concat((pages.settings?.content?.menu||[]).filter(it=>availableLink(it.href)).map((it,i)=>({id:"extra"+i,href:it.href,label:localize(it.text)}))).filter(n=>{
      const id=n.href.startsWith("#")?lookup(n.href.slice(1)):n.href;
      if(seen.has(id))return false;
      seen.add(id);return true;
    });
 }
 function availableLink(href){return !href.startsWith("#")||pages[lookup(href.slice(1))]?.content!==null}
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
   if(b.type==="Contact")CONFIG.phones.forEach(p=>text.append(h("a",{class:"btn ghost",href:"tel:"+p},p)));
   if(b.type==="Schedule")text.append(h("a",{class:"btn soft",href:"#gatherings/weekly"},t("weekly.title")));
   if(b.type==="Video" && b.href)text.append(createPlayer(youtubeId(b.href),{title:title||"YouTube"}));
   else if(b.href)text.append(link());
   section.append(text);
   if(b.media?.length)section.append(h("div",{class:"cms-gallery"},b.media.map(src=>h("figure",null,h("img",{src,loading:"lazy",alt:localize(b.alt)})))));
   if(cap&&!b.href)section.append(h("small",null,cap));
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
      if(b.type!=="Native"){const el=block(b);if(el){if(frame)el.dataset.piece=d.blocks.indexOf(b);parts.push(el)}continue}
      const el=sections[b.index]?.[1];if(!el)continue;
      if(b.hidden){el.remove();continue}
      const inputs=SiteFields.fields(el,key);
      inputs.forEach(({node,label,value},i)=>{
        const f=b.fields[i];if(!f||f.label!==label)return;
        if(key==="welcome"&&label==="Paragraph"&&f.value[language()]&&f.value[language()].trim()!==t("welcome.p").trim())node.dataset.customIntro="true";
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
        if(!v||v===value||v.replace(/\s+/g," ")===value.replace(/\s+/g," "))return;
        if(label==="Button"){
           const svg=node.querySelector("svg");node.replaceChildren(v);if(svg)node.append(svg);
        }else if(node.matches("h1")&&v.includes("\n")){
           const [first,...more]=v.split("\n");node.replaceChildren(first,h("br"),h("em",null,more.join(" ")));
        }else node.textContent=v;
      });
      if(key==="home"&&b.index===0 && b.fields.find(f=>f.label==="Button")?.href==="#visit")el.querySelector(".cta-row a").href=pages.settings.content.cta;
      if(key==="welcome"&&b.index===0&&b.photo)el.style.setProperty("--welcome-image",'url("'+b.photo+'")');
      if(b.extra)SiteFields.extra(el,key).forEach((x,i)=>{const v=localize(b.extra[i]);if(v)x.textContent=v});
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
   const brand=document.querySelector("#site-header .brand");
   if(brand){
     brand.querySelector("img").src=global.logo;
     brand.querySelector(".name").replaceChildren(global.brand,h("small",null,global.abbr));
     brand.setAttribute("aria-label",global.brand+" home");
   }
   const fb=document.querySelector(".foot-brand .brand");if(fb)fb.textContent=global.church;
   const links=document.querySelector(".foot-grid>div:last-child ul");
   links?.querySelectorAll(".shared-extra").forEach(x=>x.remove());
   for(const it of global.footlinks||[])if(availableLink(it.href)&&![...document.querySelectorAll(".foot-grid a")].some(a=>a.getAttribute("href")===it.href))links?.append(h("li",{class:"shared-extra"},h("a",{href:it.href},localize(it.text))));
   const copyright=document.querySelector(".foot-bottom span")||document.querySelector(".foot-bottom");
   if(copyright)copyright.textContent="© "+new Date().getFullYear()+" "+global.copyright;
   main.querySelector(".cms-notice")?.remove();
   if(d&&localize(global.notice))main.prepend(h("p",{class:"cms-notice"},localize(global.notice)));
   if(key==="welcome" && global.church!== "Zion Miracle Harvest Church"){
      const title=main.querySelector(".welcome-photo h1 em");
      if(title&&title.textContent.includes("Zion Miracle Harvest Church"))title.textContent=global.church;
   }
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
 return {reading,init,nav,route,show,finish,block,local,frame,available:r=>pages[lookup(r)]?.content!==null,hidden:k=>local&&(!ready||pages[k]?.content===null)&&!["login","register","reset-password","portal","admin"].includes(k),
 custom:k=>k.startsWith("page-")&&!!pages[k]?.content};
})();
