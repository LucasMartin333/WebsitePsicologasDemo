import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200">
      <div className="container-page grid gap-8 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <div className="text-lg font-semibold tracking-tight">{site.name}</div>
          <p className="text-sm text-zinc-600">
            {site.profession} en {site.city}, {site.region}. Espacio terapéutico profesional, humano y confidencial.
          </p>
          <p className="text-sm text-zinc-600">{site.hours}</p>
        </div>

        <div className="space-y-2 text-sm">
          <div className="font-semibold">Navegación</div>
          <div className="grid gap-2 text-zinc-700">
            <Link className="hover:text-zinc-950" href="/#servicios">
              Servicios
            </Link>
            <Link className="hover:text-zinc-950" href="/#modalidades">
              Modalidades
            </Link>
            <Link className="hover:text-zinc-950" href="/#cobertura">
              Cobertura
            </Link>
            <Link className="hover:text-zinc-950" href="/#contacto">
              Contacto
            </Link>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="font-semibold">Contacto</div>
          <div className="flex items-start gap-2 text-zinc-700">
            <MapPin className="mt-0.5 h-4 w-4" />
            <span>
              {site.city} · {site.region} · {site.country}
            </span>
          </div>
          <a className="flex items-center gap-2 text-zinc-700 hover:text-zinc-950" href={`mailto:${site.contactEmail}`}>
            <Mail className="h-4 w-4" />
            {site.contactEmail}
          </a>
        </div>
      </div>

      <div className="border-t border-zinc-200">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-zinc-600 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</div>
          <div>{site.license}</div>
        </div>
      </div>
    </footer>
  );
}
