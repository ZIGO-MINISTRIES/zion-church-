// Razorpay webhook logic (no network or database imports, so it can be tested on its own).
// Razorpay calls this after a payment. We verify the signature with the webhook secret, then record the gift.
// The browser never writes "paid" donations, because anyone could fake that. Only this verified webhook does.

export interface Db {
  /** Insert a donation. Resolves { duplicate: true } if this payment reference was already recorded. */
  insertDonation(row: Record<string, unknown>): Promise<{ duplicate: boolean }>;
  /** Email address of a member profile, or null if there is no such profile. */
  profileEmail(id: string): Promise<string | null>;
}

const FUNDS = ["tithe", "offering", "mission", "building"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const enc = new TextEncoder();

function hex(buf: ArrayBuffer): string { return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join(""); }
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
export async function sign(body: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(body)));
}
const reply = (status: number, msg: string) => new Response(JSON.stringify({ ok: status < 300, msg }), { status, headers: { "content-type": "application/json" } });

export async function handleWebhook(req: Request, secret: string, db: Db): Promise<Response> {
  if (req.method !== "POST") return reply(405, "POST only");
  if (!secret) return reply(500, "Webhook secret is not configured");
  const raw = await req.text();                                  // the signature is over the exact raw body
  const given = req.headers.get("x-razorpay-signature") || "";
  if (!safeEqual(await sign(raw, secret), given)) return reply(401, "Bad signature");

  let event: any;
  try { event = JSON.parse(raw); } catch { return reply(400, "Bad JSON"); }
  if (event.event !== "payment.captured") return reply(200, "Ignored " + event.event);   // only captured (successful) payments become gifts

  const p = event.payload && event.payload.payment && event.payload.payment.entity;
  if (!p || !p.id || !(p.amount > 0)) return reply(400, "No payment in event");
  if (p.currency && p.currency !== "INR") return reply(200, "Ignored non-INR payment");

  const notes = p.notes && typeof p.notes === "object" ? p.notes : {};
  const fund = FUNDS.includes(notes.fund) ? notes.fund : "offering";
  const email = String(p.email || notes.email || "").slice(0, 200);
  let profileId: string | null = null;
  // A gift is attached to a member only if the member id exists AND the payer's email matches that member's email.
  if (typeof notes.member_id === "string" && UUID.test(notes.member_id) && email) {
    const pe = await db.profileEmail(notes.member_id);
    if (pe && pe.toLowerCase() === email.toLowerCase()) profileId = notes.member_id;
  }
  const row = {
    profile_id: profileId,
    donor_name: String(notes.donor_name || email || "Online donor").slice(0, 120),
    email, phone: String(p.contact || "").slice(0, 30),
    amount: p.amount / 100, fund, method: "razorpay", reference: String(p.id), status: "paid",
    donated_on: new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10)   // India date
  };
  const r = await db.insertDonation(row);
  return reply(200, r.duplicate ? "Already recorded" : "Recorded");
}
