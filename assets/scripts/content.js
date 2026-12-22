/* Zion Miracle Harvest Church | ZIGO Ministries — page content.
   Loaded after i18n.js. Three things live here:
   1. Extra interface translations (merged into I18N.T).
   2. PROFILE: details only the church can supply (pastor, team, church story).
      While a field is empty the page shows a friendly "coming soon" note.
   3. CONTENT: the About, Connect, Ministries and Gatherings pages.
   Titles and short descriptions are translated into Kannada and Hindi.
   Longer body text is English for now and automatically falls back to English.
   Pages marked DRAFT are general wording written for the church to review. */


/* ---------- 1. Extra interface strings: [English, Kannada, Hindi] ---------- */
Object.assign(I18N.T, {
  "online": ["Online", "ಆನ್‌ಲೈನ್", "ऑनलाइन"],
  "nav.gatherings": ["Gatherings", "ಕೂಟಗಳು", "सभाएँ"],
  "nav.connect": ["Connect", "ಸೇರಿಕೊಳ್ಳಿ", "जुड़ें"],

  "welcome.tag": ["Welcome", "ಸ್ವಾಗತ", "स्वागत है"],
  "welcome.h1": ["Welcome to<br><em>Zion Miracle Harvest Church</em>", "ಸ್ವಾಗತ<br><em>Zion Miracle Harvest Church</em>", "आपका स्वागत है<br><em>Zion Miracle Harvest Church</em>"],
  "welcome.p": ["We are a family of believers in Bengaluru, part of ZIGO Ministries. We gather to worship, study God's Word, pray for one another and take the good news to others. Wherever you are in your faith journey, there is a place for you here.", "ನಾವು ಬೆಂಗಳೂರಿನಲ್ಲಿರುವ ವಿಶ್ವಾಸಿಗಳ ಕುಟುಂಬ, ZIGO Ministries ನ ಭಾಗ. ಆರಾಧಿಸಲು, ದೇವರ ವಾಕ್ಯ ಅಧ್ಯಯನ ಮಾಡಲು, ಒಬ್ಬರಿಗಾಗಿ ಒಬ್ಬರು ಪ್ರಾರ್ಥಿಸಲು ಮತ್ತು ಸುವಾರ್ತೆಯನ್ನು ಇತರರಿಗೆ ತಲುಪಿಸಲು ನಾವು ಸೇರುತ್ತೇವೆ. ನಿಮ್ಮ ನಂಬಿಕೆಯ ಪ್ರಯಾಣದಲ್ಲಿ ನೀವು ಎಲ್ಲಿದ್ದರೂ, ಇಲ್ಲಿ ನಿಮಗಾಗಿ ಒಂದು ಸ್ಥಳವಿದೆ.", "हम बेंगलुरु में ZIGO Ministries के विश्वासियों का परिवार हैं। हम आराधना, परमेश्वर के वचन का अध्ययन, एक दूसरे के लिए प्रार्थना और सुसमाचार बाँटने के लिए एकत्र होते हैं। आपका स्वागत है।"],
  "welcome.times": ["Service timings", "ಸೇವಾ ಸಮಯ", "आराधना का समय"],
  "welcome.more": ["More details", "ಹೆಚ್ಚಿನ ವಿವರಗಳು", "अधिक जानकारी"],

  "ticker.label": ["COMING UP", "ಮುಂಬರುವ", "आगामी"],
  "ticker.aria": ["Upcoming events", "ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು", "आगामी कार्यक्रम"],

  "watch.h2": ["Watch our service live.", "ನಮ್ಮ ಸೇವೆಯನ್ನು ನೇರವಾಗಿ ವೀಕ್ಷಿಸಿ.", "हमारी आराधना का सीधा प्रसारण देखें।"],
  "watch.p": ["Join our livestream on YouTube from anywhere. Press play to watch right here, or open YouTube for the full experience.", "ನೀವು ಎಲ್ಲಿದ್ದರೂ YouTube ನಲ್ಲಿ ನಮ್ಮ ನೇರಪ್ರಸಾರದಲ್ಲಿ ಸೇರಿ. ಇಲ್ಲಿಯೇ ವೀಕ್ಷಿಸಲು ಪ್ಲೇ ಒತ್ತಿ, ಅಥವಾ ಪೂರ್ಣ ಅನುಭವಕ್ಕಾಗಿ YouTube ತೆರೆಯಿರಿ.", "कहीं से भी YouTube पर हमारे प्रसारण में जुड़ें।"],
  "watch.play": ["Play video", "ವೀಡಿಯೋ ಪ್ಲೇ ಮಾಡಿ", "वीडियो चलाएँ"],

  "tb.h2": ["Stories of what God is doing.", "ದೇವರು ಮಾಡುತ್ತಿರುವ ಕಾರ್ಯಗಳ ಕಥೆಗಳು.", "परमेश्वर के कार्यों की कहानियाँ।"],
  "tb.empty": ["Has God done something in your life? Share it with us. Your story can encourage someone else.", "ನಿಮ್ಮ ಜೀವನದಲ್ಲಿ ದೇವರು ಏನಾದರೂ ಮಾಡಿದ್ದಾರೆಯೇ? ನಮ್ಮೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ. ನಿಮ್ಮ ಕಥೆ ಇನ್ನೊಬ್ಬರನ್ನು ಪ್ರೋತ್ಸಾಹಿಸಬಹುದು.", "परमेश्वर ने आपके जीवन में क्या किया है? अपनी गवाही साझा करें।"],
  "tb.all": ["Read all testimonies", "ಎಲ್ಲಾ ಸಾಕ್ಷಿಗಳನ್ನು ಓದಿ", "सभी गवाहियाँ पढ़ें"],
  "tb.prev": ["Previous testimony", "ಹಿಂದಿನ ಸಾಕ್ಷಿ", "पिछली गवाही"],
  "tb.next": ["Next testimony", "ಮುಂದಿನ ಸಾಕ್ಷಿ", "अगली गवाही"],

  "pager.prev": ["Previous", "ಹಿಂದಿನದು", "पिछला"],
  "pager.next": ["Next", "ಮುಂದಿನದು", "अगला"],
  "m.about": ["About this ministry", "ಈ ಸೇವೆಯ ಬಗ್ಗೆ", "इस सेवकाई के बारे में"],
  "m.what": ["What we do", "ನಾವು ಮಾಡುವುದು", "हम क्या करते हैं"],
  "m.who": ["Who it is for", "ಯಾರಿಗಾಗಿ", "किसके लिए है"],
  "m.when": ["When and where", "ಯಾವಾಗ ಮತ್ತು ಎಲ್ಲಿ", "कब और कहाँ"],
  "m.involved": ["Get involved", "ಭಾಗವಹಿಸಿ", "भाग लें"],
  "m.ask": ["Ask about this ministry on WhatsApp", "WhatsApp ನಲ್ಲಿ ಈ ಸೇವೆಯ ಬಗ್ಗೆ ಕೇಳಿ", "WhatsApp पर इस सेवकाई के बारे में पूछें"],
  "g.join": ["Join online", "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸೇರಿ", "ऑनलाइन जुड़ें"],
  "g.link": ["Ask for the join link", "ಸೇರುವ ಲಿಂಕ್ ಕೇಳಿ", "जुड़ने का लिंक माँगें"],
  "g.service": ["Service times", "ಸೇವಾ ಸಮಯ", "आराधना का समय"],
  "form.phone": ["Phone (optional)", "ಫೋನ್ (ಐಚ್ಛಿಕ)", "फोन (वैकल्पिक)"],
  "form.msg": ["How can we help?", "ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?", "हम कैसे मदद कर सकते हैं?"],
  "form.consent": ["I agree that the church team may contact me about this.", "ಈ ಬಗ್ಗೆ ಚರ್ಚ್ ತಂಡ ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು ಎಂದು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.", "मैं सहमत हूँ कि कलीसिया की टीम इस विषय में मुझसे संपर्क कर सकती है।"],
  "pending.default": ["This page is being prepared and will be updated soon. If you have any questions, please contact us.", "ಈ ಪುಟವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ, ಶೀಘ್ರದಲ್ಲೇ ನವೀಕರಿಸಲಾಗುವುದು. ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ ದಯವಿಟ್ಟು ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.", "यह पृष्ठ तैयार किया जा रहा है। प्रश्नों के लिए संपर्क करें।"],
  "ask.contact": ["Contact us", "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ", "संपर्क करें"],
  "zt.svc": ["Services each week", "ವಾರದ ಸೇವೆಗಳು", "हर सप्ताह की सभाएँ"],
  "zt.lang": ["Service languages", "ಸೇವಾ ಭಾಷೆಗಳು", "आराधना की भाषाएँ"],
  "zt.onl": ["Online gatherings", "ಆನ್‌ಲೈನ್ ಕೂಟಗಳು", "ऑनलाइन सभाएँ"],
  "to.yt": ["Open our YouTube channel", "ನಮ್ಮ YouTube ಚಾನೆಲ್ ತೆರೆಯಿರಿ", "हमारा YouTube चैनल खोलें"]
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
    title: Q("About Zion", "Zion ಬಗ್ಗೆ"),
    intro: Q("Who we are, what we believe and how we serve.", "ನಾವು ಯಾರು, ನಾವು ಏನು ನಂಬುತ್ತೇವೆ ಮತ್ತು ಹೇಗೆ ಸೇವೆ ಮಾಡುತ್ತೇವೆ."),
    items: [
      { slug: "pastor", title: Q("Pastor's Page", "ಪಾಸ್ಟರ್ ಪುಟ"),
        blocks: [{ pastor: true }, { cta: [{ label: "Talk to a pastor", href: "#pray/pastor" }] }] },
      { slug: "church-testimony", title: Q("Church Testimony", "ಚರ್ಚ್ ಸಾಕ್ಷಿ"),
        blocks: [{ story: true }, { cta: [{ key: "tb.all", href: "#testimonies" }] }] },
      { slug: "vision", title: Q("Vision", "ದರ್ಶನ"),
        blocks: [
          { p: QT("about.vision.p") },
          { h: QT("about.values") },
          { p: QT("about.values.p") }
        ] },
      { slug: "mission", title: Q("Mission", "ಧ್ಯೇಯ"),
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
      { slug: "statement-of-faith", title: Q("Statement of Faith", "ನಂಬಿಕೆಯ ಹೇಳಿಕೆ"),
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
      { slug: "zion-today", title: Q("Zion Today", "ಇಂದಿನ Zion"),
        blocks: [
          { p: "Zion Miracle Harvest Church is a growing family of churches across Bengaluru, part of ZIGO Ministries. Here is a snapshot of church life today." },
          { zion: true },
          { hk: "contact.locations" },
          { locations: true },
          { cta: [{ key: "to.yt", href: "https://www.youtube.com/@ZionChurchBanglore1999" }] }
        ] },
      { slug: "team", title: Q("Our Team", "ನಮ್ಮ ತಂಡ"),
        blocks: [{ team: true }] },
      { slug: "governance", title: Q("Governance", "ಆಡಳಿತ"),
        blocks: [{ pending: "Information about how Zion is led and governed will be shared here. If you have a question about church leadership, please contact the church office." }] },
      /* DRAFT: values-based wording for the church to review. */
      { slug: "accountability", title: Q("Accountability", "ಹೊಣೆಗಾರಿಕೆ"),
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
      { slug: "membership", title: Q("Membership", "ಸದಸ್ಯತ್ವ"),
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
            { label: Q("Statement of Faith", "ನಂಬಿಕೆಯ ಹೇಳಿಕೆ"), href: "#about/statement-of-faith", dark: true }
          ] }
        ] },
      { slug: "sunday-services", title: Q("Sunday Services", "ಭಾನುವಾರದ ಸೇವೆಗಳು"),
        blocks: [
          { p: "Come a few minutes early, sit anywhere, and someone will welcome you. Children and youth are part of every service." },
          { hk: "times.h3" },
          { services: true },
          { cta: [{ key: "visit.find", href: "#contact" }] }
        ] },
      { slug: "community", title: Q("Community", "ಸಮುದಾಯ"),
        blocks: [
          { p: "Faith is lived out in friendship. At Zion you can find a place to belong through small groups, ministries and prayer." },
          { cta: [
            { label: Q("Andrews Ministry","ಆಂಡ್ರ್ಯೂಸ್ ಸೇವೆ","एंड्रयूज सेवकाई"), href: "#ministries/andrews" },
            { key: "nav.ministries", href: "#ministries", dark: true },
            { key: "nav.prayer", href: "#pray", dark: true }
          ] }
        ] },
      { slug: "discipleship", title: Q("Discipleship", "ಶಿಷ್ಯತ್ವ"),
        blocks: [
          { p: "Discipleship means following Jesus together and growing to be more like Him. We grow through the Word, prayer and serving." },
          { list: [
            "Bible Study every Wednesday night, online.",
            "Youth Prayer every Monday night, online.",
            "Sunday School for children.",
            "Fellowship for friendship and encouragement."
          ] },
          { cta: [
            { label: Q("Bible Study", "ಬೈಬಲ್ ಅಧ್ಯಯನ"), href: "#gatherings/bible-study" },
            { label: Q("Sunday School", "ಭಾನುವಾರ ಶಾಲೆ"), href: "#ministries/sunday", dark: true }
          ] }
        ] },
      { slug: "evangelism", title: Q("Evangelism", "ಸುವಾರ್ತಾ ಪ್ರಚಾರ"),
        blocks: [
          { quote: ["Go ye into all the world, and preach the gospel to every creature.", "Mark 16:15 · KJV"] },
          { p: "We share the good news of Jesus Christ through our own Gospel Mission Team, Andrews Ministry, and by planting new churches." },
          { cta: [{ label: Q("Andrews Ministry", "Andrews Ministry"), href: "#ministries/andrews" }] }
        ] },
      { slug: "giving", title: Q("Giving to Church", "ಚರ್ಚ್‌ಗೆ ಕಾಣಿಕೆ"),
        blocks: [
          { quote: ["Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.", "2 Corinthians 9:7 · KJV"] },
          { p: QT("giving.off") }, { p: QT("give.p") },
          { cta: [{ key: "give.ask", href: "#contact" }] }
        ] },
      { slug: "build-to-impact", title: Q("Build to Impact", "ಪ್ರಭಾವಕ್ಕಾಗಿ ನಿರ್ಮಾಣ"),
        blocks: [
          { p: "Build to Impact is about investing in lasting ministry: people, places and new churches that carry the gospel further." },
          { pending: "Details of our building and outreach projects will be shared here. To ask how you can take part, please contact the church office." },
          { cta: [{ key: "ask.contact", href: "#contact" }] }
        ] }
    ]
  },

  connect: {
    title: Q("Get involved", "ಭಾಗವಹಿಸಿ"),
    intro: Q("Select an option below to get started.", "ಪ್ರಾರಂಭಿಸಲು ಕೆಳಗಿನ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ."),
    items: [
      { slug: "get-connected", title: Q("Get Connected", "ಸಂಪರ್ಕ ಸಾಧಿಸಿ"),
        desc: Q("Say hello and find your next step.", "ನಮಸ್ಕಾರ ಹೇಳಿ, ನಿಮ್ಮ ಮುಂದಿನ ಹೆಜ್ಜೆ ಕಂಡುಕೊಳ್ಳಿ."),
        blocks: [
          { p: "We are glad you are here. Whether you are new to Zion, new to Bengaluru or new to faith, here are some easy next steps." },
          { list: ["Join us for a Sunday service.", "Introduce yourself to someone after the service. We would love to meet you.", "Join Bible Study or Youth Prayer online.", "Connect with a Life Group or serve on a team."] },
          { cta: [{ label: Q("Sunday Services", "ಭಾನುವಾರದ ಸೇವೆಗಳು"), href: "#about/sunday-services" }] },
          { req: { kind: "contact", heading: "Get connected", messageLabel: "How can we help?" } }
        ] },
      { slug: "volunteer", title: Q("Volunteer", "ಸ್ವಯಂಸೇವಕರಾಗಿ"),
        desc: Q("Use your gifts to serve others.", "ನಿಮ್ಮ ವರಗಳಿಂದ ಇತರರಿಗೆ ಸೇವೆ ಮಾಡಿ."),
        blocks: [
          { p: "Everyone has something to give. Tell us where you would like to serve and we will connect you with a ministry." },
          { h: "Ways to serve" },
          { list: ["Worship and music", "Sunday School and children", "Welcome and hospitality", "Prayer team", "Media and livestream", "Outreach with Andrews Ministry"] },
          { req: { kind: "volunteer", heading: "Volunteer with us", fields: [{ k: "area", l: "Where would you like to serve?", t: "select", options: ["Worship and music", "Sunday School and children", "Welcome and hospitality", "Prayer team", "Media and livestream", "Outreach with Andrews Ministry", "Not sure yet"] }], messageLabel: "Tell us a little about yourself" } }
        ] },
      { slug: "life-groups", title: Q("Life Groups", "ಜೀವನ ಗುಂಪುಗಳು"),
        desc: Q("Grow in small groups of faith and friendship.", "ನಂಬಿಕೆ ಮತ್ತು ಸ್ನೇಹದ ಸಣ್ಣ ಗುಂಪುಗಳಲ್ಲಿ ಬೆಳೆಯಿರಿ."),
        blocks: [
          { p: "Life Groups are small groups that meet to pray, study the Bible and support one another through everyday life." },
          { h: "Andrews Ministry cell groups near you" }, { cells: true },
          { p: "To join or start a Life Group near you, send us a message and we will help you find the right fit." },
          { req: { kind: "life_group", heading: "Join a Life Group", fields: [{ k: "church", l: "Which church is closest to you?", t: "select", options: D.churchList.concat(["Not sure"]) }], messageLabel: "Anything we should know?" } }
        ] },
      { slug: "church-forms", title: Q("Church Forms", "ಚರ್ಚ್ ಫಾರ್ಮ್‌ಗಳು"),
        desc: Q("Request membership, baptism and other church forms.", "ಸದಸ್ಯತ್ವ, ಬ್ಯಾಪ್ಟಿಸಮ್ ಮತ್ತು ಇತರ ಚರ್ಚ್ ಫಾರ್ಮ್‌ಗಳನ್ನು ಕೇಳಿ."),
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
          { hk: "m.when" }, { p: "Outreach is planned throughout the year." },
          { h: "Outreach and evangelism reports" }, { reports: true }
        ] },
      { slug: "prayer", tk: "min.prayer", blocks: [
          { hk: "m.about" }, { p: "Prayer Ministry stands in the gap for the church, our families and our city. Every request sent to our prayer team is read and prayed over." },
          { hk: "m.what" }, { list: ["Praying for requests from the church family and visitors", "Praying for services, leaders and mission work", "Praying with and for people in need"] },
          { hk: "m.who" }, { p: "Anyone who loves to pray." },
          { hk: "m.when" }, { p: "Pray with us online at Youth Prayer on Monday nights, or send a request at any time." },
          { cta: [{ label: Q("Send a prayer request", "ಪ್ರಾರ್ಥನಾ ವಿನಂತಿ ಕಳುಹಿಸಿ"), href: "#pray/request" }] }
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
    title: Q("Gatherings", "ಕೂಟಗಳು"),
    intro: Q("Join us online through the week.", "ವಾರವಿಡೀ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ."),
    items: [
      { slug: "online-worship", title: Q("Online Worship", "ಆನ್‌ಲೈನ್ ಆರಾಧನೆ"),
        desc: Q("Worship with us live on YouTube.", "YouTube ನಲ್ಲಿ ನೇರವಾಗಿ ನಮ್ಮೊಂದಿಗೆ ಆರಾಧಿಸಿ."),
        blocks: [
          { p: "Can't make it in person? Worship with us online. Our services and messages are streamed on the Zion Miracle Harvest Church YouTube channel." },
          { player: true },
          { hk: "g.service" },
          { services: true },
          { cta: [{ key: "to.yt", href: "https://www.youtube.com/@ZionChurchBanglore1999" }] }
        ] },
      { slug: "youth-prayer", title: Q("Youth Prayer", "ಯುವಜನ ಪ್ರಾರ್ಥನೆ"),
        desc: Q("Pray together every Monday night.", "ಪ್ರತಿ ಸೋಮವಾರ ರಾತ್ರಿ ಒಟ್ಟಾಗಿ ಪ್ರಾರ್ಥಿಸಿ."),
        blocks: [
          { p: "Young people gather online every Monday night to pray, seek God through His Word and encourage one another to live out their faith." },
          { gather: "yp" },
          { cta: [{ label: Q("Youth Ministry", "ಯುವಜನ ಸೇವೆ"), href: "#ministries/youth", dark: true }] }
        ] },
      { slug: "bible-study", title: Q("Bible Study", "ಬೈಬಲ್ ಅಧ್ಯಯನ"),
        desc: Q("Study Scripture together every Wednesday night.", "ಪ್ರತಿ ಬುಧವಾರ ರಾತ್ರಿ ಒಟ್ಟಾಗಿ ವೇದವಾಕ್ಯ ಅಧ್ಯಯನ."),
        blocks: [
          { p: "Open Scripture with us every Wednesday night. Everyone is welcome, from new believers to long-time Christians." },
          { gather: "bs" },
          { cta: [{ label: Q("Bible Study ministry", "ಬೈಬಲ್ ಅಧ್ಯಯನ ಸೇವೆ"), href: "#ministries/bible", dark: true }] }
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
    { slug: "plan-visit", title: "Plan your visit", desc: "Visiting for the first time? We would love to welcome you.", blocks: [
      { p: "Come a few minutes early, sit anywhere, and someone will welcome you. Children and youth are part of every service. There is no cost, and you do not need to register." },
      { cta: [{ label:"Service Times",href:"#gatherings" },{label:"Church locations",href:"#contact/locations"},{ label:"Request a church visit",href:"#visit/request-visit",dark:true }] },
      { visitor:true }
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
    { title: "Faith and leadership", page: "about", slugs: ["statement-of-faith", "team", "accountability"] },
    { title: "Church life", page: "about", slugs: ["membership", "sunday-services", "community", "discipleship", "evangelism", "giving"] }
  ],
  visit: [
    { title: "Plan your visit", page: "visit", slugs: ["plan-visit", "what-to-expect", "request-visit"] },
    { title: "Know Jesus", page: "visit", slugs: ["gospel", "become-christian", "baptism"] },
    { title: "Our community", page: "visit", slugs: ["outreach", "transformed-lives", "faq"] },
    { title: "Meet the pastor", page: "about", slugs: ["pastor"] }
  ],
  ministries: [
    { title: "Ministries", page: "ministries", slugs: ["ladies", "andrews", "prayer", "youth", "sunday", "churches", "bible"] },
    { title: "Get involved", page: "connect", slugs: ["volunteer"] }
  ]
};
const hubItem = (page, slug) => CONTENT[page].items.find((i) => i.slug === slug);

/* Extra interface strings for the new menu */
Object.assign(I18N.T, {
  "nav.visit": ["New Here", "ಹೊಸಬರಿಗೆ", "नए आगंतुक"],
  "nav.watch": ["Watch", "ವೀಕ್ಷಿಸಿ", "देखें"],
  "nav.portal": ["Member Portal", "ಸದಸ್ಯರ ಪೋರ್ಟಲ್", "सदस्य पोर्टल"],
  "nav.login": ["Log in", "ಲಾಗಿನ್", "लॉग इन"],
  "nav.logout": ["Log out", "ಲಾಗ್ ಔಟ್", "लॉग आउट"]
});

/* Phase B visitor entry labels. */
Object.assign(I18N.T, {
  "welcome.new": ["New Here", "ಇಲ್ಲಿ ಹೊಸಬರು", "पहली बार आए हैं?"],
  "welcome.login": ["Login", "ಲಾಗಿನ್", "लॉग इन"]
});
const contactSections = CONTENT.connect.items.filter(x=>["get-connected","church-forms"].includes(x.slug));
for (const [page,removed] of Object.entries({about:["governance","build-to-impact"],visit:["membership-enquiry","first-time"],connect:["get-connected","life-groups","church-forms"]})) {
  CONTENT[page].items = CONTENT[page].items.filter(x=>!removed.includes(x.slug));
}
function serviceTitle(){return L(Q("Service Times","ಆರಾಧನೆಯ ಸಮಯ","आराधना का समय"))}
function dailyProgramsPage(){
  const days=h("div",{class:"od-days",role:"group","aria-label":t("weekly.title")});
  const list=h("div",{"aria-live":"polite"});
  const all=L(Q("All days","ಎಲ್ಲ ದಿನಗಳು","सभी दिन"));
  for(const day of [null,...new Set(D.schedule.map(s=>s.day))]){
    const choose=h("button",{type:"button",onclick:()=>{
      for(const b of days.children)b.setAttribute("aria-pressed",String(b===choose));
      list.replaceChildren(...D.schedule.filter(s=>day===null||s.day===day).map(s=>{
        const loc=D.locations[s.loc];
        const href=s.online?s.join||"#pray/meeting":loc?.map;
        const label=s.online?t("online"):loc?.place;
        return h("div",{class:"od-service"},h("div",null,h("small",null,t("day."+s.day)),h("b",null,fmtTime(s))),
          h("strong",null,t(s.nameKey)),href?h("a",{href},label," ↗"):h("span",null,label));
      }));
    }},day!==null?t("day."+day):all);
    days.append(choose);
  }
  days.firstChild.click();
  const weekly=h("section",{id:"weekly",class:"stack program-list",tabindex:"-1"},h("h2",null,t("weekly.title")),h("p",null,t("weekly.ist")),days,list);
  const actions=h("div",{class:"cta-row"});
  if(Site.available("visit/plan-visit"))actions.append(h("a",{class:"btn primary",href:"#visit/plan-visit"},t("hero.visit")));
  if(Site.available("contact"))actions.append(h("a",{class:"btn ghost",href:"#contact"},t("contact.dirs")));
  return h("div",{class:"container section combined-programs"},pageHead(null,serviceTitle(),""),weekly,actions,
    studyLinks());
}
