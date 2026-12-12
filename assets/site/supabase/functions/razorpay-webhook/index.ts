// Supabase Edge Function: razorpay-webhook
// Deploy:   supabase functions deploy razorpay-webhook --no-verify-jwt
// Secrets:  supabase secrets set RAZORPAY_WEBHOOK_SECRET=your_webhook_secret
// Then in Razorpay Dashboard > Settings > Webhooks, add the function URL and tick the "payment.captured" event.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import { handleWebhook, type Db } from "./handler.ts";

const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

const db: Db = {
  async insertDonation(row) {
    const { error } = await supabase.from("donations").insert(row);
    if (error && error.code === "23505") return { duplicate: true };     // same payment id seen twice
    if (error) throw error;
    return { duplicate: false };
  },
  async profileEmail(id) {
    const { data } = await supabase.from("profiles").select("email").eq("id", id).maybeSingle();
    return data ? data.email : null;
  }
};

Deno.serve(async (req) => {
  try { return await handleWebhook(req, Deno.env.get("RAZORPAY_WEBHOOK_SECRET") || "", db); }
  catch (e) { console.error(e); return new Response("Server error", { status: 500 }); }   // Razorpay will retry
});
