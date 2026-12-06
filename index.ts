// SafeTrade: receives reports and disputes, checks Cloudflare Turnstile, then saves them.
// Deploy:  supabase functions deploy submit
// Secret:  supabase secrets set TURNSTILE_SECRET=your_turnstile_secret_key
// Optional: supabase secrets set ALLOWED_ORIGIN=https://yourdomain.com
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const origin = Deno.env.get("ALLOWED_ORIGIN") ?? "*";
const cors = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: cors });

function isPhone(s: string) {
  return /^[\d\s\-().+]{7,}$/.test(s) && s.replace(/\D/g, "").length >= 7;
}
// Must match keyOf() in index.html.
function keyOf(v: string) {
  v = v.trim().toLowerCase();
  if (isPhone(v)) return "p:" + v.replace(/\D/g, "").slice(-8);
  if (
    /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/|$|\?|:)/.test(v) ||
    (/^@/.test(v) === false && /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/.test(v))
  ) {
    return "d:" + v.replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[\/?#:]/)[0];
  }
  return "n:" + v.replace(/[^a-z0-9]/g, "");
}

const str = (x: unknown, min: number, max: number) => {
  if (typeof x !== "string") return null;
  const t = x.trim();
  return t.length >= min && t.length <= max ? t : null;
};
const opt = (x: unknown, max: number) => {
  if (x === null || x === undefined || x === "") return null;
  return str(x, 1, max);
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply(405, { error: "method" });

  let body: any;
  try { body = await req.json(); } catch { return reply(400, { error: "json" }); }

  const token = typeof body.token === "string" ? body.token : "";
  if (!token || token.length > 2048) return reply(400, { error: "captcha" });

  const form = new FormData();
  form.append("secret", Deno.env.get("TURNSTILE_SECRET") ?? "");
  form.append("response", token);
  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0];
  if (ip) form.append("remoteip", ip.trim());
  const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  const result = await check.json().catch(() => ({ success: false }));
  if (!result.success) return reply(403, { error: "captcha" });

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const d = body.data ?? {};

  if (body.kind === "report") {
    const value = str(d.subject_value, 3, 120);
    const row = {
      subject_type: str(d.subject_type, 1, 40),
      subject_value: value,
      subject_key: value ? keyOf(value) : null,
      scam_kind: str(d.scam_kind, 1, 40),
      description: str(d.description, 10, 600),
      country: opt(d.country, 60),
      amount: opt(d.amount, 30),
      status: "pending",
      disputed: false,
    };
    if (!row.subject_type || !row.subject_value || !row.scam_kind || !row.description || !row.subject_key || row.subject_key.length < 3) {
      return reply(400, { error: "invalid" });
    }
    const { error } = await db.from("reports").insert(row);
    return error ? reply(500, { error: "save" }) : reply(200, { ok: true });
  }

  if (body.kind === "dispute") {
    const id = typeof d.report_id === "string" && /^[0-9a-f-]{36}$/i.test(d.report_id) ? d.report_id : null;
    const contact = opt(d.contact, 120);
    const row = {
      report_id: id,
      reason: str(d.reason, 1, 100),
      details: str(d.details, 10, 600),
      contact,
      status: "open",
    };
    if (!row.report_id || !row.reason || !row.details) return reply(400, { error: "invalid" });
    if (contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) return reply(400, { error: "invalid" });
    const { error } = await db.from("disputes").insert(row);
    return error ? reply(500, { error: "save" }) : reply(200, { ok: true });
  }

  return reply(400, { error: "kind" });
});
