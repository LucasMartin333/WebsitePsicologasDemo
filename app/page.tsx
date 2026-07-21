import Link from "next/link";
import { CheckCircle2, Clock3, HeartHandshake, MapPin, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTAWhatsApp } from "@/components/CTAWhatsApp";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteImage } from "@/components/SiteImage";
import { coverageAreas, differentiators, services, site, therapyModalities } from "@/lib/site";
import { siteImages } from "@/lib/images";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-[88vh] overflow-hidden border-b border-zinc-200">
          <SiteImage
            src={siteImages.hero.src}
            alt={siteImages.hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105"
          />
          <div className="absolute inset-0 hero-overlay" />
          <div className="container-page relative z-10 grid min-h-[88vh] gap-10 py-20 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-zinc-100 backdrop-blur">
                <MapPin className="h-3.5 w-3.5" />
                {site.city}, {site.region}
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Espacio terapéutico profesional para tu bienestar emocional
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-100">
                Acompañamiento psicológico para adultos y adolescentes en modalidad presencial y online. Primera orientación
                clara, humana y confidencial.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#contacto"
                  className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Solicitar primera entrevista
                </Link>
                <Link
                  href="#servicios"
                  className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
                >
                  Ver servicios
                </Link>
              </div>

              <div className="mt-10 grid gap-3 text-sm text-zinc-100 sm:grid-cols-3">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 text-brand-300" />
                  <span>Confidencialidad</span>
                </div>
                <div className="flex items-start gap-2">
                  <HeartHandshake className="mt-0.5 h-4 w-4 text-brand-300" />
                  <span>Acompañamiento humano</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock3 className="mt-0.5 h-4 w-4 text-brand-300" />
                  <span>Turnos ágiles</span>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/95 shadow-2xl backdrop-blur">
              <div className="relative h-56 w-full">
                <SiteImage
                  src={siteImages.heroAccent.src}
                  alt={siteImages.heroAccent.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-zinc-800">
                  Consultorio acogedor
                </div>
              </div>
              <div className="p-8">
                <div className="text-sm font-semibold text-zinc-900">Primera consulta</div>
                <div className="mt-4 grid gap-4">
                  <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                    <div className="font-semibold text-zinc-950">{site.profession}</div>
                    <div className="mt-1 text-sm text-zinc-700">{site.license}</div>
                  </div>
                  <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                    <div className="font-semibold text-zinc-950">{site.locationLabel}</div>
                    <div className="mt-1 text-sm text-zinc-700">
                      Coordinamos modalidad, disponibilidad y objetivos de trabajo.
                    </div>
                  </div>
                  <Link
                    href="#contacto"
                    className="inline-flex items-center justify-center rounded-xl bg-zinc-950 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-900"
                  >
                    Quiero contactarme
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="container-page py-14">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Servicios terapéuticos</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-700">
              Intervenciones psicológicas basadas en escucha activa, objetivos claros y seguimiento profesional.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {services.map((s, index) => (
              <article key={s.title} className="image-card">
                <div className="image-card-media">
                  <SiteImage
                    src={siteImages.services[index].src}
                    alt={siteImages.services[index].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-zinc-950">{s.title}</h3>
                  <p className="mt-2 text-sm text-zinc-700">{s.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="modalidades" className="bg-zinc-50 py-14">
          <div className="container-page">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Modalidades de atención</h2>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {therapyModalities.map((modality, index) => (
                <article key={modality.title} className="image-card bg-white">
                  <div className="image-card-media">
                    <SiteImage
                      src={siteImages.modalities[index].src}
                      alt={siteImages.modalities[index].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-zinc-950">{modality.title}</h3>
                    <p className="mt-2 text-sm text-zinc-700">{modality.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="beneficios" className="container-page py-14">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-zinc-200 shadow-sm">
              <SiteImage
                src={siteImages.differentiators.src}
                alt={siteImages.differentiators.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-4 backdrop-blur">
                <p className="text-sm font-semibold text-zinc-900">Un espacio pensado para sentirte contenida/o</p>
                <p className="mt-1 text-xs text-zinc-700">Ambiente cálido, profesional y respetuoso en cada sesión.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Diferenciales</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {differentiators.map((item) => (
                  <article key={item.title} className="rounded-2xl border border-zinc-200 bg-white p-6">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                      <div>
                        <h3 className="font-semibold text-zinc-950">{item.title}</h3>
                        <p className="mt-1 text-sm text-zinc-700">{item.description}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="cobertura" className="container-page pb-14">
          <div className="grid gap-6 md:grid-cols-2 md:items-stretch">
            <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-zinc-200">
              <SiteImage
                src={siteImages.coverage.src}
                alt={siteImages.coverage.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-brand-950/20" />
            </div>
            <div className="flex flex-col justify-center space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Zonas de cobertura</h2>
              <p className="text-sm leading-relaxed text-zinc-700">
                Atención presencial en {site.city} y alrededores, y modalidad online para pacientes de otras ciudades.
              </p>
              <Link className="text-sm font-semibold text-brand-700 hover:text-brand-800" href="/zonas">
                Ver zonas y detalles →
              </Link>
              <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                <ul className="grid gap-2 text-sm text-zinc-700 sm:grid-cols-2">
                  {coverageAreas.slice(0, 8).map((z) => (
                    <li key={z} className="flex items-start gap-2">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-brand-600" />
                      {z}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="proceso" className="bg-zinc-50 py-14">
          <div className="container-page">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Proceso de trabajo</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                {
                  step: "Paso 1",
                  title: "Contacto inicial",
                  text: "Completás el formulario o escribís por WhatsApp para contarnos tu consulta.",
                },
                {
                  step: "Paso 2",
                  title: "Orientación y propuesta",
                  text: "Definimos modalidad, frecuencia sugerida y próximos pasos para comenzar.",
                },
                {
                  step: "Paso 3",
                  title: "Inicio del proceso",
                  text: "Comenzás tus sesiones con seguimiento profesional y objetivos de trabajo claros.",
                },
              ].map((item, index) => (
                <article key={item.title} className="image-card bg-white">
                  <div className="relative h-40 overflow-hidden">
                    <SiteImage
                      src={siteImages.process[index].src}
                      alt={siteImages.process[index].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{item.step}</p>
                    <h3 className="mt-2 font-semibold text-zinc-950">{item.title}</h3>
                    <p className="mt-2 text-sm text-zinc-700">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonios" className="container-page pb-14">
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-zinc-200">
            <SiteImage
              src={siteImages.testimonials.src}
              alt={siteImages.testimonials.alt}
              fill
              sizes="100vw"
              className="object-cover object-center opacity-25"
            />
            <div className="relative z-10 p-2 md:p-4">
              <TestimonialsCarousel />
            </div>
          </div>
        </section>

        <section id="contacto" className="container-page pb-16">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <div className="mb-6 space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Solicitá tu primera entrevista</h2>
                <p className="text-sm text-zinc-700">Completá el formulario y te responderemos a la brevedad para coordinar.</p>
              </div>
              <QuoteForm />
            </div>
            <div className="relative min-h-[520px] overflow-hidden rounded-3xl border border-zinc-200 shadow-sm">
              <SiteImage
                src={siteImages.contact.src}
                alt={siteImages.contact.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-lg font-semibold">Atención profesional y humana</p>
                <p className="mt-2 text-sm text-zinc-100">
                  Un espacio seguro para iniciar tu proceso terapéutico con {site.name}.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CTAWhatsApp />
    </>
  );
}
