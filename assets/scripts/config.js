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
  supabase: { url: "", anonKey: "" },
  environment: "disabled", // The same-origin server supplies the validated runtime configuration.
  features: { portal: false, admin: true },

  /* The big "The Year of …" banner on the homepage. Change these each year. */
  yearTheme: { year: "", lead: "", title: "" },

  /* Social links. Leave a link empty to hide it. */
  social: {
    youtube: "https://www.youtube.com/@ZionChurchBanglore1999",
    whatsapp: "https://wa.me/919880465225",
    facebook: "https://www.facebook.com/ZionFullGospelChurch/",
    instagram: "", // Awaiting official profile confirmation
    telegram: "",
    x: ""
  },

  /* Live streaming */
  live: {
    youtubeVideoId: "EQY-RG33x80",           // the YouTube video of the current or latest live service
    youtubeChannelId: "UCNv9BRJap2ZK0UCWByTefmQ",                     // optional: channel ID (starts with UC) so the player always shows the live stream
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
    mode: "off",
    receiptNote: ""                           // e.g. a registration number to print on receipts
  },

  /* Chatbot. Works on its own. To connect a real AI, put the URL of your own function here (see README). */
  chatbot: { endpoint: "" }
};
CONFIG.staticPublic=true;CONFIG.features.admin=false;CONFIG.environment="production";CONFIG.supabase={"url": "https://hzrjqdiqghmvhrewwvlf.supabase.co", "anonKey": "sb_publishable_ecuoJyviVc2QBIuiFHg7Yg_I1oirX0N"};
