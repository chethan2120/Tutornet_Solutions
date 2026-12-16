// Receives Contact and Careers form posts, re-validates them, stores a copy in
// `public.enquiries` and emails the team through Resend.
// Deploy: supabase functions deploy send-enquiry --no-verify-jwt
// Secrets: RESEND_API_KEY, ENQUIRY_TO (contact form), ENQUIRY_TO_PARTNER, ENQUIRY_TO_CAREERS, ENQUIRY_FROM, ALLOWED_ORIGIN
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const allowedOrigin = Deno.env.get("ALLOWED_ORIGIN") ?? "*";
const cors = {
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type",
};

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const escape = (v: string) => v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Very small per-instance rate limit: 5 posts per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return json(429, { error: "Too many requests" });

  let payload: { kind?: string; subject?: string; fields?: Record<string, string>; page?: string };
  try {
    payload = await req.json();
  } catch {
    return json(400, { error: "Invalid JSON" });
  }

  const kind = payload.kind === "careers" ? "careers" : payload.kind === "contact" ? "contact" : null;
  const fields = payload.fields ?? {};
  const name = String(fields["Full name"] ?? "").trim();
  const email = String(fields["Work email"] ?? fields["Email"] ?? "").trim();
  const phone = String(fields["Phone number"] ?? "").trim();

  // Server-side re-validation of the same rules the form enforces.
  if (!kind) return json(400, { error: "Unknown form" });
  if (!name || /[0-9]/.test(name) || name.length > 120) return json(400, { error: "Invalid name" });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return json(400, { error: "Invalid email" });
  if (!/^[0-9]{10}$/.test(phone)) return json(400, { error: "Invalid phone" });
  for (const v of Object.values(fields)) if (String(v).length > 5000) return json(400, { error: "Field too long" });

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { error: dbError } = await supabase.from("enquiries").insert({ kind, name, email, phone, fields, page: payload.page ?? null });
  if (dbError) console.error("enquiries insert failed", dbError);

  const rows = Object.entries(fields)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#54595f">${escape(k)}</td><td style="padding:6px 12px">${escape(String(v) || "—")}</td></tr>`)
    .join("");
  const partner = kind === "contact" && fields["Enquiry type"] === "Partner with us";
  const inbox = (partner && Deno.env.get("ENQUIRY_TO_PARTNER")) || Deno.env.get(kind === "careers" ? "ENQUIRY_TO_CAREERS" : "ENQUIRY_TO");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: Deno.env.get("ENQUIRY_FROM"),
      to: [inbox],
      reply_to: email,
      subject: payload.subject ?? `New ${kind} form`,
      html: `<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows}</table>`,
    }),
  });
  if (!res.ok) {
    console.error("resend failed", res.status, await res.text());
    return json(502, { error: "Email failed" });
  }
  return json(200, { ok: true });
});
