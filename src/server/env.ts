import "server-only";
import { site } from "@/config/site";

export function getSiteUrl(): string {
  try {
    return new URL(process.env.SITE_URL || site.url).origin;
  } catch {
    return site.url;
  }
}

/** Ссылка wa.me или null, если номер не задан или задан неверно. */
export function getWhatsAppUrl(message: string): string | null {
  const digits = (process.env.WHATSAPP_NUMBER || site.whatsappNumber).replace(/[\s()+-]/g, "");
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

/** Отправка заявок письмом через Resend. Оба значения задаются секретами на хостинге. */
export function getEmailConfig(): { apiKey: string; to: string } | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_EMAIL?.trim();
  return apiKey && to ? { apiKey, to } : null;
}
