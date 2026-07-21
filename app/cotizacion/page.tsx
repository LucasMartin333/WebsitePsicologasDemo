import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTAWhatsApp } from "@/components/CTAWhatsApp";
import { PageBanner } from "@/components/PageBanner";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteImage } from "@/components/SiteImage";
import { site } from "@/lib/site";
import { siteImages } from "@/lib/images";

export const metadata = {
  title: "Solicitar primera entrevista",
  description: `Consultá por tu primera entrevista con ${site.name} en ${site.city}, ${site.region}.`,
};

export default function CotizacionPage() {
  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Solicitar primera entrevista"
          description="Completá tus datos y elegí cómo enviarla: WhatsApp (mensaje prellenado) o Email (envío automático)."
          imageSrc={siteImages.pages.cotizacion.src}
          imageAlt={siteImages.pages.cotizacion.alt}
        />

        <div className="container-page py-12">
          <div className="mt-2 grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <QuoteForm />
            </div>
            <aside className="lg:col-span-2">
              <div className="relative mb-6 min-h-56 overflow-hidden rounded-2xl border border-zinc-200">
                <SiteImage
                  src={siteImages.hero.src}
                  alt={siteImages.hero.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover object-center"
                />
              </div>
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
        </div>
      </main>
      <Footer />
      <CTAWhatsApp />
    </>
  );
}
