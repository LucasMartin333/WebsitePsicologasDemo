import { NextResponse } from "next/server";
import { Resend } from "resend";
import { rateLimitByKey } from "@/lib/rateLimit";
import { site } from "@/lib/site";

type ContactPayload = {
  name: string;
  phone?: string;
  email?: string;
  service: string;
  modality?: string;
  notes?: string;
};

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function validateBody(body: unknown): { ok: true; data: ContactPayload } | { ok: false; message: string } {
  if (!body || typeof body !== "object") return { ok: false, message: "Body inválido." };
  const b = body as Record<string, unknown>;

  const name = isNonEmptyString(b.name) ? b.name.trim() : "";
  const phone = isNonEmptyString(b.phone) ? b.phone.trim() : "";
  const email = isNonEmptyString(b.email) ? b.email.trim() : "";
  const service = isNonEmptyString(b.service) ? b.service.trim() : "";
  const modality = isNonEmptyString(b.modality) ? b.modality.trim() : "";
  const notes = isNonEmptyString(b.notes) ? b.notes.trim() : "";

  if (!name) return { ok: false, message: "Falta el nombre." };
  if (!phone && !email) return { ok: false, message: "Dejá un teléfono o un email para responderte." };
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return { ok: false, message: "Email inválido." };
  if (!service) return { ok: false, message: "Falta el tipo de consulta." };

  return {
    ok: true,
    data: {
      name,
      phone: phone || undefined,
      email: email || undefined,
      service,
      modality: modality || undefined,
      notes: notes || undefined
    }
  };
}

function getClientIp(req: Request) {
  const xf = req.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const bucket = rateLimitByKey(`contact:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!bucket.ok) {
    return NextResponse.json({ ok: false, message: "Demasiadas solicitudes. Probá de nuevo en unos minutos." }, { status: 429 });
  }

  const json = await req.json().catch(() => null);
  const validated = validateBody(json);
  if (!validated.ok) return NextResponse.json({ ok: false, message: validated.message }, { status: 400 });

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || process.env.QUOTE_TO_EMAIL;
  const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || process.env.QUOTE_FROM_EMAIL;

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return NextResponse.json(
      { ok: false, message: "Email no configurado. Usá WhatsApp o intentá más tarde." },
      { status: 500 }
    );
  }

  const resend = new Resend(RESEND_API_KEY);
  const p = validated.data;

  const subject = `Nueva consulta psicológica — ${site.name}`;
  const text = [
    "Nueva consulta desde formulario web",
    "",
    `Nombre: ${p.name}`,
    p.phone ? `Teléfono: ${p.phone}` : null,
    p.email ? `Email: ${p.email}` : null,
    `Tipo de consulta: ${p.service}`,
    p.modality ? `Modalidad preferida: ${p.modality}` : null,
    p.notes ? `Mensaje: ${p.notes}` : null
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      subject,
      text,
      replyTo: p.email || undefined
    });
    return NextResponse.json({ ok: true, message: "Enviado." });
  } catch {
    return NextResponse.json({ ok: false, message: "No se pudo enviar. Probá por WhatsApp." }, { status: 502 });
  }
}
