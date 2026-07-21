import Link from "next/link";
import { CheckCircle2, Clock3, HeartHandshake, MapPin, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTAWhatsApp } from "@/components/CTAWhatsApp";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { QuoteForm } from "@/components/QuoteForm";
import { coverageAreas, differentiators, services, site, therapyModalities } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden border-b border-zinc-200">
          <div className="container-page grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-20">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-700">
                <MapPin className="h-3.5 w-3.5" />
                {site.city}, {site.region}
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 md:text-5xl">
                Espacio terapéutico profesional para tu bienestar emocional
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-700">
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
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-50"
                >
                  Ver servicios
                </Link>
              </div>

              <div className="mt-10 grid gap-3 text-sm text-zinc-700 sm:grid-cols-3">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 text-brand-700" />
                  <span>Confidencialidad</span>
                </div>
                <div className="flex items-start gap-2">
                  <HeartHandshake className="mt-0.5 h-4 w-4 text-brand-700" />
                  <span>Acompañamiento humano</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock3 className="mt-0.5 h-4 w-4 text-brand-700" />
                  <span>Turnos ágiles</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-8">
              <div className="text-sm font-semibold text-zinc-900">Primera consulta</div>
              <div className="mt-4 grid gap-4">
                <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                  <div className="font-semibold text-zinc-950">{site.profession}</div>
                  <div className="mt-1 text-sm text-zinc-700">{site.license}</div>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white p-5">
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
        </section>

        <section id="servicios" className="container-page py-14">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Servicios terapéuticos</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-700">
              Intervenciones psicológicas basadas en escucha activa, objetivos claros y seguimiento profesional.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className="rounded-2xl border border-zinc-200 bg-white p-6">
                <h3 className="font-semibold text-zinc-950">{s.title}</h3>
                <p className="mt-2 text-sm text-zinc-700">{s.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="modalidades" className="container-page pb-14">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Modalidades de atención</h2>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {therapyModalities.map((modality) => (
              <article key={modality.title} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
                <h3 className="font-semibold text-zinc-950">{modality.title}</h3>
                <p className="mt-2 text-sm text-zinc-700">{modality.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="beneficios" className="container-page pb-14">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Diferenciales</h2>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {differentiators.map((item) => (
              <article key={item.title} className="rounded-2xl border border-zinc-200 bg-white p-6">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-brand-700" />
                  <div>
                    <h3 className="font-semibold text-zinc-950">{item.title}</h3>
                    <p className="mt-1 text-sm text-zinc-700">{item.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="cobertura" className="container-page pb-14">
          <div className="grid gap-6 md:grid-cols-2 md:items-start">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Zonas de cobertura</h2>
              <p className="text-sm leading-relaxed text-zinc-700">
                Atención presencial en {site.city} y alrededores, y modalidad online para pacientes de otras ciudades.
              </p>
              <Link className="text-sm font-semibold text-brand-700 hover:text-brand-800" href="/zonas">
                Ver zonas y detalles →
              </Link>
            </div>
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
        </section>

        <section id="proceso" className="container-page pb-14">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Proceso de trabajo</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-zinc-200 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Paso 1</p>
              <h3 className="mt-2 font-semibold text-zinc-950">Contacto inicial</h3>
              <p className="mt-2 text-sm text-zinc-700">Completás el formulario o escribís por WhatsApp para contarnos tu consulta.</p>
            </article>
            <article className="rounded-2xl border border-zinc-200 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Paso 2</p>
              <h3 className="mt-2 font-semibold text-zinc-950">Orientación y propuesta</h3>
              <p className="mt-2 text-sm text-zinc-700">Definimos modalidad, frecuencia sugerida y próximos pasos para comenzar.</p>
            </article>
            <article className="rounded-2xl border border-zinc-200 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Paso 3</p>
              <h3 className="mt-2 font-semibold text-zinc-950">Inicio del proceso</h3>
              <p className="mt-2 text-sm text-zinc-700">Comenzás tus sesiones con seguimiento profesional y objetivos de trabajo claros.</p>
            </article>
          </div>
        </section>

        <section id="testimonios" className="container-page pb-14">
          <TestimonialsCarousel />
        </section>

        <section id="contacto" className="container-page pb-16">
          <div className="mb-6 space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Solicitá tu primera entrevista</h2>
            <p className="text-sm text-zinc-700">Completá el formulario y te responderemos a la brevedad para coordinar.</p>
          </div>
          <QuoteForm />
        </section>
      </main>
      <Footer />
      <CTAWhatsApp />
    </>
  );
}
