/* Zion Miracle Harvest Church | ZIGO Ministries — resource definitions.
   One entry per database table. The forms, tables and admin modules are all generated from these,
   and supabase/schema.sql creates the matching tables. */
const f = (k, l, t, x) => Object.assign({ k, l, t }, x || {});
const YN = ["new", "contacted", "visited-again", "joined", "not-interested"];
const MINS = D.ministries.map((id) => id);

const RES = {
  membership_records: {
    label:"Membership register", singular:"Member", order:["full_name",true],
    search:["member_no","full_name","email","phone","church_location"],
    list:["member_no","full_name","phone","email","church_location","status"],
    fields:[f("full_name","Full name","text",{req:1}),f("member_no","Membership number","text"),
      f("phone","Phone","tel"),f("email","Email","email"),f("church_location","Church location","text"),
      f("address","Address","textarea"),f("dob","Date of birth","date"),f("anniversary","Anniversary","date"),
      f("joined_on","Joined","date"),f("status","Status","select",{req:1,options:["active","inactive","archived"]})]
  },
  profiles: {
    label: "Members", singular: "Member", order: ["full_name", true],
    search: ["full_name", "email", "phone", "member_no"],
    list: ["member_no", "full_name", "phone", "church_location", "role", "status"],
    fields: [
      f("full_name", "Full name", "text", { req: 1 }), f("email", "Email", "email"), f("phone", "Phone", "tel"),
      f("role", "Role", "select", { options: ["member", "leader", "admin", "pastor"], adminOnly: 1 }),
      f("status", "Status", "select", { options: ["active", "inactive"] }),
      f("church_location", "Church", "select", { options: D.churchList }),
      f("dob", "Date of birth", "date"), f("anniversary", "Wedding anniversary", "date"),
      f("address", "Address", "textarea"), f("joined_on", "Member since", "date"),
      f("directory_visible", "Show me in the member directory", "bool"),
      f("show_phone", "Show my phone number in the directory", "bool"),
      f("show_email", "Show my email in the directory", "bool"),
      f("share_dates", "Share my birthday and anniversary with other members", "bool")
    ]
  },
  family_members: {
    label: "Family members", singular: "Family member", order: ["created_at", true],
    list: ["name", "relation", "dob"],
    fields: [
      f("profile_id", "Member", "ref", { ref: "profiles", hidden: 1 }),
      f("name", "Name", "text", { req: 1 }),
      f("relation", "Relationship", "select", { options: ["Spouse", "Son", "Daughter", "Father", "Mother", "Brother", "Sister", "Other"] }),
      f("dob", "Date of birth", "date"), f("notes", "Notes", "textarea")
    ]
  },
  visitors: {
    label: "Visitors", singular: "Visitor", order: ["created_at", false],
    search: ["name", "phone", "email"], list: ["name", "phone", "first_visit", "location", "status", "assigned_to"],
    fields: [
      f("name", "Name", "text", { req: 1 }), f("phone", "Phone", "tel"), f("email", "Email", "email"),
      f("first_visit", "First visit", "date"), f("location", "Church visited", "select", { options: D.churchList }),
      f("how_heard", "How did they hear about us?", "select", { options: ["Friend or family", "Social media", "YouTube", "Passing by", "Outreach", "Other"] }),
      f("status", "Follow-up status", "select", { options: YN }),
      f("assigned_to", "Assigned to", "text"), f("notes", "Notes", "textarea")
    ]
  },
  followups: {
    label: "Follow-up notes", singular: "Follow-up", order: ["created_at", false],
    list: ["created_at", "note", "by_name"],
    fields: [f("visitor_id", "Visitor", "ref", { ref: "visitors", hidden: 1 }), f("note", "Note", "textarea", { req: 1 }), f("by_name", "By", "text")]
  },
  requests: {
    label: "Requests inbox", singular: "Request", order: ["created_at", false],
    search: ["name", "phone", "email", "details", "kind"], list: ["created_at", "kind", "name", "phone", "status"],
    fields: [
      f("kind", "Type", "select", { options: ["contact", "pastor", "counselling", "church_visit", "baptism", "membership", "new_believer", "prayer_meeting", "volunteer", "life_group", "forms", "member_care", "ministry"] }),
      f("name", "Name", "text"), f("phone", "Phone", "tel"), f("email", "Email", "email"),
      f("details", "Details", "textarea"), f("status", "Status", "select", { options: ["new", "in-progress", "done"] }),
      f("assigned_to", "Assigned to", "text")
    ]
  },
  prayer_requests: {
    label: "Prayer requests", singular: "Prayer request", order: ["created_at", false],
    search: ["name", "request"], list: ["created_at", "name", "request", "is_public", "status"],
    fields: [
      f("name", "Name", "text"), f("request", "Prayer request", "textarea", { req: 1 }),
      f("is_public", "Show on the public prayer wall", "bool"),
      f("status", "Status", "select", { options: ["pending", "approved", "answered", "rejected"] }),
      f("answered_note", "How God answered", "textarea")
    ]
  },
  testimonies: {
    label: "Testimonies", singular: "Testimony", order: ["created_at", false],
    search: ["name", "text"], list: ["created_at", "name", "text", "status"],
    fields: [
      f("name", "Name", "text"), f("place", "Place", "text"), f("text", "Testimony", "textarea", { req: 1 }),
      f("status", "Status", "select", { options: ["pending", "approved", "rejected"] })
    ]
  },
  events: {
    label: "Events", singular: "Event", order: ["starts_at", true],
    search: ["title", "location", "ministry"], list: ["title", "starts_at", "location", "ministry", "is_public"],
    fields: [
      f("title", "Title", "text", { req: 1 }), f("description", "Description", "textarea"),
      f("starts_at", "Starts", "datetime", { req: 1 }), f("location", "Location", "text"),
      f("ministry", "Ministry", "select", { options: ["", ...MINS] }), f("capacity", "Capacity (optional)", "number"),
      f("poster_url", "Event gallery poster", "url", {upload:1}),
      f("publish_from","Show from (India time)","datetime"),f("publish_until","Hide after (India time)","datetime"),
      f("is_public", "Show on the public website", "bool", { def: true })
    ]
  },
  event_registrations: {
    label: "Event registrations", singular: "Registration", order: ["created_at", false],
    list: ["event_id", "name", "phone", "created_at"],
    fields: [
      f("event_id", "Event", "ref", { ref: "events", req: 1 }), f("profile_id", "Member", "ref", { ref: "profiles", hidden: 1 }),
      f("name", "Name", "text", { req: 1 }), f("phone", "Phone", "tel")
    ]
  },
  sermons: {
    label: "Sermons", singular: "Sermon", order: ["preached_on", false],
    search: ["title", "speaker", "tags", "description"], list: ["title", "speaker", "preached_on", "category", "is_published"],
    fields: [
      f("title", "Title", "text", { req: 1 }), f("speaker", "Speaker", "text"), f("preached_on", "Date", "date"),
      f("category", "Category", "select", { options: ["Sunday", "Midweek", "Youth", "Special"] }),
      f("video_url", "YouTube link", "url"), f("audio_url", "Audio link", "url", { upload: 1 }),
      f("notes_text","Sermon notes","textarea"),
      f("notes_url", "Notes attachment or link", "url", { upload: 1 }),
      f("tags", "Tags (comma separated)", "text"), f("description", "Description", "textarea"),
      f("is_published", "Published", "bool", { def: true })
    ]
  },
  media_items: {
    label: "Media", singular: "Media item", order: ["created_at", false],
    search: ["title", "description"], list: ["kind", "title", "url", "is_published"],
    fields: [
      f("kind", "Type", "select", { options: ["song", "playlist", "inspiration", "gallery"], req: 1 }),
      f("title", "Title", "text", { req: 1 }), f("url", "Link (YouTube, playlist or image)", "url", { req: 1, upload: 1 }),
      f("description", "Description", "textarea"), f("is_published", "Published", "bool", { def: true })
    ]
  },
  ministries: {
    label: "Ministries", singular: "Ministry", order: ["name", true],
    list: ["name", "leader_name", "leader_phone", "meeting_info", "active"],
    fields: [
      f("slug", "Short name (no spaces)", "text", { req: 1 }), f("name", "Name", "text", { req: 1 }),
      f("description", "Description", "textarea"), f("leader_name", "Leader", "text"), f("leader_phone", "Leader phone", "tel"),
      f("meeting_info", "When and where it meets", "text"), f("active", "Active", "bool", { def: true })
    ]
  },
  ministry_members: {
    label: "Ministry members", singular: "Ministry member", order: ["created_at", false],
    list: ["ministry_slug", "profile_id", "role", "joined_on"],
    fields: [
      f("ministry_slug", "Ministry", "select", { options: MINS, req: 1 }), f("profile_id", "Member", "ref", { ref: "profiles", req: 1 }),
      f("role", "Role", "select", { options: ["member", "leader"] }), f("joined_on", "Joined", "date")
    ]
  },
  cell_groups: {
    label: "Andrews cell groups", singular: "Cell group", order: ["name", true],
    search: ["name", "area"], list: ["name", "area", "meeting_day", "meeting_time", "is_public"],
    fields: [
      f("name", "Group name", "text", { req: 1 }), f("area", "Area", "text", { req: 1 }), f("landmark", "Landmark or address", "text"),
      f("meeting_day", "Meeting day", "select", { options: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] }),
      f("meeting_time", "Meeting time", "text"), f("is_public", "Show on the public website", "bool", { def: false })
    ]
  },
  outreach_reports: {
    label: "Outreach reports", singular: "Outreach report", order: ["report_date", false],
    search: ["title", "location", "summary"], list: ["report_date", "title", "location", "people_reached", "decisions", "is_public"],
    fields: [
      f("title", "Title", "text", { req: 1 }), f("report_date", "Date", "date", { req: 1 }), f("location", "Place", "text"),
      f("summary", "What happened", "textarea", { req: 1 }), f("people_reached", "People reached", "number"),
      f("decisions", "Decisions for Christ", "number"), f("is_public", "Show on the public website", "bool")
    ]
  },
  attendance: {
    label: "Attendance", singular: "Attendance record", order: ["service_date", false],
    search: ["guest_name", "service", "location"], list: ["service_date", "service", "location", "profile_id", "guest_name"],
    fields: [
      f("profile_id", "Member", "ref", { ref: "profiles" }), f("guest_name", "Guest name (if not a member)", "text"),
      f("service_date", "Date", "date", { req: 1 }), f("service", "Service", "text", { req: 1 }),
      f("location", "Church", "select", { options: D.churchList }), f("marked_by", "Marked by", "text")
    ]
  },
  volunteer_records: {
    label: "Volunteer records", singular: "Volunteer record", order: ["service_date", false],
    list: ["service_date", "profile_id", "team", "hours"],
    fields: [
      f("profile_id", "Member", "ref", { ref: "profiles", req: 1 }),
      f("team", "Team", "select", { options: ["Worship and music", "Sunday School", "Welcome and hospitality", "Prayer team", "Media and livestream", "Outreach", "Other"] }),
      f("service_date", "Date", "date", { req: 1 }), f("hours", "Hours", "number"), f("notes", "Notes", "textarea")
    ]
  },
  donations: {
    label: "Donations", singular: "Donation", order: ["donated_on", false],
    search: ["donor_name", "email", "reference", "receipt_no"], list: ["donated_on", "donor_name", "fund", "amount", "method", "status", "receipt_no"],
    fields: [
      f("profile_id", "Member (if any)", "ref", { ref: "profiles" }), f("donor_name", "Donor name", "text", { req: 1 }),
      f("email", "Email", "email"), f("phone", "Phone", "tel"), f("amount", "Amount (₹)", "number", { req: 1 }),
      f("fund", "Fund", "select", { options: D.funds.map((x) => x.id) }),
      f("method", "Method", "select", { options: ["upi", "cash", "bank"] }),
      f("reference", "Payment reference", "text"), f("status", "Status", "select", { options: ["paid", "pending", "failed"] }),
      f("donated_on", "Date", "date", { req: 1 })
    ]
  },
  transparency_reports: {
    label: "Transparency and projects", singular: "Report", order: ["created_at", false],
    list: ["created_at", "kind", "title", "period"],
    fields: [
      f("kind", "Type", "select", { options: ["financial", "project"], req: 1 }), f("title", "Title", "text", { req: 1 }),
      f("period", "Period (e.g. November 2026)", "text"), f("body", "Summary", "textarea", { req: 1 }),
      f("goal_amount", "Goal amount (₹, projects)", "number"), f("raised_amount", "Raised so far (₹, projects)", "number"),
      f("file_url", "Report file link", "url", { upload: 1 })
    ]
  },
  announcements: {
    label: "Announcements", singular: "Announcement", order: ["created_at", false],
    list: ["title", "audience", "starts_at", "ends_at", "repeat"],
    fields: [
      f("title", "Title", "text", { req: 1 }), f("body", "Message", "textarea"),
      f("audience", "Who sees it", "select", { options: ["public", "members", "leaders"] }),
      f("starts_at", "Show from", "datetime"), f("ends_at", "Hide after", "datetime"),
      f("repeat", "Repeat", "select", { options: ["none", "weekly"] }),
      f("repeat_day", "Repeat on (weekly)", "select", { options: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] }),
      f("pinned", "Pin to the top", "bool")
    ]
  },
  notifications: {
    label: "Notifications", singular: "Notification", order: ["created_at", false],
    list: ["created_at", "profile_id", "title", "is_read"],
    fields: [f("profile_id", "Member", "ref", { ref: "profiles", req: 1 }), f("title", "Title", "text", { req: 1 }), f("body", "Message", "textarea")]
  },
  monthly_reports: {
    label: "Monthly ministry reports", singular: "Monthly report", order: ["month", false],
    list: ["month", "ministry_slug", "attendance_avg", "submitted_by"],
    fields: [
      f("ministry_slug", "Ministry", "select", { options: MINS, req: 1 }), f("month", "Month (YYYY-MM)", "text", { req: 1 }),
      f("attendance_avg", "Average attendance", "number"), f("summary", "Summary", "textarea", { req: 1 }),
      f("highlights", "Highlights", "textarea"), f("challenges", "Challenges and needs", "textarea"), f("submitted_by", "Submitted by", "text")
    ]
  }
};

const KIND_LABEL = {
  contact: "Message", pastor: "Talk to a pastor", counselling: "Spiritual counselling", church_visit: "Church visit request",
  baptism: "Baptism enquiry", membership: "Membership enquiry", new_believer: "New believer", prayer_meeting: "Prayer meeting registration",
  volunteer: "Volunteer", life_group: "Life Group", forms: "Church form", member_care: "Member care", ministry: "Ministry enquiry"
};
RES.prayer_programs = {
  label:"Daily Prayer Programs", singular:"Program", order:["starts_at",true],
  search:["title","details"], list:["title","starts_at","ends_at","status"],
  fields:[f("title","Program title","text",{req:1}),f("details","Details","textarea"),
    f("starts_at","Starts (India time)","datetime",{req:1}),f("ends_at","Ends (India time)","datetime",{req:1}),
    f("join_url","Online meeting URL (HTTPS)","url"),
    f("publish_from","Show from (India time)","datetime"),f("publish_until","Hide after (India time)","datetime"),
    f("status","Status","select",{options:["draft","published","archived"],def:"draft",req:1})]
};
