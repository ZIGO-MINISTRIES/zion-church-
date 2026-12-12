/* Zion Miracle Harvest Church | ZIGO Ministries — church assistant.
   Answers from the website's own information (service times, locations, pages). It never invents facts:
   if it is not sure, it points the visitor to a person. Optionally connect a real AI in CONFIG.chatbot.endpoint (see README). */
const BOT = (() => {
  const svcList = () => D.schedule.map((s) => t("day." + s.day) + " " + fmtTime(s) + " · " + t(s.nameKey) + " (" + (s.online ? "online" : D.locations[s.loc].place) + ")").join("\n");
  const phones = () => CONFIG.phones.map((p) => p.replace("+91", "+91 ")).join(" or ");
  const L_ = (label, href) => ({ label, href });
  const intents = [
    { id: "greet", words: ["hello", "hi", "hey", "namaste", "namaskara", "vanakkam", "god bless", "good morning", "good evening"], weight: 1,
      reply: () => ({ text: "Hello, and God bless you! I'm Zion's website helper. I can tell you about service times, locations, prayer, giving, our ministries and how to visit. What would you like to know?", links: [] }) },
    { id: "times", words: ["time", "timing", "timings", "when", "service", "services", "schedule", "worship", "sunday", "sermon time", "what time", "open"], weight: 2,
      reply: () => ({ text: "Our weekly gatherings:\n" + svcList(), links: [L_("Plan your visit", "#visit/plan-visit"), L_("Calendar", "#events/calendar")] }) },
    { id: "where", words: ["where", "location", "locations", "address", "directions", "direction", "map", "near", "chikka", "gotti", "kariya", "bangalore", "bengaluru", "reach", "find you"], weight: 2,
      reply: () => ({ text: "We meet at:\n" + Object.values(D.locations).map((l) => "• " + l.name + ", " + l.place + " (" + l.city + ")").join("\n") + "\nTap a link below for directions.", links: Object.values(D.locations).map((l) => L_(l.name + " map", l.map)) }) },
    { id: "new", words: ["new", "first", "visit", "visiting", "expect", "dress", "children", "kids", "parking", "welcome", "newcomer", "never been"], weight: 2,
      reply: () => ({ text: "You are very welcome! Come as you are. Our services include worship, prayer and a message from God's Word, and our team will greet you at the door. You can read what to expect and let us know you are coming.", links: [L_("What to expect", "#visit/what-to-expect"), L_("Tell us you're coming", "#visit/first-time"), L_("Request a church visit", "#visit/request-visit")] }) },
    { id: "pastor", words: ["pastor", "leader", "leadership", "who leads", "meet the pastor", "elder"], weight: 2,
      reply: () => ({ text: "You can meet our pastor and team on the website, and you are welcome to ask to speak with a pastor in person.", links: [L_("Meet the pastor", "#visit/meet-pastor"), L_("Talk to a pastor", "#pray/pastor")] }) },
    { id: "prayer", words: ["pray", "prayer", "prayers", "intercession", "wall", "answered"], weight: 3,
      reply: () => ({ text: "We would love to pray with you. You can send a prayer request, read the prayer wall, or join our online prayer room.", links: [L_("Send a prayer request", "#pray/request"), L_("Prayer wall", "#pray/wall"), L_("Live prayer room", "#pray/room")] }) },
    { id: "room", words: ["zoom", "prayer room", "online prayer", "prayer meeting", "youth prayer"], weight: 4,
      reply: () => ({ text: "Our online prayer room runs on Zoom. " + CONFIG.zoom.schedule + ". " + (CONFIG.zoom.url ? "Tap below to join." : "The link is shared when you register for a prayer meeting."), links: [L_("Prayer room", "#pray/room"), L_("Register for a prayer meeting", "#pray/meeting")] }) },
    { id: "counsel", words: ["counselling", "counseling", "counsel", "advice", "depressed", "stress", "anxious", "marriage", "family problem", "grief", "struggling"], weight: 4,
      reply: () => ({ text: "I'm sorry you are carrying this. A pastor would be glad to talk with you in confidence. If you are in immediate danger, please call your local emergency number right away.", links: [L_("Request counselling", "#pray/counselling"), L_("Talk to a pastor", "#pray/pastor")] }) },
    { id: "live", words: ["live", "livestream", "stream", "watch", "youtube", "facebook", "online service", "video"], weight: 3,
      reply: () => ({ text: "You can watch our services live on YouTube and Facebook, and find recordings in the sermon library.", links: [L_("Watch live", "#watch/live"), L_("Sermon library", "#watch/sermons"), L_("YouTube channel", CONFIG.social.youtube)] }) },
    { id: "sermons", words: ["sermon", "sermons", "message", "messages", "preaching", "notes", "song", "songs", "playlist", "worship songs", "inspiration", "short video"], weight: 3,
      reply: () => ({ text: "Search past sermons, download notes, and enjoy songs and short encouragements on the Watch page.", links: [L_("Sermon library", "#watch/sermons"), L_("Sermon notes", "#watch/notes"), L_("Songs and playlists", "#watch/songs")] }) },
    { id: "give", words: ["give", "giving", "donate", "donation", "tithe", "tithes", "offering", "upi", "razorpay", "receipt", "mission", "gift", "support"], weight: 3,
      reply: () => ({ text: "Thank you for your generosity. You can give online by UPI or card, choose tithe, offering, missions or the building fund, and members can download receipts and see project updates.", links: [L_("Give online", "#give/online"), L_("My receipts", "#give/receipts"), L_("Transparency", "#give/transparency")] }) },
    { id: "member", words: ["member", "membership", "login", "log in", "register", "sign up", "portal", "account", "id card", "digital id", "directory", "password"], weight: 3,
      reply: () => ({ text: DB.mode === "none" ? "The member portal is opening soon. In the meantime, you can ask about church membership." : "The member portal has your profile, family details, attendance, groups, giving receipts, notifications and digital ID. It is free for members.", links: DB.mode === "none" ? [L_("Church membership", "#visit/membership-enquiry")] : [L_("Log in", "#login"), L_("Create an account", "#register"), L_("Membership enquiry", "#visit/membership-enquiry")] }) },
    { id: "baptism", words: ["baptism", "baptized", "baptised", "baptize", "water baptism"], weight: 4,
      reply: () => ({ text: "Baptism is a joyful public step of faith. You can send a baptism enquiry and a pastor will contact you.", links: [L_("Baptism enquiry", "#visit/baptism")] }) },
    { id: "gospel", words: ["jesus", "gospel", "saved", "salvation", "christian", "become a christian", "born again", "accept", "sin", "forgive"], weight: 3,
      reply: () => ({ text: "The good news is that God loves you and sent Jesus to forgive and make us new. You can read how to begin a relationship with Him, and we would love to pray with you.", links: [L_("How to become a Christian", "#visit/become-christian"), L_("The gospel", "#visit/gospel"), L_("Talk to a pastor", "#pray/pastor")] }) },
    { id: "ministry", words: ["ministry", "ministries", "youth", "ladies", "women", "andrews", "cell group", "cell", "life group", "life groups", "sunday school", "bible study", "small group", "connect", "volunteer", "serve", "serving"], weight: 3,
      reply: () => ({ text: "There are many ways to belong and serve: Ladies, Youth, Andrews cell groups, Prayer, Sunday School and Bible Study. Life Groups and volunteering are a great way to start.", links: [L_("All ministries", "#ministries"), L_("Andrews cell groups", "#ministries/andrews"), L_("Life Groups", "#connect/life-groups"), L_("Volunteer", "#connect/volunteer")] }) },
    { id: "events", words: ["event", "events", "calendar", "upcoming", "program", "programme", "conference", "retreat", "announcement"], weight: 3,
      reply: () => ({ text: "See what's coming up and register for events here.", links: [L_("Upcoming events", "#events/upcoming"), L_("Calendar", "#events/calendar")] }) },
    { id: "contact", words: ["contact", "phone", "call", "whatsapp", "email", "number", "speak", "talk to someone", "human", "person"], weight: 3,
      reply: () => ({ text: "You can reach us on " + phones() + (CONFIG.email ? " or at " + CONFIG.email : "") + ", or message us on WhatsApp.", links: [L_("WhatsApp us", "https://wa.me/" + CONFIG.whatsapp), L_("Contact page", "#contact")] }) },
    { id: "language", words: ["language", "languages", "english", "kannada", "tamil", "malayalam", "hindi"], weight: 3,
      reply: () => ({ text: "We worship in English, Malayalam, Tamil and Kannada. This website is also available in these languages from the menu at the top.\n" + D.schedule.filter((s) => !s.online).map((s) => "• " + t(s.nameKey) + ": " + t("day." + s.day) + " " + fmtTime(s)).join("\n"), links: [L_("Service times", "#visit/plan-visit")] }) },
    { id: "faq", words: ["faq", "question", "questions", "help"], weight: 1,
      reply: () => ({ text: "Here are answers to common questions. You can also ask me about service times, locations, prayer or giving.", links: [L_("FAQ", "#visit/faq")] }) },
    { id: "thanks", words: ["thanks", "thank you", "thankyou", "bye", "goodbye", "amen"], weight: 1,
      reply: () => ({ text: "God bless you! If you need anything else, I'm here.", links: [] }) }
  ];
  function match(msg) {
    const text = " " + msg.toLowerCase().replace(/[^a-z0-9ಀ-೿஀-௿ഀ-ൿ ]/g, " ").replace(/\s+/g, " ") + " ";
    let best = null, bestScore = 0;
    intents.forEach((it) => {
      let score = 0;
      it.words.forEach((w) => { if (text.includes(" " + w + " ") || (w.length > 4 && text.includes(w))) score += it.weight + (w.includes(" ") ? 2 : 0); });
      if (score > bestScore) { best = it; bestScore = score; }
    });
    return best;
  }
  const fallback = () => ({ text: "I'm not sure about that one, and I don't want to guess. A member of our team will be happy to help. You can also try asking about service times, locations, prayer, giving or ministries.", links: [L_("Message us on WhatsApp", "https://wa.me/" + CONFIG.whatsapp), L_("Contact page", "#contact"), L_("FAQ", "#visit/faq")] });
  async function answer(msg, history) {
    if (CONFIG.chatbot.endpoint) {
      try {
        const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 12000);
        const res = await fetch(CONFIG.chatbot.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: msg, history: history.slice(-6), language: lang }), signal: ctl.signal });
        clearTimeout(to);
        if (res.ok) { const j = await res.json(); if (j && typeof j.reply === "string" && j.reply.trim()) return { text: j.reply.trim().slice(0, 1500), links: Array.isArray(j.links) ? j.links.filter((l) => l && typeof l.label === "string" && /^(#|https?:)/.test(l.href)).slice(0, 4) : [] }; }
      } catch (e) { /* fall back to the built-in answers */ }
    }
    const it = match(msg);
    return it ? it.reply() : fallback();
  }
  return { answer, suggestions: ["Service times", "Where are you located?", "I'm new here", "I need prayer", "How do I give?", "Watch live"] };
})();

function initChatbot() {
  const root = $("#chat-root");
  if (!root || root.dataset.ready) return;
  root.dataset.ready = "1";
  const log = h("div", { class: "chat-log", "aria-live": "polite", role: "log" });
  const input = h("input", { type: "text", maxLength: 300, placeholder: "Ask about services, prayer, giving…", "aria-label": "Your question", autocomplete: "off" });
  const chips = h("div", { class: "chat-chips" });
  const history = [];
  const panel = h("section", { class: "chat-panel", id: "chat-panel", role: "dialog", "aria-label": "Zion church assistant" },
    h("div", { class: "chat-head" }, h("div", null, h("b", null, "Ask Zion"), h("small", null, "Automated helper · not a person")), h("button", { class: "icon-btn", type: "button", "aria-label": "Close chat", onclick: () => toggle(false) }, icon("close", 18))),
    log, chips, h("form", { class: "chat-form", onsubmit: (e) => { e.preventDefault(); send(input.value); } }, input, h("button", { class: "btn primary sm", type: "submit", "aria-label": "Send" }, icon("arrow", 16))));
  const fab = h("button", { class: "chat-fab", type: "button", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "chat-panel", onclick: () => toggle(!panel.classList.contains("open")) }, icon("chat", 20), h("span", { class: "lbl" }, "Ask Zion"));
  root.append(panel, fab);
  function toggle(open) {
    panel.classList.toggle("open", open); fab.setAttribute("aria-expanded", String(open));
    if (open) { if (!log.children.length) bot({ text: "Hello! I'm Zion's website helper. Ask me about service times, locations, prayer, giving or how to visit.", links: [] }); setTimeout(() => input.focus(), 0); } else fab.focus();
  }
  function bot(m) {
    const el = h("div", { class: "msg bot" }, m.text);
    if (m.links && m.links.length) el.append(h("div", { class: "chat-links" }, m.links.map((l) => h("a", { class: "btn soft sm", href: l.href, target: /^https?:/.test(l.href) ? "_blank" : null, rel: /^https?:/.test(l.href) ? "noopener noreferrer" : null, onclick: () => { if (!/^https?:/.test(l.href) && window.innerWidth < 700) toggle(false); } }, l.label))));
    log.append(el); log.scrollTop = log.scrollHeight;
  }
  async function send(text) {
    text = String(text || "").trim().slice(0, 300);
    if (!text) return;
    input.value = "";
    log.append(h("div", { class: "msg me" }, text)); history.push({ role: "user", text });
    const wait = h("div", { class: "msg bot" }, "…"); log.append(wait); log.scrollTop = log.scrollHeight;
    const m = await BOT.answer(text, history);
    wait.remove(); bot(m); history.push({ role: "bot", text: m.text });
  }
  function drawChips() { clear(chips); BOT.suggestions.forEach((s) => chips.append(h("button", { class: "chip-btn", type: "button", onclick: () => send(s) }, s))); }
  drawChips();
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("open")) toggle(false); });
  window.refreshChat = () => {};
}
