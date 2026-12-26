import { NextResponse, type NextRequest } from "next/server";
import { contactRequestSchema, fieldErrors } from "@/lib/contact-schema";
import { deliverContact } from "@/server/deliver";
import { rateLimit } from "@/server/rate-limit";

const MAX_BODY_BYTES = 8_000;
const WINDOW_MS = 10 * 60 * 1000;

function reply(status: number, body: Record<string, unknown>, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

/** Защита от CSRF: только запросы со своей страницы. */
function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (!origin || !host || (fetchSite && fetchSite !== "same-origin")) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Читает тело с ограничением размера, не доверяя Content-Length. */
async function readBody(request: NextRequest): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return reply(403, { code: "forbidden" });
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return reply(415, { code: "invalid" });
  }

  // X-Forwarded-For достоверен только за доверенным прокси, поэтому есть и общий лимит.
  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 64) ||
    "unknown";
  for (const [key, limit] of [[`ip:${ip}`, 5], ["global", 60]] as const) {
    const result = rateLimit(key, limit, WINDOW_MS);
    if (!result.ok) return reply(429, { code: "rate_limited" }, { "Retry-After": String(result.retryAfter) });
  }

  try {
    const raw = await readBody(request);
    if (raw === null) return reply(413, { code: "invalid" });

    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch {
      return reply(400, { code: "invalid" });
    }

    const parsed = contactRequestSchema.safeParse(json);
    if (!parsed.success) return reply(422, { code: "invalid", errors: fieldErrors(parsed.error) });

    const { website, elapsedMs, ...data } = parsed.data;
    if (website !== "" || elapsedMs < 2500) return reply(400, { code: "spam" });

    const result = await deliverContact(data);
    if (result === "not_configured") return reply(503, { code: "not_configured" });
    if (result === "failed") return reply(502, { code: "failed" });
    return reply(200, { code: "sent" });
  } catch {
    console.error("[contact] unexpected error");
    return reply(500, { code: "failed" });
  }
}
