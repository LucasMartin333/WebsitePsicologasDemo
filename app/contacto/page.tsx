import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTAWhatsApp } from "@/components/CTAWhatsApp";
import { PageBanner } from "@/components/PageBanner";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteImage } from "@/components/SiteImage";
import { site } from "@/lib/site";
import { siteImages } from "@/lib/images";
import { Mail, MapPin, MessageCircle } from "lucide-react";

export const metadata = {
  title: "Contacto",
  description: `Contacto de ${site.name} en ${site.city}, ${site.region}.`,
};

export default function ContactoPage() {
  return (
    <>
      <Header />
      <main>
        <PageBanner
          title="Contacto"
          description="Escribinos por WhatsApp o por email. También podés completar el formulario para una primera entrevista."
          imageSrc={siteImages.pages.contacto.src}
          imageAlt={siteImages.pages.contacto.alt}
        />

        <div className="container-page py-12">
          <div className="mt-2 grid gap-4 md:grid-cols-3">
            <a
              href={`https://wa.me/${site.whatsappPhoneE164}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-zinc-200 bg-white p-6 hover:bg-zinc-50"
            >
              <div className="flex items-center gap-2 font-semibold text-zinc-950">
                <MessageCircle className="h-4 w-4 text-green-600" />
                WhatsApp
              </div>
              <div className="mt-2 text-sm text-zinc-700">Respuesta rápida para coordinar tu turno.</div>
            </a>

            <a
              href={`mailto:${site.contactEmail}`}
              className="rounded-2xl border border-zinc-200 bg-white p-6 hover:bg-zinc-50"
            >
              <div className="flex items-center gap-2 font-semibold text-zinc-950">
                <Mail className="h-4 w-4 text-brand-700" />
                Email
              </div>
              <div className="mt-2 text-sm text-zinc-700">{site.contactEmail}</div>
            </a>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="flex items-center gap-2 font-semibold text-zinc-950">
                <MapPin className="h-4 w-4 text-zinc-900" />
                Ubicación
              </div>
              <div className="mt-2 text-sm text-zinc-700">
                {site.city}, {site.region}, {site.country}
              </div>
              <div className="mt-2 text-sm text-zinc-700">{site.hours}</div>
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <QuoteForm />
            <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-zinc-200">
              <SiteImage
                src={siteImages.contact.src}
                alt={siteImages.contact.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CTAWhatsApp />
    </>
  );
}
