/* Editable static copy only. Live application data, forms and listeners stay in the native modules. */
const SiteFields = {
  nativeMediaLayout(route,index){
    return route==="home"&&[0,2].includes(index)||route==="welcome"&&index===0;
  },
  extra(el,key) {
    if(key==="visit/faq")return [...el.querySelectorAll(".faq details")].flatMap((entry,i)=>[0,8].includes(i)?[]:[entry.querySelector("summary"),entry.querySelector("p")]);
    if(["about/pastor","about/church-testimony","about/team"].includes(key))return [...el.querySelectorAll(".prose>.note-card>p")];
    return [];
  },
  sections(root,route) {
    if(route==="home")return [...root.firstElementChild.children].map((el,i)=>[["Introduction","Updates","Live service","Church life","Next gathering","Testimonies","Annual theme","Prayer wall","Social links"][i],el]);
    if(route==="welcome")return [["Welcome",root.querySelector(".welcome-photo")],["Services and contact",root.querySelector(".welcome-details")]];
    return [["Original layout",root.firstElementChild]];
  },
  fields(el,route) {
    if(!el || route==="give")return [];
    const selector=".contact-direct h2,.contact-direct h3,.contact-desk form h3,.contact-desk form h2,#church-locations>h2,h1,.page-head>.lead,.hero-grid>div:first-child>.lead,.welcome>.container>.lead,.container.section>p.lead,.prose>p,.prose>.blk-h,.prose>.blk-list>li,.prose>.blk-quote>blockquote,.hero-grid>div:first-child .cta-row a,.welcome-actions a:first-child,.hub-h,.b2-section-title,.home-story .split h2,.home-story .split .lead,.home-story .split a,.social-band h2,.social-band p,.tb>h2,.hero-grid>.gather-photo img";
    return [...el.querySelectorAll(selector)].filter(n=>(!n.closest("form,.lazy,.app-main,.list-card")||n.matches(".contact-desk form>h3")) && !n.querySelector("a,input,button,select") && (n.tagName==="IMG"||n.textContent.trim())).map(n=>({node:n,label:({H1:"Headline",H2:"Heading",H3:"Heading",P:"Paragraph",LI:"List item",A:"Button",IMG:"Image",BLOCKQUOTE:"Quote"})[n.tagName],value:n.tagName==="IMG"?n.getAttribute("src"):n.innerText.trim(),href:n.getAttribute("href")||""}));
  }
};
