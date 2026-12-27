import { asText, validate, type Enquiry } from "@/lib/enquiry";

const text = (value: unknown) => (typeof value === "string" ? value : "");

/** Delivers an enquiry by email through Resend. Answers 503 until the three settings in .env.example are filled in. */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid request" }, { status: 400 }); }
  if (!body || typeof body !== "object") return Response.json({ error: "Invalid request" }, { status: 400 });
  if (text(body.website)) return Response.json({ error: "Invalid request" }, { status: 400 }); // filled only by bots

  const enquiry: Enquiry = {
    kind: body.kind === "contact" || body.kind === "career" ? body.kind : "admission",
    name: text(body.name), phone: text(body.phone), email: text(body.email), topic: text(body.topic), message: text(body.message),
  };
  const errors = validate(enquiry);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  const { RESEND_API_KEY: key, ENQUIRY_FROM_EMAIL: from, ENQUIRY_TO_EMAIL: to } = process.env;
  if (!key || !from || !to) return Response.json({ error: "Delivery not configured" }, { status: 503 });

  const reply = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: enquiry.email.trim(), subject: `Website enquiry: ${enquiry.topic}`, text: asText(enquiry) }),
  }).catch(() => null);
  if (!reply?.ok) { console.error("Enquiry delivery failed", reply?.status); return Response.json({ error: "Delivery failed" }, { status: 502 }); }
  return Response.json({ ok: true });
}
