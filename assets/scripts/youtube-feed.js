/* Public metadata only; the GitHub Actions runner holds the YouTube API key. */
const YouTubeFeed = (() => {
  const idPattern = /^[A-Za-z0-9_-]{11}$/;
  const dateFormat = new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"});
  function day(value) {
    const d = new Date(value);
    if (!Number.isFinite(d.getTime())) return "";
    const p = Object.fromEntries(dateFormat.formatToParts(d).map(x=>[x.type,x.value]));
    return p.year+"-"+p.month+"-"+p.day;
  }
  function cutoff(now) {
    const [y,m,d] = day(now).split("-").map(Number);
    const last = new Date(Date.UTC(y-2,m,0)).getUTCDate();
    return String(y-2).padStart(4,"0")+"-"+String(m).padStart(2,"0")+"-"+String(Math.min(d,last)).padStart(2,"0");
  }
  function eligible(value,now=new Date()) {
    if(typeof value!=="string" || !/^\d{4}-\d{2}-\d{2}T/.test(value)) return false;
    const stamp=Date.parse(value);
    return Number.isFinite(stamp) && stamp<=now.getTime() && day(stamp)>=cutoff(now);
  }
  function validVideo(v) {
    return v && typeof v.id==="string" && idPattern.test(v.id) && typeof v.title==="string";
  }
  function list(feed,kind,now=new Date()) {
    const ids=feed?.groups?.[kind];
    if(!Array.isArray(ids))return [];
    return [...new Set(ids)].map(id=>feed.videos?.[id]).filter(v=>validVideo(v)&&eligible(v.publishedAt,now))
      .sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt));
  }
  function state(feed,now=new Date()) {
    const age=now.getTime()-Date.parse(feed?.generatedAt);
    if(!Number.isFinite(age)||age<0||age>75*60000)return {state:"unknown",video:null};
    if(feed.live?.state==="live"&&validVideo(feed.live.video))return feed.live;
    return {state:feed.live?.state==="offline"?"offline":"unknown",video:null};
  }
  let cached=null, pending=null;
  async function get(){
    if(pending)return pending;
    pending=(async()=>{
      try{
        const r=await fetch("assets/youtube-feed.json",{cache:"no-store",signal:AbortSignal.timeout(12000)});
        if(!r.ok)throw Error("Feed unavailable");
        const data=await r.json();
        if(data.version!==1||data.channelId!==CONFIG.live.youtubeChannelId||!data.groups||!data.videos
          || !Number.isFinite(Date.parse(data.generatedAt)))throw Error("Invalid feed");
        if(Date.now()-Date.parse(data.generatedAt)>24*60*60000)throw Error("Expired feed");
        cached=data;return {feed:data,failed:false};
      }catch{
        const usable=cached?.channelId===CONFIG.live.youtubeChannelId&&Date.now()-Date.parse(cached.generatedAt)<=24*60*60000;
        return {feed:usable?cached:null,failed:true};
      }
    })().finally(()=>{pending=null});
    return pending;
  }
  // Stop polling when the current SPA route is left. Revisit always fetches.
  function subscribe(draw){
    let active=true, busy=false;
    const refresh=async()=>{
      if(!active||busy)return;
      busy=true;
      try{const result=await get();if(active)draw(result)}finally{busy=false}
    };
    refresh();
    const timer=setInterval(()=>{if(!document.hidden)refresh()},5*60000);
    const visibility=()=>{if(!document.hidden)refresh()};
    document.addEventListener("visibilitychange",visibility);
    onLeave(()=>{active=false;clearInterval(timer);document.removeEventListener("visibilitychange",visibility)});
  }
  return {day,cutoff,eligible,list,state,subscribe};
})();

function ytStatus(result, kind){
  if(!result.feed)return ds("Videos are temporarily unavailable. Visit our YouTube channel.","ವೀಡಿಯೊಗಳು ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ನಮ್ಮ YouTube ಚಾನೆಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.","वीडियो अस्थायी रूप से उपलब्ध नहीं हैं। हमारे YouTube चैनल पर जाएँ।");
  if(kind && ["sermons","worship"].includes(kind) && result.feed.playlistStatus?.[kind]!=="ok")
    return ds("This YouTube playlist is not connected yet.","ಈ YouTube ಪ್ಲೇಪಟ್ಟಿ ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.","यह YouTube प्लेलिस्ट अभी जुड़ी नहीं है।");
  if(result.failed||Date.now()-Date.parse(result.feed.generatedAt)>75*60000)
    return ds("Showing the last available update. Check YouTube for the newest videos.","ಕೊನೆಯ ಲಭ್ಯ ನವೀಕರಣವನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ. ಹೊಸ ವೀಡಿಯೊಗಳಿಗಾಗಿ YouTube ನೋಡಿ.","अंतिम उपलब्ध अपडेट दिखाया जा रहा है। नए वीडियो के लिए YouTube देखें।");
  return "";
}
function ytChannelLink(){
  return ctaBtn({label:ds("Open YouTube channel","YouTube ಚಾನೆಲ್ ತೆರೆಯಿರಿ","YouTube चैनल खोलें"),href:CONFIG.social.youtube,kind:"ghost",icon:"ext"});
}
function ytCard(v){
  const url="https://www.youtube.com/watch?v="+v.id;
  const play=ds("Watch","ವೀಕ್ಷಿಸಿ","देखें")+" "+v.title;
  const image=h("img",{src:"https://img.youtube.com/vi/"+v.id+"/hqdefault.jpg",alt:"",loading:"lazy",width:480,height:360});
  const thumb=v.embeddable ? h("button",{class:"thumb",type:"button","aria-label":play,onclick:()=>openVideo(v.title,url)},image,h("span",{class:"play-ico"},icon("play",22)))
    :h("a",{class:"thumb",href:url,target:"_blank",rel:"noopener noreferrer","aria-label":play},image,h("span",{class:"play-ico"},icon("play",22)));
  return h("article",{class:"card media-card"},thumb,h("div",{class:"media-body"},h("h3",null,v.title),
    h("p",{class:"muted small"},fmtDate(YouTubeFeed.day(v.publishedAt))),h("a",{class:"btn ghost sm",href:url,target:"_blank",rel:"noopener noreferrer"},ds("Watch on YouTube","YouTube ನಲ್ಲಿ ವೀಕ್ಷಿಸಿ","YouTube पर देखें"))));
}
function ytVideoGrid(kind,options={}){
  const root=h("div",{class:"stack"}), status=h("p",{class:"muted small",role:"status"},ds("Loading YouTube videos…","YouTube ವೀಡಿಯೊಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…","YouTube वीडियो लोड हो रहे हैं…"));
  const grid=h("div",{class:"grid g3"}), more=h("div",{class:"cta-row center"});
  let records=[],shown=options.limit||9,lastSignature="";
  root.append(status,grid,more);
  const draw=()=>{
    grid.replaceChildren(...records.slice(0,shown).map(ytCard));
    more.replaceChildren();
    if(!options.limit&&records.length>shown)more.append(h("button",{class:"btn ghost",type:"button",onclick:()=>{shown+=12;draw()}},ds("Show more","ಇನ್ನಷ್ಟು ತೋರಿಸಿ","और दिखाएँ")));
  };
  YouTubeFeed.subscribe(result=>{
    const all=YouTubeFeed.list(result.feed,kind);
    records=all.slice(options.skip||0);
    status.textContent=ytStatus(result,kind)||(!records.length?(options.skip&&all.length?ds("All eligible videos are shown above.","ಎಲ್ಲ ವೀಡಿಯೊಗಳನ್ನು ಮೇಲೆ ತೋರಿಸಲಾಗಿದೆ.","सभी योग्य वीडियो ऊपर दिखाए गए हैं।"):ds("No eligible videos in the last two years.","ಕಳೆದ ಎರಡು ವರ್ಷಗಳಲ್ಲಿ ಯಾವುದೇ ವೀಡಿಯೊಗಳು ಇಲ್ಲ.","पिछले दो वर्षों में कोई वीडियो नहीं है।")):"");
    const signature=JSON.stringify(records);
    if(signature!==lastSignature){lastSignature=signature;draw()}
    if(!records.length)more.replaceChildren(ytChannelLink());
  });
  return root;
}
function ytLivePanel(){
  const root=h("div",{class:"stack"}), status=h("p",{class:"muted",role:"status"},ds("Checking live status…","ನೇರಪ್ರಸಾರದ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…","लाइव स्थिति जाँची जा रही है…")), player=h("div");
  root.append(status,player);
  let signature="";
  YouTubeFeed.subscribe(result=>{
    const live=result.failed?{state:"unknown",video:null}:YouTubeFeed.state(result.feed);
    status.textContent=live.state==="live"?ds("Live now on YouTube","ಈಗ YouTube ನಲ್ಲಿ ನೇರಪ್ರಸಾರ","YouTube पर अभी लाइव"):live.state==="offline"?ds("There is no active YouTube livestream right now.","ಈಗ YouTube ನೇರಪ್ರಸಾರ ಇಲ್ಲ.","अभी कोई YouTube लाइव प्रसारण नहीं है।"):ds("Live status is unavailable. Check the channel for an active stream.","ನೇರಪ್ರಸಾರದ ಸ್ಥಿತಿ ಲಭ್ಯವಿಲ್ಲ. ಚಾನೆಲ್ ಪರಿಶೀಲಿಸಿ.","लाइव स्थिति उपलब्ध नहीं है। चैनल देखें।");
    const current=live.state+":"+(live.video?.id||"");
    if(signature===current)return;
    signature=current;
    player.replaceChildren();
    if(live.state==="live"){
      const v=live.video;
      player.append(h("h3",null,v.title));
      if(v.embeddable)player.append(createPlayer(v.id,{title:v.title,label:ds("Play live service","ನೇರಪ್ರಸಾರ ವೀಕ್ಷಿಸಿ","लाइव सेवा देखें")}));
      player.append(
        h("a",{class:"btn primary",href:"https://www.youtube.com/watch?v="+v.id,target:"_blank",rel:"noopener noreferrer"},ds("Watch live on YouTube","YouTube ನಲ್ಲಿ ನೇರವಾಗಿ ವೀಕ್ಷಿಸಿ","YouTube पर लाइव देखें")));
    }
  });
  return root;
}

function ytInspiration(){
  const root=h("div",{class:"stack"}),status=h("p",{class:"muted small",role:"status"},ds("Loading videos…","ವೀಡಿಯೊಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…","वीडियो लोड हो रहे हैं…")),grid=h("div",{class:"grid g3"}),more=h("div",{class:"cta-row center"});
  root.append(status,grid,more,ytChannelLink());
  let result=null,curated=null,last="",shown=9;
  function draw(){
    if(!result||curated===null)return;
    const ids=new Set(curated.map(m=>youtubeId(m.url)).filter(Boolean));
    const list=YouTubeFeed.list(result.feed,"uploads").filter(v=>ids.has(v.id));
    status.textContent=ytStatus(result)||(!list.length?ds("No recent inspirational videos are available.","ಇತ್ತೀಚಿನ ಪ್ರೇರಣಾದಾಯಕ ವೀಡಿಯೊಗಳು ಲಭ್ಯವಿಲ್ಲ.","हाल के प्रेरणादायक वीडियो उपलब्ध नहीं हैं।"):"");
    const signature=JSON.stringify(list)+":"+shown;
    if(signature===last)return;
    last=signature;
    grid.replaceChildren(...list.slice(0,shown).map(ytCard));
    more.replaceChildren();
    if(list.length>shown)more.append(h("button",{class:"btn ghost",type:"button",onclick:()=>{shown+=9;draw()}},ds("Show more","ಇನ್ನಷ್ಟು ತೋರಿಸಿ","और दिखाएँ")));
  }
  safeList("media_items",{filter:{kind:["inspiration"],is_published:true},order:["created_at",false]}).then(r=>{curated=r;draw()}).catch(()=>{curated=[];draw()});
  YouTubeFeed.subscribe(value=>{result=value;draw()});
  return root;
}
