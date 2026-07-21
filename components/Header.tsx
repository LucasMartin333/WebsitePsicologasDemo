import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { site } from "@/lib/site";

const nav = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#modalidades", label: "Modalidades" },
  { href: "/#beneficios", label: "Diferenciales" },
  { href: "/#contacto", label: "Contacto" }
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 text-white">
            P
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-700 hover:text-zinc-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#contacto"
          className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-900"
        >
          <PhoneCall className="h-4 w-4" />
          Solicitar turno
        </Link>
      </div>
    </header>
  );
}
