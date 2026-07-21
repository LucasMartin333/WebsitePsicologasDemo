import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTAWhatsApp } from "@/components/CTAWhatsApp";
import { PageBanner } from "@/components/PageBanner";
import { SiteImage } from "@/components/SiteImage";
import { coverageAreas, site } from "@/lib/site";
import { siteImages } from "@/lib/images";
import { MapPin } from "lucide-react";

export const metadata = {
  title: "Zonas de cobertura",
  description: `Zonas de atención presencial y online de ${site.name} en ${site.city}, ${site.region}.`,
};

export default function ZonasPage() {
  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Zonas de cobertura"
          description={`Atención presencial en ${site.city} y localidades cercanas. También ofrecemos sesiones online.`}
          imageSrc={siteImages.pages.zonas.src}
          imageAlt={siteImages.pages.zonas.alt}
        />

        <div className="container-page py-12">
          <div className="mt-2 flex items-start gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-zinc-700">
                Horarios: <span className="font-semibold text-zinc-950">{site.hours}</span>
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="grid gap-4 md:grid-cols-2">
              {coverageAreas.map((z) => (
                <div key={z} className="rounded-2xl border border-zinc-200 bg-white p-5">
                  <div className="font-semibold text-zinc-950">{z}</div>
                  <div className="mt-1 text-sm text-zinc-700">Atención con turno previo.</div>
                </div>
              ))}
            </div>

            <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-zinc-200">
              <SiteImage
                src={siteImages.heroAccent.src}
                alt={siteImages.heroAccent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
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
        </div>
      </main>
      <Footer />
      <CTAWhatsApp />
    </>
  );
}
