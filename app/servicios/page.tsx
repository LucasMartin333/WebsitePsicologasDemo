import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTAWhatsApp } from "@/components/CTAWhatsApp";
import { PageBanner } from "@/components/PageBanner";
import { SiteImage } from "@/components/SiteImage";
import { services, site } from "@/lib/site";
import { siteImages } from "@/lib/images";
import { CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Servicios",
  description: `Servicios de psicología profesional en ${site.city}, ${site.region}.`,
};

const benefits = [
  "Entrevista inicial para comprender tu situación y objetivos.",
  "Plan de trabajo adaptado a tus necesidades.",
  "Seguimiento profesional con enfoque práctico y humano.",
  "Modalidad presencial y online para mayor continuidad.",
] as const;

export default function ServiciosPage() {
  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Servicios"
          description={`Espacio de atención psicológica para adultos, adolescentes y familias en ${site.city} y modalidad online.`}
          imageSrc={siteImages.pages.servicios.src}
          imageAlt={siteImages.pages.servicios.alt}
        />

        <div className="container-page py-12">
          <div className="mt-2 grid gap-4 md:grid-cols-3">
            {services.map((s, index) => (
              <div key={s.title} className="image-card">
                <div className="image-card-media">
                  <SiteImage
                    src={siteImages.services[index].src}
                    alt={siteImages.services[index].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="p-6">
                  <div className="font-semibold text-zinc-950">{s.title}</div>
                  <div className="mt-2 text-sm text-zinc-700">{s.description}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            <div className="grid md:grid-cols-[1.1fr_0.9fr]">
              <div className="p-6">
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
              <div className="relative min-h-[260px]">
                <SiteImage
                  src={siteImages.differentiators.src}
                  alt={siteImages.differentiators.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CTAWhatsApp />
    </>
  );
}
