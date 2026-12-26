"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contactSchema, fieldErrors, type ContactField, type FieldErrors } from "@/lib/contact-schema";

type Status = { kind: "idle" | "loading" } | { kind: "success" | "error"; text: string };

const messages: Record<string, string> = {
  invalid: "Проверьте заполнение полей.",
  spam: "Отправка отклонена защитой от спама. Подождите пару секунд и попробуйте снова.",
  rate_limited: "Слишком много попыток. Повторите через несколько минут.",
  not_configured: "Отправка пока не подключена, поэтому сообщение не отправлено. Текст сохранён в форме.",
  forbidden: "Запрос отклонён. Обновите страницу и попробуйте снова.",
  failed: "Не удалось отправить сообщение. Попробуйте позже.",
};

const fields: { name: ContactField; label: string; placeholder: string; autoComplete: string; max: number }[] = [
  { name: "name", label: "Имя", placeholder: "Как к вам обращаться", autoComplete: "name", max: 60 },
  { name: "contact", label: "Email или телефон", placeholder: "you@example.com", autoComplete: "email", max: 120 },
  { name: "message", label: "Сообщение", placeholder: "Какой сайт нужен?", autoComplete: "off", max: 1500 },
];

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const mountedAt = useRef(0);
  const sending = useRef(false);

  useEffect(() => { mountedAt.current = Date.now(); }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? ""),
      contact: String(data.get("contact") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next = fieldErrors(parsed.error);
      setErrors(next);
      setStatus({ kind: "error", text: messages.invalid! });
      const first = fields.find((f) => next[f.name]);
      if (first) form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus({ kind: "loading" });
    sending.current = true;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website: String(data.get("website") ?? ""), elapsedMs: Date.now() - mountedAt.current }),
        signal: AbortSignal.timeout(12000),
      });
      const body = (await response.json().catch(() => ({}))) as { code?: string; errors?: FieldErrors };
      if (response.ok && body.code === "sent") {
        form.reset();
        setStatus({ kind: "success", text: "Сообщение отправлено. Спасибо!" });
      } else {
        setErrors(body.errors ?? {});
        setStatus({ kind: "error", text: messages[body.code ?? "failed"] ?? messages.failed! });
      }
    } catch {
      setStatus({ kind: "error", text: "Нет связи с сервером. Проверьте интернет и повторите." });
    } finally {
      sending.current = false;
    }
  }

  const loading = status.kind === "loading";

  return (
    // method="post": если JS не загрузился, данные не попадут в адресную строку.
    <form onSubmit={submit} method="post" noValidate className="card space-y-5 p-6 sm:p-8">
      {fields.map((field) => {
        const error = errors[field.name];
        const props = {
          id: `f-${field.name}`,
          name: field.name,
          required: true,
          maxLength: field.max,
          placeholder: field.placeholder,
          autoComplete: field.autoComplete,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `e-${field.name}` : undefined,
          className: "field",
        };
        return (
          <div key={field.name}>
            <label htmlFor={props.id} className="mb-2 block font-medium">{field.label}</label>
            {field.name === "message" ? <textarea {...props} rows={5} /> : <input {...props} type="text" />}
            {error && <p id={`e-${field.name}`} className="mt-1.5 text-sm text-danger">{error}</p>}
          </div>
        );
      })}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>Не заполняйте это поле<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" disabled={loading} className="btn btn-primary w-full disabled:opacity-60">
        {loading ? <LoaderCircle aria-hidden className="size-5 animate-spin" /> : <Send aria-hidden className="size-4" />}
        {loading ? "Отправляем…" : "Отправить"}
      </button>
      <div role="status">
        {(status.kind === "success" || status.kind === "error") && (
          <p className={`flex gap-3 rounded-2xl border border-current p-4 text-sm ${status.kind === "error" ? "text-danger" : "text-accent"}`}>
            {status.kind === "error" ? <CircleAlert aria-hidden className="size-5 shrink-0" /> : <CircleCheck aria-hidden className="size-5 shrink-0" />}
            {status.text}
          </p>
        )}
      </div>
    </form>
  );
}
