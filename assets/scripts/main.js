/* Zion Miracle Harvest Church | ZIGO Ministries
   Content is kept in one place so future updates are straightforward. */
const D = {
  times: [
    ["English Service", "7:00 AM", "Chikkamanahaalli", "Zion Miracle Harvest Church · Chikkamanahaalli"],
    ["Malayalam–Kannada Service", "8:00 AM", "Chikkamanahaalli", "Zion Miracle Harvest Church · Chikkamanahaalli"],
    ["Tamil–Kannada Service", "11:00 AM", "Gottigere", "Zion Full Gospel Church · Gottigere"],
    ["Kannada Service", "6:30 PM · Monday", "Kariyapanahalli", "Zion Church · Kariyapanahalli (Jangalpalaya)"]
  ],
  ministries: [
    ["Ladies Ministry", "Fellowship, study and support for women."],
    ["Andrews Ministry", "Our Gospel Mission Team, taking the message out."],
    ["Prayer Ministry", "Intercession for the church and the city."],
    ["Youth Ministry", "Teaching and friendship for young people."],
    ["Sunday School", "Bible lessons for children."],
    ["Churches", "Sister churches, missions and church planting."],
    ["Bible Study", "Study Scripture and grow in the Word."]
  ],
  /* Add new sermons at the TOP of this array. The carousel updates automatically. */
  sermons: [
    { title:"Latest Live Service", description:"The most recent live service from Zion Miracle Harvest Church.", url:"https://www.youtube.com/live/EQY-RG33x80?si=uFjpe_od0nUqFEvu", id:"EQY-RG33x80", latest:true },
    { title:"Sunday Worship Service", description:"Worship service recording from Zion Miracle Harvest Church.", url:"https://www.youtube.com/live/5i1TR1RPFsg?si=V0zJzOE8wTjNOgTm", id:"5i1TR1RPFsg", latest:false },
    { title:"Sunday Worship Service", description:"Worship service recording from Zion Miracle Harvest Church.", url:"https://www.youtube.com/live/4IunHOL72lg?si=wIEM4OVthhbNn84Z", id:"4IunHOL72lg", latest:false },
    { title:"Church Service", description:"Church service recording from Zion Miracle Harvest Church.", url:"https://www.youtube.com/live/1bEwH1fo_o0?si=M2DGkKn6m8BA2B9Z", id:"1bEwH1fo_o0", latest:false },
    { title:"Worship Service", description:"Worship service recording from Zion Miracle Harvest Church.", url:"https://www.youtube.com/live/Kz8j2wjH5j8?si=eYouOjNEbzx0jnAw", id:"Kz8j2wjH5j8", latest:false }
  ],
  events: [
    ["Youth Prayer Meet", "Every Monday", "9:30 PM · Online through Zoom"],
    ["Bible Study", "Every Wednesday", "8:45 PM · Online through Zoom"]
  ],
  churches: [
    ["Zion Miracle Harvest Church","Chikkamanahaalli","English 7:00 AM · Malayalam–Kannada 8:00 AM","Chikkamanahaalli, Bengaluru","https://share.google/GR4uSq2LlSOI5Ns0F"],
    ["Zion Full Gospel Church","Gottigere","Tamil–Kannada 11:00 AM","Gottigere, Bengaluru","https://share.google/tiMInjXT4bKsNVE34"],
    ["Zion Church","Kariyapanahalli (Jangalpalaya)","Kannada 6:30 PM · Monday","Kariyapanahalli (Jangalpalaya), Bengaluru","https://maps.app.goo.gl/kuRxVxa5ycADKGZS8"]
  ]
};

const $ = (id) => document.getElementById(id);
const make = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};

/* Service schedule */
const timeList = $("times");
if (timeList) D.times.forEach((item) => {
  const row = make("article","service-row");
  const top = make("div","service-top");
  top.append(make("span","service-name",item[0]),make("strong","service-time",item[1]));
  row.append(top,make("span","service-place",item[2]),make("p","service-address",item[3]));
  timeList.append(row);
});

/* Ministries */
const ministryGrid = $("min");
if (ministryGrid) D.ministries.forEach((item) => {
  const card = make("article","pc");
  const icon = make("div","im");
  icon.append(make("i","","✦"));
  card.append(icon,make("h3","",item[0]),make("p","",item[1]));
  const link = make("a","mini","Ask about this ministry ↗");
  link.href = "#contact";
  card.append(link);
  ministryGrid.append(card);
});

/* Weekly gatherings */
const eventGrid = $("egrid");
if (eventGrid) D.events.forEach((item) => {
  const card = make("article","card event-card");
  card.append(make("span","event-day",item[1]),make("h3","",item[0]),make("p","",item[2]));
  eventGrid.append(card);
});

/* Church locations */
const churchGrid = $("cgrid");
const footerChurches = $("fch");
if (churchGrid) D.churches.forEach((item) => {
  const card = make("article","card church-card");
  card.append(make("span","event-day",item[1]),make("h3","",item[0]),make("p","",item[2]),make("p","service-address",item[3]));
  const link = make("a","mini","View church location ↗");
  link.href = item[4]; link.target = "_blank"; link.rel = "noopener noreferrer";
  card.append(link); churchGrid.append(card);
  if (footerChurches) {
    const li = make("li");
    const a = make("a","",item[0]); a.href = "#churches";
    li.append(a); footerChurches.append(li);
  }
});

/* Sermon carousel: add a new object to D.sermons to add another video. */
(function initSermons(){
  const track = $("sermon-track");
  const dots = $("sermon-dots");
  const prev = $("sermon-prev");
  const next = $("sermon-next");
  const carousel = $("sermon-carousel");
  if (!track || !dots || !prev || !next || !carousel) return;

  let index = 0;
  let timer = null;
  let paused = false;
  let startX = 0;
  let moved = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  D.sermons.forEach((sermon) => {
    const card = make("a","sermon-card");
    card.href = sermon.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.setAttribute("aria-label", "Watch " + sermon.title + " on YouTube");

    const media = make("div","sermon-media");
    const image = make("img","sermon-thumb");
    image.src = "https://img.youtube.com/vi/" + sermon.id + "/hqdefault.jpg";
    image.alt = "Video thumbnail: " + sermon.title;
    image.loading = "lazy";
    image.onerror = function(){ this.onerror = null; this.src = "https://img.youtube.com/vi/" + sermon.id + "/0.jpg"; };
    const play = make("span","sermon-play","▶");
    media.append(image,play);
    if (sermon.latest) media.append(make("span","latest-label","LATEST LIVE"));

    const copy = make("div","sermon-copy");
    copy.append(make("h3","",sermon.title),make("p","",sermon.description),make("span","sermon-watch","Watch service ↗"));
    card.append(media,copy);
    track.append(card);
  });

  const cards = Array.from(track.children);
  function perView(){
    if (window.innerWidth <= 760) return 1;
    if (window.innerWidth <= 980) return 2;
    return 3;
  }
  function maxIndex(){ return Math.max(0,cards.length - perView()); }
  function buildDots(){
    dots.textContent = "";
    const pages = maxIndex() + 1;
    for(let i=0;i<pages;i++){
      const dot = make("button");
      dot.type = "button";
      dot.setAttribute("aria-label","Show sermon set " + (i+1));
      dot.addEventListener("click",()=>{stop();go(i);start();});
      dots.append(dot);
    }
  }
  function go(nextIndex){
    index = Math.max(0,Math.min(nextIndex,maxIndex()));
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const cardWidth = cards[0] ? cards[0].getBoundingClientRect().width : 0;
    track.style.transform = "translateX(-" + (index * (cardWidth + gap)) + "px)";
    Array.from(dots.children).forEach((dot,i)=>dot.setAttribute("aria-current",i===index?"true":"false"));
    prev.disabled = index===0;
    next.disabled = index===maxIndex();
  }
  function stop(){ if(timer){clearInterval(timer);timer=null;} }
  function start(){
    stop();
    if(reducedMotion || cards.length <= perView() || paused) return;
    timer = setInterval(()=>go(index>=maxIndex()?0:index+1),6000);
  }
  prev.addEventListener("click",()=>{stop();go(index-1);start();});
  next.addEventListener("click",()=>{stop();go(index+1);start();});
  carousel.addEventListener("mouseenter",()=>{paused=true;stop();});
  carousel.addEventListener("mouseleave",()=>{paused=false;start();});
  carousel.addEventListener("focusin",stop);
  carousel.addEventListener("focusout",(event)=>{if(!carousel.contains(event.relatedTarget))start();});
  carousel.addEventListener("keydown",(event)=>{
    if(event.key==="ArrowLeft"){event.preventDefault();stop();go(index-1);start();}
    if(event.key==="ArrowRight"){event.preventDefault();stop();go(index+1);start();}
  });
  carousel.addEventListener("pointerdown",(event)=>{startX=event.clientX;moved=false;});
  carousel.addEventListener("pointerup",(event)=>{
    const delta=event.clientX-startX;
    if(Math.abs(delta)>45){moved=true;stop();go(index+(delta<0?1:-1));start();}
  });
  carousel.addEventListener("click",(event)=>{
    if(moved){event.preventDefault();moved=false;}
  },true);
  let resizeTimer;
  window.addEventListener("resize",()=>{
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(()=>{index=Math.min(index,maxIndex());buildDots();go(index);start();},120);
  });
  buildDots();go(0);start();
})();

/* Homepage Bible verse rotator — original KJV verses retained. */
(function initVerses(){
  const verseBox=$("verse"), text=$("vt"), reference=$("vr"), dots=$("verse-dots");
  const previous=$("verse-prev"), next=$("verse-next");
  if(!verseBox || !text || !reference || !dots || !previous || !next) return;
  const verses=[
    ["Be still, and know that I am God.","Psalm 46:10"],
    ["Trust in the LORD with all thine heart; and lean not unto thine own understanding.","Proverbs 3:5"],
    ["Fear thou not; for I am with thee: be not dismayed; for I am thy God.","Isaiah 41:10"],
    ["I can do all things through Christ which strengtheneth me.","Philippians 4:13"],
    ["The LORD is my shepherd; I shall not want.","Psalm 23:1"],
    ["Come unto me, all ye that labour and are heavy laden, and I will give you rest.","Matthew 11:28"],
    ["Be strong and of a good courage; be not afraid, neither be thou dismayed.","Joshua 1:9"],
    ["The LORD is good, a strong hold in the day of trouble; and he knoweth them that trust in him.","Nahum 1:7"],
    ["For God so loved the world, that he gave his only begotten Son.","John 3:16"],
    ["I was glad when they said unto me, Let us go into the house of the LORD.","Psalm 122:1"]
  ];
  let current=0, timer=null;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  verses.forEach((verse,i)=>{
    const dot=make("button"); dot.type="button"; dot.setAttribute("aria-label","Show Bible verse "+(i+1));
    dot.addEventListener("click",()=>{stop();show(i);start();});
    dots.append(dot);
  });
  function show(i){
    current=(i+verses.length)%verses.length;
    const update=()=>{
      text.textContent="“"+verses[current][0]+"”";
      reference.textContent=verses[current][1]+" · KJV";
      Array.from(dots.children).forEach((dot,n)=>dot.setAttribute("aria-current",n===current?"true":"false"));
    };
    if(reduced){update();return;}
    verseBox.classList.add("fade");
    window.setTimeout(()=>{update();verseBox.classList.remove("fade");},220);
  }
  function stop(){if(timer){clearInterval(timer);timer=null;}}
  function start(){stop();if(!reduced)timer=setInterval(()=>show(current+1),7000);}
  previous.addEventListener("click",()=>{stop();show(current-1);start();});
  next.addEventListener("click",()=>{stop();show(current+1);start();});
  verseBox.addEventListener("mouseenter",stop);
  verseBox.addEventListener("mouseleave",start);
  verseBox.addEventListener("focusin",stop);
  verseBox.addEventListener("focusout",(e)=>{if(!verseBox.contains(e.relatedTarget))start();});
  document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
  show(0);start();
})();

/* Route-style navigation used by this single-page GitHub Pages website. */
const pageSections=["sermons","live","visit","about","ministries","events","posters","churches","youth","prayer","give","contact"];
function route(){
  const requested=location.hash.slice(1);
  const page=pageSections.includes(requested)?requested:"home";
  const isHome=page==="home";
  const hero=document.querySelector(".hero");
  if(hero)hero.style.display=isHome?"":"none";
  ["explore","mq"].forEach(id=>{const node=$(id);if(node)node.style.display=isHome?"":"none";});
  const main=$("top"); if(main)main.classList.toggle("sub",!isHome);
  pageSections.forEach(id=>{const node=$(id);if(node)node.style.display=(id===page)?"":"none";});
  if(isHome)pageSections.forEach(id=>{const node=$(id);if(node)node.style.display="none";});
  window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  document.querySelectorAll("nav a").forEach(a=>{
    if(a.getAttribute("href")==="#"+(isHome?"top":page))a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
}
window.addEventListener("hashchange",route);
route();

/* Mobile navigation */
const menuButton=$("mb"), navigation=$("nav");
if(menuButton && navigation){
  menuButton.addEventListener("click",()=>{
    const open=navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.textContent=open?"Close":"Menu";
  });
  navigation.addEventListener("click",(event)=>{
    if(event.target.closest("a")){
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.textContent="Menu";
    }
  });
}

/* Prayer form is an honest front-end preview until a secure service is connected. */
const prayerForm=$("pf");
if(prayerForm)prayerForm.addEventListener("submit",(event)=>{
  event.preventDefault();
  const message=$("pmsg");
  if(!$("pr").value.trim() || !$("pc").checked){
    message.textContent="Please write your request and tick the consent box to continue.";
    return;
  }
  message.textContent="Thank you for trusting us with your request. This preview does not send or store requests yet; a secure submission service must be connected first.";
});

/* Footer year, reveal motion and reading progress. */
const year=$("year"); if(year)year.textContent=new Date().getFullYear();
(function(){
  const progress=make("div","read-progress"), fill=make("span");
  progress.append(fill);document.body.append(progress);
  const header=document.querySelector("header");
  function update(){
    const max=document.documentElement.scrollHeight-window.innerHeight;
    fill.style.width=(max>0?window.scrollY/max*100:0)+"%";
    if(header)header.classList.toggle("scrolled",window.scrollY>12);
  }
  window.addEventListener("scroll",update,{passive:true});update();
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window){
    const observer=new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in");observer.unobserve(entry.target);}});
    },{threshold:.12});
    document.querySelectorAll("section h2,section .card,section .pc").forEach(node=>{node.classList.add("rv");observer.observe(node);});
  }
})();
