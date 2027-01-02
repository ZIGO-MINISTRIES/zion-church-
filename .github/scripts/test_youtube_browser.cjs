const {readFileSync}=require("node:fs");
const vm=require("node:vm"),assert=require("node:assert/strict");
const context=vm.createContext({Intl,Date,Set,Map,Object,Array,Number,String,JSON});
vm.runInContext(readFileSync("assets/scripts/youtube-feed.js","utf8")+"\nthis.feed=YouTubeFeed",context);
const f=context.feed, now=new Date("2027-01-02T12:00:00Z");
assert.equal(f.cutoff(now),"2025-01-02");
assert.equal(f.cutoff(new Date("2028-02-29T12:00:00Z")),"2026-02-28");
assert(f.eligible("2025-01-01T18:30:00Z",now));
assert(!f.eligible("2025-01-01T18:29:59Z",now));
assert(!f.eligible("2027-01-02T12:01:00Z",now));
assert(!f.eligible("bad",now));
const a="aaaaaaaaaaa",b="bbbbbbbbbbb",c="ccccccccccc";
const demo={generatedAt:"2027-01-02T11:40:00Z",videos:{
  [a]:{id:a,title:"Eligible",publishedAt:"2025-01-01T18:30:00Z"},
  [b]:{id:b,title:"Old",publishedAt:"2025-01-01T18:29:59Z"},
  [c]:{id:c,title:"New",publishedAt:"2027-01-01T00:00:00Z"}
},groups:{uploads:[a,b,a,c],sermons:[a,b,c],worship:[b,a,c]},live:{state:"live",video:{id:c,title:"Live"}}};
for(const kind of ["uploads","sermons","worship"]) assert.equal(f.list(demo,kind,now).map(v=>v.id).join(","),c+","+a);
assert.equal(f.state(demo,now).state,"live");
assert.equal(f.state({...demo,live:{state:"offline"}},now).state,"offline");
assert.equal(f.state(demo,new Date("2027-01-02T14:00:00Z")).state,"unknown");
assert.equal(f.list(demo,"uploads",new Date("2027-01-03T12:00:00Z")).map(v=>v.id).join(","),c);
console.log("Browser-side rolling window, deduplication, newest-first and live freshness checks passed.");
