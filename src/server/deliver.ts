import "server-only";
import type { ContactInput } from "@/lib/contact-schema";
import { getContactWebhook, getEmailConfig } from "./env";

export type DeliveryResult = "sent" | "not_configured" | "failed";

async function post(url: string, body: unknown, token?: string): Promise<DeliveryResult> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
      // Cloudflare Workers не поддерживает "error"; при "manual" редирект не выполняется и ok = false.
      redirect: "manual",
    });
    if (!response.ok) console.error(`[contact] delivery rejected: ${response.status}`);
    return response.ok ? "sent" : "failed";
  } catch {
    console.error("[contact] delivery failed");
    return "failed";
  }
}

/** Письмо через Resend, если он настроен, иначе webhook. */
export async function deliverContact(data: ContactInput): Promise<DeliveryResult> {
  const email = getEmailConfig();
  if (email) {
    return post(
      "https://api.resend.com/emails",
      {
        from: "Сайт rude <onboarding@resend.dev>",
        to: [email.to],
        subject: "Новая заявка с сайта",
        // Только простой текст: пользовательский ввод не интерпретируется как HTML.
        text: `Имя: ${data.name}\nКонтакт: ${data.contact}\n\n${data.message}`,
        ...(data.contact.includes("@") && { reply_to: data.contact }),
      },
      email.apiKey,
    );
  }

  const webhook = getContactWebhook();
  if (!webhook) return "not_configured";
  return post(webhook.url, { ...data, sentAt: new Date().toISOString() }, webhook.secret);
}
