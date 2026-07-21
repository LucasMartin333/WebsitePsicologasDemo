type ImageCrop = {
  width?: number;
  height?: number;
};

export function unsplashUrl(photoId: string, { width = 1200, height }: ImageCrop = {}) {
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    w: String(width),
    q: "80",
  });

  if (height) params.set("h", String(height));

  return `https://images.unsplash.com/${photoId}?${params.toString()}`;
}

export const siteImages = {
  hero: {
    src: unsplashUrl("photo-1758273240631-59d44c8f5b66", { width: 1920, height: 1080 }),
    alt: "Psicóloga escuchando a una paciente en consultorio profesional",
  },
  heroAccent: {
    src: unsplashUrl("photo-1746173098875-3b56381b09b3", { width: 900, height: 1100 }),
    alt: "Sala de espera moderna y acogedora de consultorio psicológico",
  },
  services: [
    {
      src: unsplashUrl("photo-1714976694810-85add1a29c96", { width: 800, height: 520 }),
      alt: "Sesión de terapia individual en consultorio",
    },
    {
      src: unsplashUrl("photo-1600427652630-f97cc4db10cd", { width: 800, height: 520 }),
      alt: "Acompañamiento terapéutico en un espacio de confianza",
    },
    {
      src: unsplashUrl("photo-1573496130407-57329f01f769", { width: 800, height: 520 }),
      alt: "Orientación y diálogo en contexto familiar",
    },
  ],
  modalities: [
    {
      src: unsplashUrl("photo-1464029902023-f42eba355bde", { width: 800, height: 520 }),
      alt: "Consultorio presencial con sillón y ambiente cálido",
    },
    {
      src: unsplashUrl("photo-1606738132449-e3590ddb6793", { width: 800, height: 520 }),
      alt: "Sesión online desde un espacio profesional",
    },
    {
      src: unsplashUrl("photo-1483691278019-cb7253bee49f", { width: 800, height: 520 }),
      alt: "Proceso terapéutico focalizado en bienestar emocional",
    },
  ],
  differentiators: {
    src: unsplashUrl("photo-1546387903-6d82d96ccca6", { width: 1000, height: 1200 }),
    alt: "Detalle de consultorio con plantas y ambiente sereno",
  },
  coverage: {
    src: unsplashUrl("photo-1541533260371-b8fc9b596d84", { width: 1000, height: 700 }),
    alt: "Espacio de consultorio con luz natural y ambiente tranquilo",
  },
  process: [
    {
      src: unsplashUrl("photo-1620148222862-b95cf7405a7b", { width: 600, height: 400 }),
      alt: "Primer contacto y orientación inicial",
    },
    {
      src: unsplashUrl("photo-1714976694867-bc0e012fab70", { width: 600, height: 400 }),
      alt: "Entrevista terapéutica con escucha profesional",
    },
    {
      src: unsplashUrl("photo-1506126613408-eca07ce68773", { width: 600, height: 400 }),
      alt: "Inicio del proceso de bienestar emocional",
    },
  ],
  testimonials: {
    src: unsplashUrl("photo-1493836512294-502baa1986e2", { width: 1400, height: 600 }),
    alt: "Momento de contención emocional en terapia",
  },
  contact: {
    src: unsplashUrl("photo-1586752002496-cd05ccef47f3", { width: 900, height: 1100 }),
    alt: "Profesional en consultorio listo para atender",
  },
  pages: {
    servicios: {
      src: unsplashUrl("photo-1714976694810-85add1a29c96", { width: 1600, height: 500 }),
      alt: "Servicios de psicología profesional",
    },
    contacto: {
      src: unsplashUrl("photo-1758273240631-59d44c8f5b66", { width: 1600, height: 500 }),
      alt: "Contacto con psicóloga profesional",
    },
    zonas: {
      src: unsplashUrl("photo-1746173098875-3b56381b09b3", { width: 1600, height: 500 }),
      alt: "Consultorio y zonas de atención",
    },
    cotizacion: {
      src: unsplashUrl("photo-1600427652630-f97cc4db10cd", { width: 1600, height: 500 }),
      alt: "Solicitar primera entrevista psicológica",
    },
  },
} as const;
