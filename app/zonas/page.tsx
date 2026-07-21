import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTAWhatsApp } from "@/components/CTAWhatsApp";
import { coverageAreas, site } from "@/lib/site";
import { MapPin } from "lucide-react";

export const metadata = {
  title: "Zonas de cobertura",
  description: `Zonas de atención presencial y online de ${site.name} en ${site.city}, ${site.region}.`
};

export default function ZonasPage() {
  return (
    <>
      <Header />
      <main className="container-page py-12">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">Zonas de cobertura</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-700">
              Atención presencial en {site.city} y localidades cercanas. También ofrecemos sesiones online.
            </p>
            <p className="mt-2 text-sm text-zinc-700">
              Horarios: <span className="font-semibold text-zinc-950">{site.hours}</span>
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {coverageAreas.map((z) => (
            <div key={z} className="rounded-2xl border border-zinc-200 bg-white p-5">
              <div className="font-semibold text-zinc-950">{z}</div>
              <div className="mt-1 text-sm text-zinc-700">Atención con turno previo.</div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
          <div className="text-sm font-semibold text-zinc-950">Tip</div>
          <p className="mt-2 text-sm text-zinc-700">
            Para una respuesta más rápida, indicá motivo de consulta, modalidad preferida y un medio de contacto. Podés
            hacerlo desde la sección de{" "}
            <a className="font-semibold text-brand-700 hover:text-brand-800" href="/cotizacion">
              primera entrevista
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
      <CTAWhatsApp />
    </>
  );
}
