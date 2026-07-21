"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, Send } from "lucide-react";
import { site } from "@/lib/site";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

type QuotePayload = {
  name: string;
  phone: string;
  email: string;
  service: string;
  modality: string;
  notes: string;
};

const defaultPayload: QuotePayload = {
  name: "",
  phone: "",
  email: "",
  service: "Ansiedad y estrés",
  modality: "Presencial",
  notes: ""
};

const modalities = ["Presencial", "Online", "A definir en primera consulta"] as const;
const services = [
  "Ansiedad y estrés",
  "Autoestima y desarrollo personal",
  "Duelos y cambios vitales",
  "Orientación para adolescentes",
  "Orientación familiar"
] as const;

function validate(p: QuotePayload) {
  const errors: Partial<Record<keyof QuotePayload, string>> = {};
  if (!p.name.trim()) errors.name = "Ingresá tu nombre.";
  if (!p.phone.trim() && !p.email.trim()) {
    errors.phone = "Dejá un teléfono o un email para responderte.";
    errors.email = "Dejá un teléfono o un email para responderte.";
  }
  if (p.email.trim() && !/^\S+@\S+\.\S+$/.test(p.email.trim())) errors.email = "Email inválido.";
  return errors;
}

export function QuoteForm() {
  const [payload, setPayload] = useState<QuotePayload>(defaultPayload);
  const [errors, setErrors] = useState<Partial<Record<keyof QuotePayload, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  const whatsappMessage = useMemo(
    () =>
      buildWhatsAppMessage({
        name: payload.name || "(sin nombre)",
        phone: payload.phone || undefined,
        email: payload.email || undefined,
        service: payload.service,
        modality: payload.modality || undefined,
        notes: payload.notes || undefined
      }),
    [payload]
  );

  const onChange = (key: keyof QuotePayload) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.value;
    setPayload((p) => ({ ...p, [key]: value }));
  };

  async function sendEmail(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate(payload);
    setErrors(nextErrors);
    setServerMessage("");
    if (Object.keys(nextErrors).length) return;

    try {
      setStatus("sending");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (!res.ok || !data?.ok) {
        setStatus("error");
        setServerMessage(data?.message || "No se pudo enviar. Probá por WhatsApp.");
        return;
      }

      setStatus("sent");
      setServerMessage("¡Listo! Te respondemos a la brevedad.");
    } catch {
      setStatus("error");
      setServerMessage("No se pudo enviar. Probá por WhatsApp.");
    }
  }

  const whatsappHref = buildWhatsAppUrl(site.whatsappPhoneE164, whatsappMessage);

  return (
    <form onSubmit={sendEmail} className="rounded-2xl border border-zinc-200 bg-white p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-zinc-900" htmlFor="name">
            Nombre y apellido
          </label>
          <input
            id="name"
            value={payload.name}
            onChange={onChange("name")}
            className="mt-2 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
            placeholder="Ej: Juan Pérez"
          />
          {errors.name ? <div className="mt-1 text-xs text-red-600">{errors.name}</div> : null}
        </div>

        <div>
          <label className="text-sm font-semibold text-zinc-900" htmlFor="phone">
            Teléfono (opcional)
          </label>
          <input
            id="phone"
            value={payload.phone}
            onChange={onChange("phone")}
            className="mt-2 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
            placeholder="Ej: 351 123 4567"
          />
          {errors.phone ? <div className="mt-1 text-xs text-red-600">{errors.phone}</div> : null}
        </div>

        <div>
          <label className="text-sm font-semibold text-zinc-900" htmlFor="email">
            Email (opcional)
          </label>
          <input
            id="email"
            value={payload.email}
            onChange={onChange("email")}
            className="mt-2 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
            placeholder="Ej: tuemail@dominio.com"
          />
          {errors.email ? <div className="mt-1 text-xs text-red-600">{errors.email}</div> : null}
        </div>

        <div>
          <label className="text-sm font-semibold text-zinc-900" htmlFor="service">
            Tipo de consulta
          </label>
          <select
            id="service"
            value={payload.service}
            onChange={onChange("service")}
            className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
          >
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-semibold text-zinc-900" htmlFor="modality">
            Modalidad preferida
          </label>
          <select
            id="modality"
            value={payload.modality}
            onChange={onChange("modality")}
            className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
          >
            {modalities.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-zinc-900" htmlFor="notes">
            Mensaje (opcional)
          </label>
          <textarea
            id="notes"
            value={payload.notes}
            onChange={onChange("notes")}
            className="mt-2 min-h-28 w-full resize-y rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
            placeholder="Contame brevemente qué te gustaría trabajar en terapia."
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <motion.a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          whileHover={{ y: -1 }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
        >
          <MessageCircle className="h-4 w-4" />
          Enviar por WhatsApp
        </motion.a>

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {status === "sending" ? <Send className="h-4 w-4 animate-pulse" /> : <Mail className="h-4 w-4" />}
          Enviar por Email
        </button>
      </div>

      {serverMessage ? (
        <div className={`mt-4 rounded-xl px-4 py-3 text-sm ${status === "sent" ? "bg-green-50 text-green-800" : status === "error" ? "bg-red-50 text-red-700" : "bg-zinc-50 text-zinc-700"}`}>
          {serverMessage}
        </div>
      ) : null}

      <div className="mt-4 text-xs text-zinc-600">
        Al enviar, aceptás que usemos tus datos solo para responder esta consulta profesional.
      </div>
    </form>
  );
}
