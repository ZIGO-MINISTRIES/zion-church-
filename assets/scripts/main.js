
var D={
 times:[
  ["English Service","7:00 AM","Chikkamanahaalli","Zion Miracle Harvest Church · Chikkamanahaalli"],
  ["Malayalam–Kannada Service","8:00 AM","Chikkamanahaalli","Zion Miracle Harvest Church · Chikkamanahaalli"],
  ["Tamil–Kannada Service","11:00 AM","Gottigere","Zion Full Gospel Church · Gottigere"],
  ["Kannada Service","6:30 PM · Monday","Kariyapanahalli","Zion Church · Kariyapanahalli (Jangalpalaya)"]
 ],
 ministries:[["Ladies Ministry","Fellowship, study and support for women."],["Andrews Ministry","Our Gospel Mission Team, taking the message out."],["Prayer Ministry","Intercession for the church and the city."],["Youth Ministry","Teaching and friendship for young people."],["Sunday School","Bible lessons for children."],["Churches","Sister churches, missions and church planting."],["Bible Study","Study Scripture and grow in the Word."]],
 sermons:[
  ["Latest Live Service","Most recent church livestream","Latest","https://www.youtube.com/live/EQY-RG33x80?si=uFjpe_od0nUqFEvu","EQY-RG33x80"],
  ["Sunday Worship Service","Full worship service recording","Messages","https://www.youtube.com/live/5i1TR1RPFsg?si=V0zJzOE8wTjNOgTm","5i1TR1RPFsg"],
  ["Sunday Worship Service","Full worship service recording","Messages","https://www.youtube.com/live/4IunHOL72lg?si=wIEM4OVthhbNn84Z","4IunHOL72lg"],
  ["Church Message","Full message and service recording","Messages","https://www.youtube.com/live/1bEwH1fo_o0?si=M2DGkKn6m8BA2B9Z","1bEwH1fo_o0"],
  ["Worship Service","Full worship service recording","Messages","https://www.youtube.com/live/Kz8j2wjH5j8?si=eYouOjNEbzx0jnAw","Kz8j2wjH5j8"]
 ],
 events:[
  ["Youth Prayer Meet","Every Monday","9:30 PM · Online through Zoom"],
  ["Bible Study","Every Wednesday","8:45 PM · Online through Zoom"]
 ],
 churches:[
  ["Zion Miracle Harvest Church","Chikkamanahaalli","English 7:00 AM · Malayalam–Kannada 8:00 AM","Chikkamanahaalli, Bengaluru","https://share.google/GR4uSq2LlSOI5Ns0F"],
  ["Zion Full Gospel Church","Gottigere","Tamil–Kannada 11:00 AM","Gottigere, Bengaluru","https://share.google/tiMInjXT4bKsNVE34"],
  ["Zion Church","Kariyapanahalli (Jangalpalaya)","Kannada 6:30 PM · Monday","Kariyapanahalli (Jangalpalaya), Bengaluru","https://maps.app.goo.gl/kuRxVxa5ycADKGZS8"]
 ]
};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.textContent=h;return e}
var tl=document.getElementById("times");
D.times.forEach(function(t){
 var card=el("article","service-row");
 var top=el("div","service-top");top.appendChild(el("span","service-name",t[0]));top.appendChild(el("strong","service-time",t[1]));
 card.appendChild(top);card.appendChild(el("span","service-place",t[2]));card.appendChild(el("p","service-address",t[3]));tl.appendChild(card);
});
var mg=document.getElementById("min");
D.ministries.forEach(function(m){var c=el("div","pc"),im=el("div","im"),i=el("i","","✦");im.appendChild(i);c.appendChild(im);c.appendChild(el("h3","",m[0]));c.appendChild(el("p","",m[1]));var a=el("a","mini","Contact us");a.href="#contact";c.appendChild(a);mg.appendChild(c)});
var eg=document.getElementById("egrid");
D.events.forEach(function(e){var c=el("article","card event-card");c.appendChild(el("span","event-day",e[1]));c.appendChild(el("h3","",e[0]));c.appendChild(el("p","",e[2]));eg.appendChild(c)});
var cg=document.getElementById("cgrid"),fc=document.getElementById("fch");
D.churches.forEach(function(n){var c=el("div","card church-card");c.appendChild(el("span","event-day",n[1]));c.appendChild(el("h3","",n[0]));c.appendChild(el("p","",n[2]));c.appendChild(el("p","service-address",n[3]));var a=el("a","mini","View church location");a.href=n[4];a.target="_blank";a.rel="noopener";c.appendChild(a);cg.appendChild(c);var li=el("li"),fa=el("a","",n[0]);fa.href="#churches";li.appendChild(fa);fc.appendChild(li)});
var cats=["All","Latest","Messages"],tabs=document.getElementById("stabs"),sr=document.getElementById("srows"),cur="All";
function render(){
 sr.textContent="";
 D.sermons.forEach(function(s){
  if(cur!=="All"&&s[2]!==cur)return;
  var card=el("a","sermon-card");
  card.href=s[3];card.target="_blank";card.rel="noopener";
  var media=el("div","sermon-media");
  var thumb=el("img","sermon-thumb");
  thumb.src="https://img.youtube.com/vi/"+s[4]+"/hqdefault.jpg";
  thumb.alt="YouTube thumbnail for "+s[0];
  thumb.loading="lazy";
  thumb.onerror=function(){this.src="https://img.youtube.com/vi/"+s[4]+"/0.jpg"};
  media.appendChild(thumb);
  var play=el("span","sermon-play","▶");media.appendChild(play);
  if(s[2]==="Latest")media.appendChild(el("span","latest-label","LATEST"));
  card.appendChild(media);
  var copy=el("div","sermon-copy");
  copy.appendChild(el("h3","",s[0]));
  copy.appendChild(el("p","",s[1]));
  var watch=el("span","sermon-watch","Watch message ↗");copy.appendChild(watch);
  card.appendChild(copy);
  sr.appendChild(card);
 });
 Array.prototype.forEach.call(tabs.children,function(b){b.setAttribute("aria-pressed",b.textContent===cur)});
}
cats.forEach(function(k){var b=el("button","",k);b.type="button";b.onclick=function(){cur=k;render()};tabs.appendChild(b)});render();
var yr=document.getElementById("year");if(yr)yr.textContent=new Date().getFullYear();
var ex=document.getElementById("exg");
[["About","Our vision, mission and values","about"],["Sermons","Watch the Word","sermons"],["Join online","Sunday service, live","live"],["Plan your visit","Times and what to expect","visit"],["Ministries","Seven ways to belong","ministries"],["Events","What is coming up","events"],["Posters","Church life at Zion","posters"],["Churches","Three Zion church locations","churches"],["Youth","Prayer and fellowship","youth"],["Heavenly Armies","Our Heavenly Armies page","heavenly-armies"],["Prayer","Ask for prayer","prayer"],["Give","Support the mission","give"],["Contact","Get in touch","contact"]].forEach(function(x){var a=el("a","card");a.href="#"+x[2];a.appendChild(el("h3","",x[0]));a.appendChild(el("p","",x[1]));ex.appendChild(a)});
var PG=["sermons","live","visit","about","ministries","events","posters","churches","youth","heavenly-armies","prayer","give","contact"];
function route(){var h=location.hash.slice(1);if(PG.indexOf(h)<0)h="home";var home=h==="home";
 document.querySelector(".hero").style.display=home?"":"none";document.getElementById("explore").style.display=home?"":"none";document.getElementById("mq").style.display=home?"":"none";
 document.getElementById("top").classList.toggle("sub",!home);
 PG.forEach(function(p){document.getElementById(p).style.display=(p===h)?"":"none"});
 window.scrollTo(0,0)}
addEventListener("hashchange",route);route();
var V=[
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
],vi=0,vb=document.getElementById("verse");
function showV(){document.getElementById("vt").textContent="\u201c"+V[vi][0]+"\u201d";document.getElementById("vr").textContent=V[vi][1]+" (KJV)"}
showV();
var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!calm){setInterval(function(){vb.classList.add("fade");setTimeout(function(){vi=(vi+1)%V.length;showV();vb.classList.remove("fade")},600)},7000);
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});document.querySelectorAll("section h2,section .card,section .pc,section .row").forEach(function(n){n.classList.add("rv");io.observe(n)})}}
var mb=document.getElementById("mb"),nv=document.getElementById("nav");
mb.onclick=function(){var o=nv.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
nv.addEventListener("click",function(e){if(e.target.tagName==="A"){nv.classList.remove("open");mb.setAttribute("aria-expanded","false")}});
document.getElementById("pf").onsubmit=function(e){e.preventDefault();var m=document.getElementById("pmsg");
 if(!document.getElementById("pr").value.trim()||!document.getElementById("pc").checked){m.textContent="Write your request and tick the consent box to continue.";return}
 m.textContent="This preview does not send or store requests yet. A secure backend will be connected before launch."};

// UX details: reading progress, sticky-header state and active navigation.
(function(){
  var progress=document.createElement('div');
  progress.className='read-progress';
  progress.innerHTML='<span></span>';
  document.body.appendChild(progress);
  var bar=progress.firstElementChild,header=document.querySelector('header');
  function updateScroll(){
    var max=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.width=(max>0?(window.scrollY/max)*100:0)+'%';
    header.classList.toggle('scrolled',window.scrollY>12);
  }
  addEventListener('scroll',updateScroll,{passive:true});updateScroll();
  function markActive(){
    var current=location.hash||'#top';
    document.querySelectorAll('nav a').forEach(function(a){
      if(a.getAttribute('href')===current){a.setAttribute('aria-current','page')}
      else{a.removeAttribute('aria-current')}
    });
  }
  addEventListener('hashchange',markActive);markActive();
})();

