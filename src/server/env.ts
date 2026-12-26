import "server-only";

export function getSiteUrl(): string {
  const raw =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    "http://localhost:3000";
  try {
    return new URL(raw).origin;
  } catch {
    return "http://localhost:3000";
  }
}

/** Ссылка wa.me или null, если номер не задан или задан неверно. */
export function getWhatsAppUrl(message: string): string | null {
  const digits = (process.env.WHATSAPP_NUMBER ?? "").replace(/[\s()+-]/g, "");
  if (!/^\d{8,15}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getContactWebhook(): { url: string; secret?: string } | null {
  const raw = process.env.CONTACT_WEBHOOK_URL;
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    return { url: url.href, secret: process.env.CONTACT_WEBHOOK_SECRET || undefined };
  } catch {
    return null;
  }
}
