import { site } from "./site";

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export function getWhatsAppUrl(message?: string) {
  if (site.whatsappLink) {
    return site.whatsappLink;
  }

  const phone = digitsOnly(site.whatsapp || site.phone);
  if (!phone) return "#contato";

  const base = `https://wa.me/55${phone.replace(/^55/, "")}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_ORCAMENTO_URL = getWhatsAppUrl(
  "Olá! Gostaria de solicitar um orçamento com a Fábrica do Adesivo CWB."
);

export const WHATSAPP_URL = getWhatsAppUrl();

export function getInstagramUrl() {
  if (!site.instagramHandle) return "";
  const handle = site.instagramHandle.replace(/^@/, "");
  return `https://www.instagram.com/${handle}/`;
}

export const hasWhatsApp = Boolean(site.whatsappLink || digitsOnly(site.whatsapp || site.phone));
export const hasAddress = Boolean(site.address);
export const hasInstagram = Boolean(site.instagramHandle);
export const hasHours = Boolean(site.hours);
export const hasEmail = Boolean(site.email);
export const hasMapsEmbed = Boolean(site.mapsEmbedUrl);
