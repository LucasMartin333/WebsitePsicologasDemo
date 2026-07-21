"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Paciente adulta",
    text: "Desde la primera sesión me sentí escuchada. El proceso me ayudó a ordenar mis emociones y tomar decisiones."
  },
  {
    name: "Madre de adolescente",
    text: "Recibimos orientación clara y contención profesional. Mejoró mucho la comunicación en casa."
  },
  {
    name: "Paciente online",
    text: "La modalidad virtual fue muy cómoda. Pude sostener mis sesiones con continuidad y confianza."
  }
] as const;

export function TestimonialsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white/95 p-6 backdrop-blur">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="text-sm font-semibold text-zinc-900">Testimonios</div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 text-zinc-900 disabled:opacity-40"
            aria-label="Anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 text-zinc-900 disabled:opacity-40"
            aria-label="Siguiente"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {testimonials.map((t, idx) => (
            <div key={idx} className="min-w-0 flex-[0_0_100%] pr-4 md:flex-[0_0_50%]">
              <div className="h-full rounded-2xl bg-zinc-50 p-5">
                <Quote className="h-5 w-5 text-brand-700" />
                <p className="mt-3 text-sm leading-relaxed text-zinc-700">{t.text}</p>
                <div className="mt-4 text-xs font-semibold text-zinc-900">{t.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
