import { NextResponse } from "next/server";
import { contact } from "@/lib/content";

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const MAX_TRACKED_IPS = 5_000;
const hits = new Map<string, number[]>();

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";
const cleanBody = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors leave this hidden field empty.
  if (cleanBody(data.company, 200)) return NextResponse.json({ ok: true });

  const name = clean(data.name, 100);
  const email = clean(data.email, 200);
  const phone = clean(data.phone, 40);
  const budget = clean(data.budget, 60);
  const kinds = Array.isArray(data.kinds)
    ? data.kinds.map((k) => clean(k, 40)).filter(Boolean).slice(0, 8)
    : [];
  const msg = cleanBody(data.msg, 4000);

  if (!name || !EMAIL.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name and a valid email." },
      { status: 400 }
    );
  }

  const forwarded = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    return NextResponse.json(
      { ok: false, error: "Too many messages. Please try again in a few minutes." },
      { status: 429 }
    );
  }
  if (hits.size >= MAX_TRACKED_IPS && !hits.has(ip)) {
    hits.clear();
  }
  hits.set(ip, [...recent, now]);

  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return NextResponse.json({ ok: false, fallback: "mailto" }, { status: 503 });

  const from = (process.env.CONTACT_FROM_EMAIL || "").trim() || "Tecnofyre Website <onboarding@resend.dev>";
  const to = (process.env.CONTACT_TO_EMAIL || "").trim() || contact.email;

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone || "not given"}`,
    `Budget: ${budget || "not given"}`,
    `Interested in: ${kinds.join(", ") || "not given"}`,
    "",
    msg || "(no message)",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        replyTo: email,
        subject: `New project enquiry from ${name}`,
        text,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return NextResponse.json({ ok: false, error: "Could not send your message right now." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact route error", err);
    return NextResponse.json({ ok: false, error: "Could not send your message right now." }, { status: 502 });
  }
}