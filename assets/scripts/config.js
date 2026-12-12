/* Zion Miracle Harvest Church | ZIGO Ministries — site settings.
   This is the ONE file to edit when you connect services. See README.md. */
const CONFIG = {
  churchName: "Zion Miracle Harvest Church",
  tagline: "ZIGO Ministries · Bengaluru",
  whatsapp: "919880465225",                 // WhatsApp number, country code first, no + or spaces
  phones: ["+919880465225", "+919632232345"],
  email: "",                                 // church email shown in the footer and contact page
  timezoneOffsetMinutes: 330,                // India Standard Time

  /* Member portal + admin dashboard database (Supabase). Leave empty until you have created the project. */
  supabase: { url: "url: "https://hzrjqdiqghmvhrewwlf.supabase.co"", anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6cmpxZGlxZ2htdmhyZXd3dmxmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwMjMzNTQsImV4cCI6MjExMjU5OTM1NH0.HQPfmCWnqSU6oykOY50_J7NqPOSoExufIHnc4SUoWJI" },
  /* Sample-data demo: lets you try the portal and dashboard with fake data stored in your own browser.
     It ONLY switches on when the site is opened from a file or localhost, never on your real web address. */
  demo: true,
  features: { portal: true, admin: true },

  /* The big "The Year of …" banner on the homepage. Change these each year. */
  yearTheme: {
    year: 2027,
    lead: "The Year of",
    title: "Harvest",
    verse: "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
    ref: "Galatians 6:9 · KJV"
  },

  /* Social links. Leave a link empty to hide it. */
  social: {
    youtube: "https://www.youtube.com/@ZionChurchBanglore1999",
    whatsapp: "https://wa.me/919880465225",
    facebook: "",
    instagram: "",
    telegram: "",
    x: ""
  },

  /* Live streaming */
  live: {
    youtubeVideoId: "EQY-RG33x80",           // the YouTube video of the current or latest live service
    youtubeChannelId: "",                     // optional: channel ID (starts with UC) so the player always shows the live stream
    facebookUrl: ""                           // link to your Facebook live video or Facebook page video
  },

  /* Live prayer room on Zoom */
  zoom: {
    url: "",                                  // your permanent Zoom meeting link
    meetingId: "",
    passcode: "",
    schedule: "Every Monday, 9:30 PM IST (Youth Prayer)"
  },

  /* Giving */
  give: {
    upiId: "",                                // e.g. zionchurch@okhdfcbank — shows the UPI QR code when filled in
    upiName: "Zion Miracle Harvest Church",
    razorpayKeyId: "",                        // public key id (starts with rzp_live_ or rzp_test_)
    razorpayLinks: {},                        // optional fallback: { tithe: "https://rzp.io/l/…", offering: "…", mission: "…", building: "…" }
    receiptNote: ""                           // e.g. a registration number to print on receipts
  },

  /* Chatbot. Works on its own. To connect a real AI, put the URL of your own function here (see README). */
  chatbot: { endpoint: "" }
};
