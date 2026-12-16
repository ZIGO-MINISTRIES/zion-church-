/* Zion Miracle Harvest Church | ZIGO Ministries — base church data (used as the starting content).
   When the database is connected, sermons, events, announcements etc. come from there instead. */
const D = {
  locations: {
    chikka: { name: "Zion Miracle Harvest Church", place: "Chikkamanahaalli", city: "Chikkamanahaalli, Bengaluru", map: "https://share.google/GR4uSq2LlSOI5Ns0F" },
    gotti:  { name: "Zion Full Gospel Church", place: "Gottigere", city: "Gottigere, Bengaluru", map: "https://share.google/tiMInjXT4bKsNVE34" },
    kariya: { name: "Zion Church", place: "Kariyapanahalli (Jangalpalaya)", city: "Kariyapanahalli (Jangalpalaya), Bengaluru", map: "https://maps.app.goo.gl/kuRxVxa5ycADKGZS8" }
  },
  /* day: 0 = Sunday … 6 = Saturday. Times are India Standard Time. */
  schedule: [
    { id: "en", nameKey: "svc.en", day: 0, h: 7,  m: 0,  loc: "chikka" },
    { id: "mk", nameKey: "svc.mk", day: 0, h: 8,  m: 0,  loc: "chikka" },
    { id: "tk", nameKey: "svc.tk", day: 0, h: 11, m: 0,  loc: "gotti" },
    { id: "hi", nameKey: "svc.hi", day: 0, h: 17, m: 30, loc: "gotti" },
    { id: "kn", nameKey: "svc.kn", day: 1, h: 18, m: 30, loc: "kariya" },
    { id: "yp", nameKey: "evt.youth", day: 1, h: 21, m: 30, online: true, join: "" },
    { id: "bs", nameKey: "evt.bible", day: 3, h: 20, m: 45, online: true, join: "" }
  ],
  ministries: ["ladies", "andrews", "prayer", "youth", "sunday", "churches", "bible"],
  /* Starting sermon library (real services from the church YouTube channel). */
  sermons: [
    { id: "s1", title: "Latest Live Service", speaker: "", preached_on: null, category: "Sunday", video_url: "https://www.youtube.com/live/EQY-RG33x80", description: "The most recent live service from Zion Miracle Harvest Church.", tags: "live, service", is_published: true },
    { id: "s2", title: "Sunday Worship Service", speaker: "", preached_on: null, category: "Sunday", video_url: "https://www.youtube.com/live/5i1TR1RPFsg", description: "Worship service recording.", tags: "worship, service", is_published: true },
    { id: "s3", title: "Sunday Worship Service", speaker: "", preached_on: null, category: "Sunday", video_url: "https://www.youtube.com/live/4IunHOL72lg", description: "Worship service recording.", tags: "worship, service", is_published: true },
    { id: "s4", title: "Church Service", speaker: "", preached_on: null, category: "Sunday", video_url: "https://www.youtube.com/live/1bEwH1fo_o0", description: "Church service recording.", tags: "service", is_published: true },
    { id: "s5", title: "Worship Service", speaker: "", preached_on: null, category: "Sunday", video_url: "https://www.youtube.com/live/Kz8j2wjH5j8", description: "Worship service recording.", tags: "worship, service", is_published: true }
  ],
  gallery: [
    { src: "assets/media/events/sunday-service-schedule.webp", alt: "Zion Sunday Power Service timings poster", caption: "Sunday and church service timings" },
    { src: "assets/media/events/youth-prayer-gathering.webp", alt: "Zion Youth Prayer Meet poster", caption: "Youth Prayer Meet · Mondays, 9:30 PM" },
    { src: "assets/media/events/midweek-bible-study.webp", alt: "Zion Bible Study poster", caption: "Bible Study · Wednesdays, 8:45 PM" }
  ],
  verses: [
    ["Be still, and know that I am God.", "Psalm 46:10"],
    ["Trust in the LORD with all thine heart; and lean not unto thine own understanding.", "Proverbs 3:5"],
    ["Fear thou not; for I am with thee: be not dismayed; for I am thy God.", "Isaiah 41:10"],
    ["I can do all things through Christ which strengtheneth me.", "Philippians 4:13"],
    ["The LORD is my shepherd; I shall not want.", "Psalm 23:1"],
    ["Come unto me, all ye that labour and are heavy laden, and I will give you rest.", "Matthew 11:28"],
    ["Be strong and of a good courage; be not afraid, neither be thou dismayed.", "Joshua 1:9"],
    ["For God so loved the world, that he gave his only begotten Son.", "John 3:16"],
    ["I was glad when they said unto me, Let us go into the house of the LORD.", "Psalm 122:1"]
  ],
  funds: [
    { id: "tithe", label: "Tithe", note: "Your regular tithe to the Lord's work." },
    { id: "offering", label: "Offering", note: "A freewill offering for the life of the church." },
    { id: "mission", label: "Missions & Outreach", note: "Supports missions and gospel outreach." },
    { id: "building", label: "Build to Impact", note: "Supports the Build to Impact projects." }
  ],
  churchList: ["Chikkamanahaalli", "Gottigere", "Kariyapanahalli (Jangalpalaya)"]
};
