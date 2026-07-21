import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTAWhatsApp } from "@/components/CTAWhatsApp";
import { services, site } from "@/lib/site";
import { CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Servicios",
  description: `Servicios de psicología profesional en ${site.city}, ${site.region}.`
};

const benefits = [
  "Entrevista inicial para comprender tu situación y objetivos.",
  "Plan de trabajo adaptado a tus necesidades.",
  "Seguimiento profesional con enfoque práctico y humano.",
  "Modalidad presencial y online para mayor continuidad."
] as const;

export default function ServiciosPage() {
  return (
    <>
      <Header />
      <main className="container-page py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">Servicios</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-700">
          Espacio de atención psicológica para adultos, adolescentes y familias en {site.city} y modalidad online.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="font-semibold text-zinc-950">{s.title}</div>
              <div className="mt-2 text-sm text-zinc-700">{s.description}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-zinc-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
            <CheckCircle2 className="h-4 w-4 text-brand-700" />
            Cómo trabajamos
          </div>
          <ul className="mt-4 grid gap-2 text-sm text-zinc-700">
            {benefits.map((x) => (
              <li key={x} className="flex items-start gap-2">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-brand-600" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
      <CTAWhatsApp />
    </>
  );
}
