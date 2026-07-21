import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Psicóloga en ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description:
    `${site.profession} en ${site.city}, ${site.region}. Atención presencial y online para adultos y adolescentes. Solicitá tu primera entrevista por WhatsApp o formulario.`,
  metadataBase: new URL("https://paulafernandezpsi.com"),
  openGraph: {
    title: `${site.name} | Psicóloga en ${site.city}`,
    description:
      `${site.profession} en ${site.city}, ${site.region}. Atención presencial y online para adultos y adolescentes.`,
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Psychologist",
              name: site.name,
              description: site.profession,
              areaServed: `${site.city}, ${site.region}, ${site.country}`,
              address: {
                "@type": "PostalAddress",
                addressLocality: site.city,
                addressRegion: site.region,
                addressCountry: site.country,
              },
              email: site.contactEmail,
              availableLanguage: ["es"],
              openingHours: "Mo-Fr 09:00-19:00",
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
