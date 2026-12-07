
var D={
 times:[
  ["English Service","7:00 AM","Chikkakammana Halli","ZMHC, Zion Street, Eagle Ridge, Smriti Nagar, 4th Cross Road, Chikkakammana Halli, Bengaluru."],
  ["Malayalam–Kannada Service","8:00 AM","Chikkakammana Halli","ZMHC, Zion Street, Eagle Ridge, Smriti Nagar, 4th Cross Road, Chikkakammana Halli, Bengaluru."],
  ["Tamil–Kannada Service","11:00 AM","Gottigere","Apartment Road, Zion FG, Church Road, near Little Angels School, South Avenue, Gottigere, Bengaluru."],
  ["Kannada Service","6:30 PM · Monday","Kariyappanahalli","Zion Church, Mummy Daddy Layout, Bannerughatta, Bengaluru, Karnataka 560083."]
 ],
 ministries:[["Ladies Ministry","Fellowship, study and support for women."],["Andrews Ministry","Our Gospel Mission Team, taking the message out."],["Prayer Ministry","Intercession for the church and the city."],["Youth Ministry","Teaching and friendship for young people."],["Sunday School","Bible lessons for children."],["Churches","Sister churches, missions and church planting."],["Bible Study Online","Study Scripture with us from anywhere."]],
 sermons:[["Sample sermon title","Speaker name, Sunday","Faith"],["Sample sermon title","Speaker name, Sunday","Prayer"],["Sample sermon title","Speaker name, Sunday","Family"],["Sample sermon title","Speaker name, Sunday","Faith"]],
 events:[
  ["Youth Prayer Meet","Every Monday","9:30 PM · Online through Zoom"],
  ["Bible Study","Every Wednesday","8:45 PM · Online through Zoom"]
 ],
 churches:[
  ["Zion Miracle Harvest Church","Chikkakammana Halli","English 7:00 AM · Malayalam–Kannada 8:00 AM","ZMHC, Zion Street, Eagle Ridge, Smriti Nagar, 4th Cross Road, Chikkakammana Halli, Bengaluru."],
  ["Zion Full Gospel Church","Gottigere","Tamil–Kannada 11:00 AM","Apartment Road, Zion FG, Church Road, near Little Angels School, South Avenue, Gottigere, Bengaluru."],
  ["Zion Church","Kariyappanahalli","Kannada 6:30 PM · Monday","Mummy Daddy Layout, Bannerughatta, Bengaluru, Karnataka 560083."]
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
D.churches.forEach(function(n){var c=el("div","card church-card");c.appendChild(el("span","event-day",n[1]));c.appendChild(el("h3","",n[0]));c.appendChild(el("p","",n[2]));c.appendChild(el("p","service-address",n[3]));var a=el("a","mini","View church location");a.href="https://share.google/pP6s5mFoay0EqNQP4";a.target="_blank";a.rel="noopener";c.appendChild(a);cg.appendChild(c);var li=el("li"),fa=el("a","",n[0]);fa.href="#churches";li.appendChild(fa);fc.appendChild(li)});
var cats=["All"].concat(Array.from(new Set(D.sermons.map(function(s){return s[2]})))),tabs=document.getElementById("stabs"),sr=document.getElementById("srows"),cur="All";
function render(){sr.textContent="";D.sermons.forEach(function(s){if(cur!=="All"&&s[2]!==cur)return;var r=el("div","row");r.appendChild(el("div","av","▶"));var d=el("div");d.appendChild(el("h3","",s[0]));d.appendChild(el("p","",s[1]+", "+s[2]));r.appendChild(d);sr.appendChild(r)});
Array.prototype.forEach.call(tabs.children,function(b){b.setAttribute("aria-pressed",b.textContent===cur)})}
cats.forEach(function(k){var b=el("button","",k);b.type="button";b.onclick=function(){cur=k;render()};tabs.appendChild(b)});render();
var ex=document.getElementById("exg");
[["About","Our vision, mission and values","about"],["Sermons","Watch the Word","sermons"],["Join online","Sunday service, live","live"],["Plan your visit","Times and what to expect","visit"],["Ministries","Seven ways to belong","ministries"],["Events","What is coming up","events"],["Posters","Church life at Zion","posters"],["Churches","The four ZIGO churches","churches"],["Youth","Zion English Church","youth"],["Heavenly Armies","Our Heavenly Armies page","heavenly-armies"],["Prayer","Ask for prayer","prayer"],["Give","Support the mission","give"],["Contact","Get in touch","contact"]].forEach(function(x){var a=el("a","card");a.href="#"+x[2];a.appendChild(el("h3","",x[0]));a.appendChild(el("p","",x[1]));ex.appendChild(a)});
var PG=["sermons","live","visit","about","ministries","events","posters","churches","youth","heavenly-armies","prayer","give","contact"];
function route(){var h=location.hash.slice(1);if(PG.indexOf(h)<0)h="home";var home=h==="home";
 document.querySelector(".hero").style.display=home?"":"none";document.getElementById("explore").style.display=home?"":"none";document.getElementById("mq").style.display=home?"":"none";
 document.getElementById("top").classList.toggle("sub",!home);
 PG.forEach(function(p){document.getElementById(p).style.display=(p===h)?"":"none"});
 window.scrollTo(0,0)}
addEventListener("hashchange",route);route();
var V=[["For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.","John 3:16"],["Come unto me, all ye that labour and are heavy laden, and I will give you rest.","Matthew 11:28"],["I was glad when they said unto me, Let us go into the house of the LORD.","Psalm 122:1"],["The LORD is my shepherd; I shall not want.","Psalm 23:1"],["Out of Zion, the perfection of beauty, God hath shined.","Psalm 50:2"]],vi=0,vb=document.getElementById("verse");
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

