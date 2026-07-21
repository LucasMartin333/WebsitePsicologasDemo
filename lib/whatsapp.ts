export function buildWhatsAppMessage(data: {
  name: string;
  phone?: string;
  email?: string;
  service: string;
  modality?: string;
  notes?: string;
}) {
  const lines = [
    "Hola, quiero consultar por un turno de psicología.",
    "",
    `Nombre: ${data.name}`,
    data.phone ? `Teléfono: ${data.phone}` : null,
    data.email ? `Email: ${data.email}` : null,
    `Motivo o tipo de consulta: ${data.service}`,
    data.modality ? `Modalidad preferida: ${data.modality}` : null,
    data.notes ? `Mensaje: ${data.notes}` : null
  ].filter(Boolean);

  return lines.join("\n");
}

export function buildWhatsAppUrl(phoneE164: string, message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${phoneE164}?text=${text}`;
}
