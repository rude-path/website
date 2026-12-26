import "server-only";
import type { ContactInput } from "@/lib/contact-schema";
import { getContactWebhook } from "./env";

export type DeliveryResult = "sent" | "not_configured" | "failed";

/** Точка подключения реального API: замените тело функции или задайте CONTACT_WEBHOOK_URL. */
export async function deliverContact(data: ContactInput): Promise<DeliveryResult> {
  const webhook = getContactWebhook();
  if (!webhook) return "not_configured";

  try {
    const response = await fetch(webhook.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(webhook.secret && { Authorization: `Bearer ${webhook.secret}` }),
      },
      body: JSON.stringify({ ...data, sentAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    return response.ok ? "sent" : "failed";
  } catch {
    console.error("[contact] delivery failed");
    return "failed";
  }
}
