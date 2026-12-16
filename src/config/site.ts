export const siteConfig = {
  name: "TWIN BIRD",
  descriptor: "Beauty Studio & Professional Academy",
  tagline: "Discover Your Beauty. Build Your Confidence.",
  location: "Dharmapuri, Tamil Nadu",
  demoLabel: "Concept demo · Sample content awaiting client confirmation",
};

export const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(
  /\D/g,
  "",
);

export function createWhatsAppUrl(message: string, number = whatsappNumber): string | null {
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function appointmentWhatsAppMessage(input: {
  name: string;
  service: string;
  date: string;
  time: string;
}) {
  return `Hello Twin Bird, I would like to enquire about booking ${input.service} on ${input.date} at ${input.time}. My name is ${input.name}.`;
}

export function courseWhatsAppMessage(input: { name: string; course: string; mobile: string }) {
  return `Hello Twin Bird, I am interested in joining ${input.course}. My name is ${input.name} and my contact number is ${input.mobile}. Please share the course details.`;
}
