import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTAWhatsApp } from "@/components/CTAWhatsApp";
import { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/lib/site";

export const metadata = {
  title: "Solicitar primera entrevista",
  description: `Consultá por tu primera entrevista con ${site.name} en ${site.city}, ${site.region}.`
};

export default function CotizacionPage() {
  return (
    <>
      <Header />
      <main className="container-page py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">Solicitar primera entrevista</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-700">
          Completá tus datos y elegí cómo enviarla: WhatsApp (mensaje prellenado) o Email (envío automático).
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-5">
          <div className="md:col-span-3">
            <QuoteForm />
          </div>
          <aside className="md:col-span-2">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
              <div className="text-sm font-semibold text-zinc-950">Para orientarte mejor</div>
              <ul className="mt-3 grid gap-2 text-sm text-zinc-700">
                <li>Contanos brevemente el motivo de consulta.</li>
                <li>Indicá modalidad preferida (presencial u online).</li>
                <li>Dejá un medio de contacto para responderte.</li>
                <li>Si querés, sumá disponibilidad horaria.</li>
              </ul>
              <div className="mt-5 text-xs text-zinc-600">
                Nota: actualizá el teléfono de WhatsApp y el email de destino en <code className="font-mono">lib/site.ts</code>.
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
      <CTAWhatsApp />
    </>
  );
}
