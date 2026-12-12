/* Zion Miracle Harvest Church | ZIGO Ministries — page content.
   Loaded after i18n.js. Three things live here:
   1. Extra interface translations (merged into I18N.T).
   2. PROFILE: details only the church can supply (pastor, team, church story).
      While a field is empty the page shows a friendly "coming soon" note.
   3. CONTENT: the About, Connect, Ministries and Gatherings pages.
   Titles and short descriptions are translated into Kannada, Tamil and Malayalam.
   Longer body text is English for now and automatically falls back to English.
   Pages marked DRAFT are general wording written for the church to review. */


/* ---------- 1. Extra interface strings: [English, Kannada, Tamil, Malayalam] ---------- */
Object.assign(I18N.T, {
  "online": ["Online", "ಆನ್‌ಲೈನ್", "ஆன்லைன்", "ഓൺലൈൻ"],
  "nav.gatherings": ["Gatherings", "ಕೂಟಗಳು", "கூடுகைகள்", "കൂടിവരവുകൾ"],
  "nav.connect": ["Connect", "ಸೇರಿಕೊಳ್ಳಿ", "இணையுங்கள்", "ചേരുക"],

  "welcome.tag": ["Welcome", "ಸ್ವಾಗತ", "வரவேற்பு", "സ്വാഗതം"],
  "welcome.h1": [
    "Welcome to<br><em>Zion Miracle Harvest Church</em>",
    "ಸ್ವಾಗತ<br><em>Zion Miracle Harvest Church</em>",
    "வரவேற்கிறோம்<br><em>Zion Miracle Harvest Church</em>",
    "സ്വാഗതം<br><em>Zion Miracle Harvest Church</em>"
  ],
  "welcome.p": [
    "We are a family of believers in Bengaluru, part of ZIGO Ministries. We gather to worship, study God's Word, pray for one another and take the good news to others. Wherever you are in your faith journey, there is a place for you here.",
    "ನಾವು ಬೆಂಗಳೂರಿನಲ್ಲಿರುವ ವಿಶ್ವಾಸಿಗಳ ಕುಟುಂಬ, ZIGO Ministries ನ ಭಾಗ. ಆರಾಧಿಸಲು, ದೇವರ ವಾಕ್ಯ ಅಧ್ಯಯನ ಮಾಡಲು, ಒಬ್ಬರಿಗಾಗಿ ಒಬ್ಬರು ಪ್ರಾರ್ಥಿಸಲು ಮತ್ತು ಸುವಾರ್ತೆಯನ್ನು ಇತರರಿಗೆ ತಲುಪಿಸಲು ನಾವು ಸೇರುತ್ತೇವೆ. ನಿಮ್ಮ ನಂಬಿಕೆಯ ಪ್ರಯಾಣದಲ್ಲಿ ನೀವು ಎಲ್ಲಿದ್ದರೂ, ಇಲ್ಲಿ ನಿಮಗಾಗಿ ಒಂದು ಸ್ಥಳವಿದೆ.",
    "நாங்கள் பெங்களூருவில் உள்ள விசுவாசிகளின் குடும்பம், ZIGO Ministries-ன் ஒரு பகுதி. ஆராதிக்கவும், தேவனுடைய வார்த்தையைப் படிக்கவும், ஒருவருக்காக ஒருவர் ஜெபிக்கவும், நற்செய்தியைப் பிறருக்குக் கொண்டு செல்லவும் கூடுகிறோம். உங்கள் விசுவாசப் பயணத்தில் நீங்கள் எங்கிருந்தாலும், இங்கே உங்களுக்கு ஓர் இடம் உண்டு.",
    "ഞങ്ങൾ ബെംഗളൂരുവിലെ വിശ്വാസികളുടെ ഒരു കുടുംബമാണ്, ZIGO Ministries-ന്റെ ഭാഗം. ആരാധിക്കാനും ദൈവവചനം പഠിക്കാനും പരസ്പരം പ്രാർത്ഥിക്കാനും സുവിശേഷം മറ്റുള്ളവരിലേക്ക് എത്തിക്കാനും ഞങ്ങൾ ഒത്തുചേരുന്നു. നിങ്ങളുടെ വിശ്വാസയാത്രയിൽ എവിടെയായിരുന്നാലും ഇവിടെ നിങ്ങൾക്ക് ഒരിടമുണ്ട്."
  ],
  "welcome.times": ["Service timings", "ಸೇವಾ ಸಮಯ", "ஆராதனை நேரங்கள்", "ആരാധനാ സമയങ്ങൾ"],
  "welcome.more": ["More details", "ಹೆಚ್ಚಿನ ವಿವರಗಳು", "மேலும் விவரங்கள்", "കൂടുതൽ വിവരങ്ങൾ"],

  "ticker.label": ["COMING UP", "ಮುಂಬರುವ", "வரவிருக்கும்", "വരുന്നു"],
  "ticker.aria": ["Upcoming events", "ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು", "வரவிருக்கும் நிகழ்வுகள்", "വരാനിരിക്കുന്ന പരിപാടികൾ"],

  "watch.h2": ["Watch our service live.", "ನಮ್ಮ ಸೇವೆಯನ್ನು ನೇರವಾಗಿ ವೀಕ್ಷಿಸಿ.", "எங்கள் ஆராதனையை நேரலையில் பாருங்கள்.", "ഞങ്ങളുടെ ആരാധന തത്സമയം കാണുക."],
  "watch.p": [
    "Join our livestream on YouTube from anywhere. Press play to watch right here, or open YouTube for the full experience.",
    "ನೀವು ಎಲ್ಲಿದ್ದರೂ YouTube ನಲ್ಲಿ ನಮ್ಮ ನೇರಪ್ರಸಾರದಲ್ಲಿ ಸೇರಿ. ಇಲ್ಲಿಯೇ ವೀಕ್ಷಿಸಲು ಪ್ಲೇ ಒತ್ತಿ, ಅಥವಾ ಪೂರ್ಣ ಅನುಭವಕ್ಕಾಗಿ YouTube ತೆರೆಯಿರಿ.",
    "நீங்கள் எங்கிருந்தாலும் YouTube-ல் எங்கள் நேரலையில் இணையுங்கள். இங்கேயே பார்க்க Play அழுத்துங்கள், அல்லது முழு அனுபவத்திற்கு YouTube-ஐத் திறக்கவும்.",
    "നിങ്ങൾ എവിടെയായാലും YouTube-ൽ ഞങ്ങളുടെ തത്സമയ സംപ്രേഷണത്തിൽ ചേരുക. ഇവിടെത്തന്നെ കാണാൻ പ്ലേ അമർത്തുക, അല്ലെങ്കിൽ പൂർണ്ണ അനുഭവത്തിന് YouTube തുറക്കുക."
  ],
  "watch.play": ["Play video", "ವೀಡಿಯೋ ಪ್ಲೇ ಮಾಡಿ", "வீடியோவை இயக்கு", "വീഡിയോ പ്ലേ ചെയ്യുക"],

  "tb.h2": ["Stories of what God is doing.", "ದೇವರು ಮಾಡುತ್ತಿರುವ ಕಾರ್ಯಗಳ ಕಥೆಗಳು.", "தேவன் செய்துவரும் காரியங்களின் கதைகள்.", "ദൈവം ചെയ്യുന്ന കാര്യങ്ങളുടെ കഥകൾ."],
  "tb.empty": [
    "Has God done something in your life? Share it with us. Your story can encourage someone else.",
    "ನಿಮ್ಮ ಜೀವನದಲ್ಲಿ ದೇವರು ಏನಾದರೂ ಮಾಡಿದ್ದಾರೆಯೇ? ನಮ್ಮೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ. ನಿಮ್ಮ ಕಥೆ ಇನ್ನೊಬ್ಬರನ್ನು ಪ್ರೋತ್ಸಾಹಿಸಬಹುದು.",
    "உங்கள் வாழ்வில் தேவன் ஏதாவது செய்திருக்கிறாரா? எங்களுடன் பகிருங்கள். உங்கள் சாட்சி பிறரை உற்சாகப்படுத்தும்.",
    "നിങ്ങളുടെ ജീവിതത്തിൽ ദൈവം എന്തെങ്കിലും ചെയ്തിട്ടുണ്ടോ? ഞങ്ങളോട് പങ്കുവെക്കുക. നിങ്ങളുടെ കഥ മറ്റൊരാളെ പ്രോത്സാഹിപ്പിച്ചേക്കാം."
  ],
  "tb.all": ["Read all testimonies", "ಎಲ್ಲಾ ಸಾಕ್ಷಿಗಳನ್ನು ಓದಿ", "அனைத்து சாட்சிகளையும் வாசிக்கவும்", "എല്ലാ സാക്ഷ്യങ്ങളും വായിക്കുക"],
  "tb.prev": ["Previous testimony", "ಹಿಂದಿನ ಸಾಕ್ಷಿ", "முந்தைய சாட்சி", "മുമ്പത്തെ സാക്ഷ്യം"],
  "tb.next": ["Next testimony", "ಮುಂದಿನ ಸಾಕ್ಷಿ", "அடுத்த சாட்சி", "അടുത്ത സാക്ഷ്യം"],

  "pager.prev": ["Previous", "ಹಿಂದಿನದು", "முந்தையது", "മുമ്പത്തേത്"],
  "pager.next": ["Next", "ಮುಂದಿನದು", "அடுத்தது", "അടുത്തത്"],
  "m.about": ["About this ministry", "ಈ ಸೇವೆಯ ಬಗ್ಗೆ", "இந்த ஊழியம் பற்றி", "ഈ ശുശ്രൂഷയെക്കുറിച്ച്"],
  "m.what": ["What we do", "ನಾವು ಮಾಡುವುದು", "நாங்கள் செய்வது", "ഞങ്ങൾ ചെയ്യുന്നത്"],
  "m.who": ["Who it is for", "ಯಾರಿಗಾಗಿ", "யாருக்காக", "ആർക്കുവേണ്ടി"],
  "m.when": ["When and where", "ಯಾವಾಗ ಮತ್ತು ಎಲ್ಲಿ", "எப்போது, எங்கே", "എപ്പോൾ, എവിടെ"],
  "m.involved": ["Get involved", "ಭಾಗವಹಿಸಿ", "ஈடுபடுங்கள்", "പങ്കാളികളാകൂ"],
  "m.ask": ["Ask about this ministry on WhatsApp", "WhatsApp ನಲ್ಲಿ ಈ ಸೇವೆಯ ಬಗ್ಗೆ ಕೇಳಿ", "WhatsApp-ல் இந்த ஊழியம் பற்றி கேளுங்கள்", "WhatsApp-ൽ ഈ ശുശ്രൂഷയെക്കുറിച്ച് ചോദിക്കുക"],
  "g.join": ["Join online", "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸೇರಿ", "ஆன்லைனில் இணையுங்கள்", "ഓൺലൈനിൽ ചേരുക"],
  "g.link": ["Ask for the join link", "ಸೇರುವ ಲಿಂಕ್ ಕೇಳಿ", "சேரும் இணைப்பைக் கேளுங்கள்", "ചേരാനുള്ള ലിങ്ക് ചോദിക്കുക"],
  "g.service": ["Service times", "ಸೇವಾ ಸಮಯ", "ஆராதனை நேரங்கள்", "ആരാധനാ സമയങ്ങൾ"],
  "form.phone": ["Phone (optional)", "ಫೋನ್ (ಐಚ್ಛಿಕ)", "தொலைபேசி (விருப்பம்)", "ഫോൺ (ഓപ്ഷണൽ)"],
  "form.msg": ["How can we help?", "ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?", "நாங்கள் எவ்வாறு உதவலாம்?", "ഞങ്ങൾക്ക് എങ്ങനെ സഹായിക്കാം?"],
  "form.consent": ["I agree that the church team may contact me about this.", "ಈ ಬಗ್ಗೆ ಚರ್ಚ್ ತಂಡ ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು ಎಂದು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.", "இதுபற்றி சபை குழு என்னைத் தொடர்பு கொள்ள நான் சம்மதிக்கிறேன்.", "ഇതിനെക്കുറിച്ച് സഭാ ടീമിന് എന്നെ ബന്ധപ്പെടാമെന്ന് ഞാൻ സമ്മതിക്കുന്നു."],
  "pending.default": [
    "This page is being prepared and will be updated soon. If you have any questions, please contact us.",
    "ಈ ಪುಟವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ, ಶೀಘ್ರದಲ್ಲೇ ನವೀಕರಿಸಲಾಗುವುದು. ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ ದಯವಿಟ್ಟು ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    "இந்தப் பக்கம் தயாராகி வருகிறது, விரைவில் புதுப்பிக்கப்படும். கேள்விகள் இருந்தால் எங்களைத் தொடர்பு கொள்ளுங்கள்.",
    "ഈ പേജ് തയ്യാറാക്കിക്കൊണ്ടിരിക്കുന്നു, ഉടൻ പുതുക്കും. ചോദ്യങ്ങളുണ്ടെങ്കിൽ ദയവായി ഞങ്ങളെ ബന്ധപ്പെടുക."
  ],
  "ask.contact": ["Contact us", "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ", "எங்களைத் தொடர்பு கொள்ளுங்கள்", "ഞങ്ങളെ ബന്ധപ്പെടുക"],
  "zt.svc": ["Services each week", "ವಾರದ ಸೇವೆಗಳು", "வாராந்திர ஆராதனைகள்", "ആഴ്ചയിലെ ആരാധനകൾ"],
  "zt.lang": ["Service languages", "ಸೇವಾ ಭಾಷೆಗಳು", "ஆராதனை மொழிகள்", "ആരാധനാ ഭാഷകൾ"],
  "zt.onl": ["Online gatherings", "ಆನ್‌ಲೈನ್ ಕೂಟಗಳು", "ஆன்லைன் கூடுகைகள்", "ഓൺലൈൻ കൂടിവരവുകൾ"],
  "to.yt": ["Open our YouTube channel", "ನಮ್ಮ YouTube ಚಾನೆಲ್ ತೆರೆಯಿರಿ", "எங்கள் YouTube சேனலைத் திறக்கவும்", "ഞങ്ങളുടെ YouTube ചാനൽ തുറക്കുക"]
});

/* ---------- 2. Details only the church can supply ----------
   Fill these in and the matching pages update by themselves.
   Text may be a string, or { en:"…", kn:"…", ta:"…", ml:"…" }.
   Separate paragraphs with a blank line. */
const PROFILE = {
  pastor: { name: "", role: "", message: "", testimony: "" },
  /* The story of how Zion began and what God has done through the church. */
  story: "",
  /* Example: { name:"Name", role:"Role", bio:"A line or two about them." } */
  team: []
};

/* ---------- 3. Pages ----------
   Block types: p, h, hk (heading from a translation key), list, quote:[text, cite],
   services, locations, gather:"yp"|"bs", zion, pastor, story, team, player,
   pending (optional text), form:{ heading, select?:{ label, options } }, cta:[{label|key, href|wa}] */
const WA_HELLO = "Hello Zion Miracle Harvest Church, ";

const CONTENT = {
  about: {
    title: Q("About Zion", "Zion ಬಗ್ಗೆ", "Zion பற்றி", "Zion നെക്കുറിച്ച്"),
    intro: Q("Who we are, what we believe and how we serve.", "ನಾವು ಯಾರು, ನಾವು ಏನು ನಂಬುತ್ತೇವೆ ಮತ್ತು ಹೇಗೆ ಸೇವೆ ಮಾಡುತ್ತೇವೆ.", "நாங்கள் யார், எதை நம்புகிறோம், எவ்வாறு ஊழியம் செய்கிறோம்.", "ഞങ്ങൾ ആരാണ്, എന്ത് വിശ്വസിക്കുന്നു, എങ്ങനെ ശുശ്രൂഷിക്കുന്നു."),
    items: [
      { slug: "pastor", title: Q("Pastor's Page", "ಪಾಸ್ಟರ್ ಪುಟ", "போதகர் பக்கம்", "പാസ്റ്ററുടെ പേജ്"),
        blocks: [{ pastor: true }] },
      { slug: "church-testimony", title: Q("Church Testimony", "ಚರ್ಚ್ ಸಾಕ್ಷಿ", "சபை சாட்சி", "സഭാ സാക്ഷ്യം"),
        blocks: [{ story: true }, { cta: [{ key: "tb.all", href: "#testimonies" }] }] },
      { slug: "vision", title: Q("Vision", "ದರ್ಶನ", "தரிசனம்", "ദർശനം"),
        blocks: [
          { p: QT("about.vision.p") },
          { h: QT("about.values") },
          { p: QT("about.values.p") }
        ] },
      { slug: "mission", title: Q("Mission", "ಧ್ಯೇಯ", "நோக்கம்", "ദൗത്യം"),
        blocks: [
          { p: QT("about.mission.p") },
          { list: [
            "Worship: gathering to honour God together.",
            "The Word: teaching Scripture faithfully.",
            "Prayer: praying for one another and for our city.",
            "Church planting: starting new congregations so more people can hear the good news."
          ] }
        ] },
      /* DRAFT: general wording for the pastor to review and adjust. */
      { slug: "statement-of-faith", title: Q("Statement of Faith", "ನಂಬಿಕೆಯ ಹೇಳಿಕೆ", "விசுவாச அறிக்கை", "വിശ്വാസപ്രമാണം"),
        blocks: [
          { p: "What we believe, in brief:" },
          { list: [
            "We believe the Bible is the inspired and authoritative Word of God.",
            "We believe in one God, eternally existing as Father, Son and Holy Spirit.",
            "We believe Jesus Christ is the Son of God. He was born of the virgin Mary, lived a sinless life, died on the cross for our sins, rose again from the dead and ascended to the Father.",
            "We believe all people have sinned and are saved by grace through faith in Jesus Christ alone.",
            "We believe the Holy Spirit lives in believers, empowers them for godly living and service, and equips the church.",
            "We believe in the church as the body of Christ, called to worship, fellowship, discipleship and mission.",
            "We believe in the return of Jesus Christ, the resurrection of the dead and eternal life."
          ] }
        ] },
      { slug: "zion-today", title: Q("Zion Today", "ಇಂದಿನ Zion", "இன்றைய Zion", "ഇന്നത്തെ Zion"),
        blocks: [
          { p: "Zion Miracle Harvest Church is a growing family of churches across Bengaluru, part of ZIGO Ministries. Here is a snapshot of church life today." },
          { zion: true },
          { hk: "contact.locations" },
          { locations: true },
          { cta: [{ key: "to.yt", href: "https://www.youtube.com/@ZionChurchBanglore1999" }] }
        ] },
      { slug: "team", title: Q("Our Team", "ನಮ್ಮ ತಂಡ", "எங்கள் குழு", "ഞങ്ങളുടെ ടീം"),
        blocks: [{ team: true }] },
      { slug: "governance", title: Q("Governance", "ಆಡಳಿತ", "நிர்வாகம்", "ഭരണം"),
        blocks: [{ pending: "Information about how Zion is led and governed will be shared here. If you have a question about church leadership, please contact the church office." }] },
      /* DRAFT: values-based wording for the church to review. */
      { slug: "accountability", title: Q("Accountability", "ಹೊಣೆಗಾರಿಕೆ", "பொறுப்புக்கூறல்", "ഉത്തരവാദിത്തം"),
        blocks: [
          { p: "We are accountable first to God and His Word, and also to one another and to the people we serve." },
          { list: [
            "To God: our teaching and life are measured by Scripture.",
            "To one another: we encourage, correct and care for each other in love.",
            "To the community: we handle the church's resources with honesty and care."
          ] },
          { p: "If you have a question about the church's leadership or use of resources, you are welcome to ask." },
          { cta: [{ key: "ask.contact", href: "#contact" }] }
        ] },
      /* DRAFT: general membership wording for the church to review. */
      { slug: "membership", title: Q("Membership", "ಸದಸ್ಯತ್ವ", "அங்கத்தினர் சேர்க்கை", "അംഗത്വം"),
        blocks: [
          { p: "Membership is a way of saying, \"This is my church family.\" It means belonging, growing and serving together." },
          { h: "What membership involves" },
          { list: [
            "A personal faith in Jesus Christ.",
            "Agreement with our Statement of Faith.",
            "Regular worship and fellowship with the church family.",
            "Using your gifts to serve.",
            "Supporting the church through prayer and giving."
          ] },
          { cta: [
            { label: Q("Request the membership form", "ಸದಸ್ಯತ್ವ ಫಾರ್ಮ್ ಕೇಳಿ", "அங்கத்தினர் படிவத்தைக் கேளுங்கள்", "അംഗത്വ ഫോം ആവശ്യപ്പെടുക"), wa: WA_HELLO + "I would like the membership form, please." },
            { label: Q("Statement of Faith", "ನಂಬಿಕೆಯ ಹೇಳಿಕೆ", "விசுவாச அறிக்கை", "വിശ്വാസപ്രമാണം"), href: "#about/statement-of-faith", dark: true }
          ] }
        ] },
      { slug: "sunday-services", title: Q("Sunday Services", "ಭಾನುವಾರದ ಸೇವೆಗಳು", "ஞாயிறு ஆராதனைகள்", "ഞായറാഴ്ച ആരാധനകൾ"),
        blocks: [
          { p: "Come a few minutes early, sit anywhere, and someone will welcome you. Children and youth are part of every service." },
          { hk: "times.h3" },
          { services: true },
          { cta: [{ key: "visit.find", href: "#contact" }] }
        ] },
      { slug: "community", title: Q("Community", "ಸಮುದಾಯ", "சமூகம்", "കൂട്ടായ്മ"),
        blocks: [
          { p: "Faith is lived out in friendship. At Zion you can find a place to belong through small groups, ministries and prayer." },
          { cta: [
            { label: Q("Life Groups", "ಜೀವನ ಗುಂಪುಗಳು", "வாழ்க்கை குழுக்கள்", "ലൈഫ് ഗ്രൂപ്പുകൾ"), href: "#connect/life-groups" },
            { key: "nav.ministries", href: "#ministries", dark: true },
            { key: "nav.prayer", href: "#pray", dark: true }
          ] }
        ] },
      { slug: "discipleship", title: Q("Discipleship", "ಶಿಷ್ಯತ್ವ", "சீடத்துவம்", "ശിഷ്യത്വം"),
        blocks: [
          { p: "Discipleship means following Jesus together and growing to be more like Him. We grow through the Word, prayer and serving." },
          { list: [
            "Bible Study every Wednesday night, online.",
            "Youth Prayer every Monday night, online.",
            "Sunday School for children.",
            "Life Groups for friendship and encouragement."
          ] },
          { cta: [
            { label: Q("Bible Study", "ಬೈಬಲ್ ಅಧ್ಯಯನ", "வேதாகமப் படிப்பு", "ബൈബിൾ പഠനം"), href: "#gatherings/bible-study" },
            { label: Q("Sunday School", "ಭಾನುವಾರ ಶಾಲೆ", "ஞாயிறு பள்ளி", "സൺഡേ സ്കൂൾ"), href: "#ministries/sunday", dark: true }
          ] }
        ] },
      { slug: "evangelism", title: Q("Evangelism", "ಸುವಾರ್ತಾ ಪ್ರಚಾರ", "சுவிசேஷ ஊழியம்", "സുവിശേഷീകരണം"),
        blocks: [
          { quote: ["Go ye into all the world, and preach the gospel to every creature.", "Mark 16:15 · KJV"] },
          { p: "We share the good news of Jesus Christ through our own Gospel Mission Team, Andrews Ministry, and by planting new churches." },
          { cta: [{ label: Q("Andrews Ministry", "Andrews Ministry", "Andrews Ministry", "Andrews Ministry"), href: "#ministries/andrews" }] }
        ] },
      { slug: "mandate", title: Q("Mandate", "ಆದೇಶ", "கட்டளை", "ദൗത്യകല്പന"),
        blocks: [
          { quote: ["Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost.", "Matthew 28:19 · KJV"] },
          { p: "Our mandate is the Great Commission: to make disciples, teach them the Word and send them out to serve." }
        ] },
      { slug: "giving", title: Q("Giving to Church", "ಚರ್ಚ್‌ಗೆ ಕಾಣಿಕೆ", "சபைக்குக் காணிக்கை", "സഭയ്ക്ക് കാഴ്ച"),
        blocks: [
          { quote: ["Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.", "2 Corinthians 9:7 · KJV"] },
          { p: QT("give.p") },
          { cta: [{ key: "give.ask", href: "#contact" }] }
        ] },
      { slug: "build-to-impact", title: Q("Build to Impact", "ಪ್ರಭಾವಕ್ಕಾಗಿ ನಿರ್ಮಾಣ", "தாக்கத்திற்காகக் கட்டுதல்", "സ്വാധീനത്തിനായി നിർമ്മിക്കുക"),
        blocks: [
          { p: "Build to Impact is about investing in lasting ministry: people, places and new churches that carry the gospel further." },
          { pending: "Details of our building and outreach projects will be shared here. To ask how you can take part, please contact the church office." },
          { cta: [{ key: "ask.contact", href: "#contact" }] }
        ] }
    ]
  },

  connect: {
    title: Q("Get involved", "ಭಾಗವಹಿಸಿ", "ஈடுபடுங்கள்", "പങ്കാളികളാകൂ"),
    intro: Q("Select an option below to get started.", "ಪ್ರಾರಂಭಿಸಲು ಕೆಳಗಿನ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ.", "தொடங்க கீழே ஒரு விருப்பத்தைத் தேர்ந்தெடுக்கவும்.", "ആരംഭിക്കാൻ താഴെയുള്ള ഒരു ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക."),
    items: [
      { slug: "get-connected", title: Q("Get Connected", "ಸಂಪರ್ಕ ಸಾಧಿಸಿ", "இணைந்திடுங்கள்", "ബന്ധപ്പെടൂ"),
        desc: Q("Say hello and find your next step.", "ನಮಸ್ಕಾರ ಹೇಳಿ, ನಿಮ್ಮ ಮುಂದಿನ ಹೆಜ್ಜೆ ಕಂಡುಕೊಳ್ಳಿ.", "வணக்கம் சொல்லி உங்கள் அடுத்த படியைக் கண்டறியுங்கள்.", "ഹലോ പറയൂ, അടുത്ത ചുവട് കണ്ടെത്തൂ."),
        blocks: [
          { p: "We are glad you are here. Whether you are new to Zion, new to Bengaluru or new to faith, here are some easy next steps." },
          { list: ["Join us for a Sunday service.", "Introduce yourself to someone after the service. We would love to meet you.", "Join Bible Study or Youth Prayer online.", "Connect with a Life Group or serve on a team."] },
          { cta: [{ label: Q("Sunday Services", "ಭಾನುವಾರದ ಸೇವೆಗಳು", "ஞாயிறு ஆராதனைகள்", "ഞായറാഴ്ച ആരാധനകൾ"), href: "#about/sunday-services" }, { label: Q("New here? Start here", "ಹೊಸಬರೇ? ಇಲ್ಲಿಂದ ಆರಂಭಿಸಿ", "புதியவரா? இங்கே தொடங்குங்கள்", "പുതിയവരാണോ? ഇവിടെ തുടങ്ങൂ"), href: "#visit", dark: true }] },
          { req: { kind: "contact", heading: "Get connected", messageLabel: "How can we help?" } }
        ] },
      { slug: "volunteer", title: Q("Volunteer", "ಸ್ವಯಂಸೇವಕರಾಗಿ", "தன்னார்வலர்", "സന്നദ്ധസേവകർ"),
        desc: Q("Use your gifts to serve others.", "ನಿಮ್ಮ ವರಗಳಿಂದ ಇತರರಿಗೆ ಸೇವೆ ಮಾಡಿ.", "உங்கள் வரங்களால் பிறருக்குச் சேவை செய்யுங்கள்.", "നിങ്ങളുടെ വരങ്ങൾ കൊണ്ട് മറ്റുള്ളവരെ സേവിക്കുക."),
        blocks: [
          { p: "Everyone has something to give. Tell us where you would like to serve and we will connect you with a ministry." },
          { h: "Ways to serve" },
          { list: ["Worship and music", "Sunday School and children", "Welcome and hospitality", "Prayer team", "Media and livestream", "Outreach with Andrews Ministry"] },
          { req: { kind: "volunteer", heading: "Volunteer with us", fields: [{ k: "area", l: "Where would you like to serve?", t: "select", options: ["Worship and music", "Sunday School and children", "Welcome and hospitality", "Prayer team", "Media and livestream", "Outreach with Andrews Ministry", "Not sure yet"] }], messageLabel: "Tell us a little about yourself" } }
        ] },
      { slug: "life-groups", title: Q("Life Groups", "ಜೀವನ ಗುಂಪುಗಳು", "வாழ்க்கை குழுக்கள்", "ലൈഫ് ഗ്രൂപ്പുകൾ"),
        desc: Q("Grow in small groups of faith and friendship.", "ನಂಬಿಕೆ ಮತ್ತು ಸ್ನೇಹದ ಸಣ್ಣ ಗುಂಪುಗಳಲ್ಲಿ ಬೆಳೆಯಿರಿ.", "விசுவாசமும் நட்பும் நிறைந்த சிறு குழுக்களில் வளருங்கள்.", "വിശ്വാസത്തിന്റെയും സൗഹൃദത്തിന്റെയും ചെറു ഗ്രൂപ്പുകളിൽ വളരുക."),
        blocks: [
          { p: "Life Groups are small groups that meet to pray, study the Bible and support one another through everyday life." },
          { h: "Andrews Ministry cell groups near you" }, { cells: true },
          { p: "To join or start a Life Group near you, send us a message and we will help you find the right fit." },
          { req: { kind: "life_group", heading: "Join a Life Group", fields: [{ k: "church", l: "Which church is closest to you?", t: "select", options: D.churchList.concat(["Not sure"]) }], messageLabel: "Anything we should know?" } }
        ] },
      { slug: "church-forms", title: Q("Church Forms", "ಚರ್ಚ್ ಫಾರ್ಮ್‌ಗಳು", "சபைப் படிவங்கள்", "സഭാ ഫോമുകൾ"),
        desc: Q("Request membership, baptism and other church forms.", "ಸದಸ್ಯತ್ವ, ಬ್ಯಾಪ್ಟಿಸಮ್ ಮತ್ತು ಇತರ ಚರ್ಚ್ ಫಾರ್ಮ್‌ಗಳನ್ನು ಕೇಳಿ.", "அங்கத்தினர் சேர்க்கை, ஞானஸ்நானம் போன்ற சபைப் படிவங்களைக் கேளுங்கள்.", "അംഗത്വം, സ്നാനം തുടങ്ങിയ സഭാ ഫോമുകൾ ആവശ്യപ്പെടുക."),
        blocks: [
          { p: "Need a form? Tell us which one and the church office will send it to you." },
          { req: { kind: "forms", heading: "Request a church form", fields: [{ k: "form", l: "Which form do you need?", t: "select", options: ["Membership form", "Baptism request", "Child dedication", "Marriage or wedding enquiry", "Update my contact details", "Other"] }], messageLabel: "Anything else we should know?" } }
        ] }
    ]
  },

  ministries: {
    title: QT("min.h2"),
    intro: QT("min.p"),
    mhero: true,
    items: [
      { slug: "ladies", tk: "min.ladies", blocks: [
          { hk: "m.about" }, { p: "Ladies Ministry is a place for the women of Zion to grow in faith, build friendships and support one another through every season of life." },
          { hk: "m.what" }, { list: ["Fellowship and encouragement among women", "Bible study and prayer together", "Support for women and families in need", "Opportunities to serve the church and community"] },
          { hk: "m.who" }, { p: "Women of all ages and backgrounds are welcome." },
          { hk: "m.when" }, { p: "Meeting times are shared with the church family. Message us to hear about the next gathering." }
        ] },
      { slug: "andrews", tk: "min.andrews", blocks: [
          { hk: "m.about" }, { p: "Andrews Ministry is Zion's own Gospel Mission Team. The team goes out to share the good news of Jesus Christ and to serve people where they are." },
          { hk: "m.what" }, { list: ["Gospel outreach and evangelism", "Prayer and care for the people the team meets", "Encouraging new believers", "Helping to plant and strengthen churches"] },
          { hk: "m.who" }, { p: "Anyone with a heart to share the gospel is welcome to join the team." },
          { hk: "m.when" }, { p: "Outreach is planned throughout the year. Our cell groups meet weekly in different parts of Bengaluru." },
          { h: "Cell group locations and leaders" }, { cells: true },
          { h: "Outreach and evangelism reports" }, { reports: true }
        ] },
      { slug: "prayer", tk: "min.prayer", blocks: [
          { hk: "m.about" }, { p: "Prayer Ministry stands in the gap for the church, our families and our city. Every request sent to our prayer team is read and prayed over." },
          { hk: "m.what" }, { list: ["Praying for requests from the church family and visitors", "Praying for services, leaders and mission work", "Praying with and for people in need"] },
          { hk: "m.who" }, { p: "Anyone who loves to pray." },
          { hk: "m.when" }, { p: "Pray with us online at Youth Prayer on Monday nights, or send a request at any time." },
          { cta: [{ label: Q("Send a prayer request", "ಪ್ರಾರ್ಥನಾ ವಿನಂತಿ ಕಳುಹಿಸಿ", "ஜெப வேண்டுதல் அனுப்புங்கள்", "പ്രാർത്ഥനാ അപേക്ഷ അയയ്ക്കുക"), href: "#pray/request" }] }
        ] },
      { slug: "youth", tk: "min.youth", blocks: [
          { hk: "m.about" }, { p: "Youth Ministry helps young people know Christ, grow in the Word and build friendships that last." },
          { hk: "m.what" }, { list: ["A weekly youth prayer meeting", "Teaching and discussion from Scripture", "Encouragement for school, college and work life"] },
          { hk: "m.who" }, { p: "Teenagers and young adults." },
          { hk: "m.when" }, { gather: "yp" }
        ] },
      { slug: "sunday", tk: "min.sunday", blocks: [
          { hk: "m.about" }, { p: "Sunday School teaches children the Bible in a way they can understand, so they grow up knowing and loving Jesus." },
          { hk: "m.what" }, { list: ["Bible stories and memory verses", "Songs and activities for different ages", "A safe, caring place for every child"] },
          { hk: "m.who" }, { p: "Children of church families and visitors alike." },
          { hk: "m.when" }, { p: "Children are part of every Sunday service. Message us for class times at your nearest church." }
        ] },
      { slug: "churches", tk: "min.churches", blocks: [
          { hk: "m.about" }, { p: "Zion is a family of churches across Bengaluru. Together we worship, share resources and plant new congregations." },
          { hk: "m.what" }, { list: ["Gathering for worship in different languages", "Supporting new and growing congregations", "Helping people find the church closest to them"] },
          { hk: "m.who" }, { p: "Anyone looking for a church home in Bengaluru." },
          { hk: "m.when" }, { services: true }, { locations: true }
        ] },
      { slug: "bible", tk: "min.bible", blocks: [
          { hk: "m.about" }, { p: "Bible Study is a time to open Scripture together, ask questions and apply God's Word to daily life." },
          { hk: "m.what" }, { list: ["Study a passage together", "Time for questions and discussion", "Prayer for one another"] },
          { hk: "m.who" }, { p: "Everyone, from new believers to long-time Christians." },
          { hk: "m.when" }, { gather: "bs" }
        ] }
    ]
  },

  gatherings: {
    title: Q("Gatherings", "ಕೂಟಗಳು", "கூடுகைகள்", "കൂടിവരവുകൾ"),
    intro: Q("Join us online through the week.", "ವಾರವಿಡೀ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ.", "வாரம் முழுவதும் ஆன்லைனில் எங்களுடன் இணையுங்கள்.", "ആഴ്ചയിലുടനീളം ഓൺലൈനായി ഞങ്ങളോടൊപ്പം ചേരുക."),
    items: [
      { slug: "online-worship", title: Q("Online Worship", "ಆನ್‌ಲೈನ್ ಆರಾಧನೆ", "ஆன்லைன் ஆராதனை", "ഓൺലൈൻ ആരാധന"),
        desc: Q("Worship with us live on YouTube.", "YouTube ನಲ್ಲಿ ನೇರವಾಗಿ ನಮ್ಮೊಂದಿಗೆ ಆರಾಧಿಸಿ.", "YouTube-ல் நேரலையில் எங்களுடன் ஆராதியுங்கள்.", "YouTube-ൽ തത്സമയം ഞങ്ങളോടൊപ്പം ആരാധിക്കുക."),
        blocks: [
          { p: "Can't make it in person? Worship with us online. Our services and messages are streamed on the Zion Miracle Harvest Church YouTube channel." },
          { player: true },
          { hk: "g.service" },
          { services: true },
          { cta: [{ key: "to.yt", href: "https://www.youtube.com/@ZionChurchBanglore1999" }] }
        ] },
      { slug: "youth-prayer", title: Q("Youth Prayer", "ಯುವಜನ ಪ್ರಾರ್ಥನೆ", "இளைஞர் ஜெபம்", "യുവജന പ്രാർത്ഥന"),
        desc: Q("Pray together every Monday night.", "ಪ್ರತಿ ಸೋಮವಾರ ರಾತ್ರಿ ಒಟ್ಟಾಗಿ ಪ್ರಾರ್ಥಿಸಿ.", "ஒவ்வொரு திங்கள் இரவும் ஒன்றாக ஜெபியுங்கள்.", "എല്ലാ തിങ്കളാഴ്ച രാത്രിയും ഒരുമിച്ച് പ്രാർത്ഥിക്കാം."),
        blocks: [
          { p: "Young people gather online every Monday night to pray, seek God through His Word and encourage one another to live out their faith." },
          { gather: "yp" },
          { cta: [{ label: Q("Youth Ministry", "ಯುವಜನ ಸೇವೆ", "இளைஞர் ஊழியம்", "യുവജന ശുശ്രൂഷ"), href: "#ministries/youth", dark: true }] }
        ] },
      { slug: "bible-study", title: Q("Bible Study", "ಬೈಬಲ್ ಅಧ್ಯಯನ", "வேதாகமப் படிப்பு", "ബൈബിൾ പഠനം"),
        desc: Q("Study Scripture together every Wednesday night.", "ಪ್ರತಿ ಬುಧವಾರ ರಾತ್ರಿ ಒಟ್ಟಾಗಿ ವೇದವಾಕ್ಯ ಅಧ್ಯಯನ.", "ஒவ்வொரு புதன் இரவும் ஒன்றாக வேதம் படியுங்கள்.", "എല്ലാ ബുധനാഴ്ച രാത്രിയും ഒരുമിച്ച് തിരുവെഴുത്ത് പഠിക്കാം."),
        blocks: [
          { p: "Open Scripture with us every Wednesday night. Everyone is welcome, from new believers to long-time Christians." },
          { gather: "bs" },
          { cta: [{ label: Q("Bible Study ministry", "ಬೈಬಲ್ ಅಧ್ಯಯನ ಸೇವೆ", "வேதாகமப் படிப்பு ஊழியம்", "ബൈബിൾ പഠന ശുശ്രൂഷ"), href: "#ministries/bible", dark: true }] }
        ] }
    ]
  }
};

/* ---------- New Here (visitors and outreach) ---------- */
const FAITH_VERSES = {
  love: ["For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.", "John 3:16"],
  sin: ["For all have sinned, and come short of the glory of God;", "Romans 3:23"],
  cost: ["For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.", "Romans 6:23"],
  cross: ["But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.", "Romans 5:8"],
  receive: ["That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.", "Romans 10:9"],
  door: ["Behold, I stand at the door, and knock: if any man hear my voice, and open the door, I will come in to him, and will sup with him, and he with me.", "Revelation 3:20"]
};
CONTENT.visit = {
  title: "New here?",
  intro: "Everything you need before your first visit, and ways to take your next step in faith.",
  items: [
    { slug: "plan-visit", title: "Plan your visit", desc: "Service times, places and how to find us.", blocks: [
      { p: "Come a few minutes early, sit anywhere, and someone will welcome you. Children and youth are part of every service. There is no cost, and you do not need to register." },
      { hk: "times.h3" }, { services: true }, { hk: "contact.locations" }, { locations: true },
      { cta: [{ label: "Tell us you're coming", href: "#visit/first-time" }, { label: "Request a church visit", href: "#visit/request-visit", dark: true }] }
    ] },
    { slug: "first-time", title: "First-time visitor", desc: "Let us know you visited so we can welcome you.", blocks: [
      { p: "We would love to say hello. Share a few details and a member of our team will reach out. It only takes a minute." },
      { visitor: true }
    ] },
    { slug: "what-to-expect", title: "What to expect", desc: "A simple guide to a Sunday service.", blocks: [
      { p: "Our services are warm, simple and centred on Jesus. Here is what a typical service includes:" },
      { steps: [["Welcome", "Someone will greet you at the door. Feel free to sit wherever you are comfortable."], ["Worship", "We sing together and give thanks to God."], ["The Word", "A message from the Bible, so you can understand it and apply it to everyday life."], ["Prayer", "Time to pray for one another and for our city. You can ask for prayer at any time."], ["Fellowship", "Stay a little after the service and meet the church family."]] },
      { p: "Services are held in English, Malayalam, Kannada and Tamil, so you can worship in the language that feels like home. Come as you are." },
      { cta: [{ label: "See service times", href: "#visit/plan-visit" }] }
    ] },
    { slug: "meet-pastor", title: "Meet the pastor", desc: "A word from our pastor.", blocks: [{ pastor: true }, { cta: [{ label: "Talk to a pastor", href: "#pray/pastor" }] }] },
    { slug: "request-visit", title: "Request a church visit", desc: "Ask a church leader to visit you at home.", blocks: [
      { p: "Would you like someone from the church to visit you, pray with you or bring encouragement? Tell us when and where." },
      { req: { kind: "church_visit", heading: "Request a visit", fields: [{ k: "address", l: "Your area or address", t: "text", req: 1 }, { k: "when", l: "Best time", t: "select", options: ["Weekday morning", "Weekday evening", "Weekend", "Any time"] }], messageLabel: "Anything we should know?" } }
    ] },
    { slug: "gospel", title: "The gospel", desc: "The good news of Jesus Christ in five steps.", blocks: [
      { p: "The gospel means \"good news.\" Here it is, in five simple steps from the Bible." },
      { verses: ["love", "sin", "cost", "cross", "receive"] },
      { cta: [{ label: "How to become a Christian", href: "#visit/become-christian" }] }
    ] },
    { slug: "become-christian", title: "How to become a Christian", desc: "Take the step of faith today.", blocks: [
      { p: "Becoming a Christian is not about being good enough. It is a personal decision to trust Jesus Christ as your Saviour and Lord." },
      { steps: [["Admit", "Recognise that you have sinned and need God's forgiveness."], ["Believe", "Believe that Jesus died for your sins and rose again."], ["Confess", "Tell God you are sorry and turn from your sin."], ["Receive", "Invite Jesus to be Lord of your life."]] },
      { verses: ["door"] },
      { h: "A prayer you can pray" },
      { quote: ["Lord Jesus, I thank You that You love me. I confess that I have sinned. I believe You died for me and rose again. I turn from my sin and receive You as my Saviour and Lord. Thank You for forgiving me and making me Your child. Amen.", "A simple prayer of faith"] },
      { p: "If you prayed this prayer, we would love to celebrate with you and help you take your next steps." },
      { req: { kind: "new_believer", heading: "I prayed this prayer", submit: "Tell us", fields: [{ k: "decision", l: "Where are you in your journey?", t: "select", options: ["I just prayed this prayer", "I have questions about faith", "I want to recommit my life to Jesus"] }], messageLabel: "Anything you would like us to know?", success: "Welcome to the family of God! A member of our team will contact you to encourage you." } }
    ] },
    { slug: "baptism", title: "Baptism enquiry", desc: "Ask about being baptised.", blocks: [
      { p: "Baptism is a public declaration of your faith in Jesus Christ. If you have decided to follow Him, we would be glad to talk with you about baptism." },
      { req: { kind: "baptism", heading: "Baptism enquiry", fields: [{ k: "faith", l: "Have you received Jesus as your Lord and Saviour?", t: "select", options: ["Yes", "I am not sure yet"] }], messageLabel: "Tell us a little about yourself" } }
    ] },
    { slug: "membership-enquiry", title: "Membership enquiry", desc: "Ask about becoming a member.", blocks: [
      { p: "Membership is a way of saying, \"This is my church family.\" Read what it involves, then send us your enquiry." },
      { cta: [{ label: "About membership", href: "#about/membership", kind: "soft" }, { label: "Statement of Faith", href: "#about/statement-of-faith", kind: "soft" }] },
      { req: { kind: "membership", heading: "Membership enquiry", fields: [{ k: "church", l: "Which church do you attend?", t: "select", options: D.churchList.concat(["I am new"]) }], messageLabel: "Anything you would like to ask?" } }
    ] },
    { slug: "outreach", title: "Community outreach", desc: "How we serve our neighbours.", blocks: [
      { p: "Zion exists to love our neighbours and share the good news. Through Andrews Ministry, our Gospel Mission Team, we visit families, pray with people and share the gospel across Bengaluru." },
      { h: "Recent outreach" }, { reports: true },
      { h: "Join an outreach" }, { cta: [{ label: "Andrews Ministry", href: "#ministries/andrews" }, { label: "Volunteer", href: "#connect/volunteer", dark: true }] }
    ] },
    { slug: "transformed-lives", title: "Transformed lives", desc: "Stories of what God has done.", blocks: [
      { p: "God is still changing lives. Read how He is working in our church family." },
      { testimonies: true },
      { cta: [{ label: "Share your testimony", href: "#pray/testimonies" }] }
    ] },
    { slug: "faq", title: "Frequently asked questions", desc: "Quick answers for visitors.", blocks: [{ faq: true }] }
  ]
};

const HUB = {
  about: [
    { title: "Our story", page: "about", slugs: ["pastor", "church-testimony", "vision", "mission", "zion-today"] },
    { title: "Faith and leadership", page: "about", slugs: ["statement-of-faith", "team", "governance", "accountability"] },
    { title: "Church life", page: "about", slugs: ["membership", "sunday-services", "community", "discipleship", "evangelism", "mandate", "giving", "build-to-impact"] }
  ],
  visit: [
    { title: "Plan your visit", page: "visit", slugs: ["plan-visit", "first-time", "what-to-expect", "meet-pastor", "request-visit"] },
    { title: "Know Jesus", page: "visit", slugs: ["gospel", "become-christian", "baptism", "membership-enquiry"] },
    { title: "Our community", page: "visit", slugs: ["outreach", "transformed-lives", "faq"] }
  ],
  ministries: [
    { title: "Ministries", page: "ministries", slugs: ["ladies", "andrews", "prayer", "youth", "sunday", "churches", "bible"] },
    { title: "Weekly gatherings", page: "gatherings", slugs: ["online-worship", "youth-prayer", "bible-study"] },
    { title: "Get involved", page: "connect", slugs: ["get-connected", "volunteer", "life-groups", "church-forms"] }
  ]
};
const hubItem = (page, slug) => CONTENT[page].items.find((i) => i.slug === slug);

/* Extra interface strings for the new menu */
Object.assign(I18N.T, {
  "nav.visit": ["New Here", "ಹೊಸಬರಿಗೆ", "புதியவர்களுக்கு", "പുതിയവർക്ക്"],
  "nav.watch": ["Watch", "ವೀಕ್ಷಿಸಿ", "பாருங்கள்", "കാണുക"],
  "nav.portal": ["Member Portal", "ಸದಸ್ಯರ ಪೋರ್ಟಲ್", "அங்கத்தினர் தளம்", "അംഗ പോർട്ടൽ"],
  "nav.login": ["Log in", "ಲಾಗಿನ್", "உள்நுழை", "ലോഗിൻ"],
  "nav.logout": ["Log out", "ಲಾಗ್ ಔಟ್", "வெளியேறு", "ലോഗ് ഔട്ട്"]
});
