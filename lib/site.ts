export const site = {
  name: "Lic. Paula Fernandez",
  city: "Villa Carlos Paz",
  region: "Córdoba",
  country: "Argentina",
  whatsappPhoneE164: "5493510000000",
  contactEmail: "contacto@paulafernandezpsi.com",
  hours: "Lun a Vie · 9:00 a 19:00",
  profession: "Psicóloga clínica",
  license: "MP 12345",
  locationLabel: "Atención presencial y online"
} as const;

export const coverageAreas: string[] = [
  "Villa Carlos Paz",
  "Córdoba Capital",
  "Tanti",
  "Cosquín",
  "Bialet Massé",
  "San Antonio de Arredondo",
  "Atención online en todo el país"
];

export const services: { title: string; description: string }[] = [
  {
    title: "Terapia individual para adultos",
    description: "Acompañamiento profesional para ansiedad, estrés, duelos, autoestima y procesos de cambio."
  },
  {
    title: "Terapia para adolescentes",
    description: "Espacio de escucha y orientación para conflictos emocionales, familiares y escolares."
  },
  {
    title: "Orientación a familias",
    description: "Herramientas para mejorar la comunicación, los límites y la convivencia en el hogar."
  }
];

export const therapyModalities: { title: string; description: string }[] = [
  {
    title: "Sesiones presenciales",
    description: "Atención en consultorio en Villa Carlos Paz, con turnos coordinados previamente."
  },
  {
    title: "Sesiones online",
    description: "Videollamadas seguras para que puedas sostener tu proceso desde cualquier lugar."
  },
  {
    title: "Proceso breve focalizado",
    description: "Intervenciones orientadas a objetivos concretos cuando necesitás resolver una situación puntual."
  }
];

export const differentiators: { title: string; description: string }[] = [
  {
    title: "Atención profesional y ética",
    description: "Espacio confidencial, cuidado y adaptado a tu momento vital."
  },
  {
    title: "Turnos ágiles",
    description: "Primera respuesta rápida por WhatsApp o formulario de contacto."
  },
  {
    title: "Enfoque personalizado",
    description: "Cada proceso terapéutico se diseña según tus necesidades y objetivos."
  },
  {
    title: "Modalidad flexible",
    description: "Podés elegir entre sesiones presenciales u online."
  }
];
