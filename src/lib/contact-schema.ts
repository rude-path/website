import * as z from "zod";

// jitless: Zod не пытается использовать eval, который запрещён нашей CSP.
z.config({ jitless: true });

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;
// Управляющие символы, кроме перевода строки и табуляции.
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

export function isContact(value: string): boolean {
  if (EMAIL.test(value)) return true;
  const digits = value.replace(/\D/g, "").length;
  return PHONE.test(value) && digits >= 7 && digits <= 15;
}

export const contactSchema = z.strictObject({
  name: z
    .string()
    .trim()
    .min(2, "Укажите имя — минимум 2 символа")
    .max(60, "Имя слишком длинное")
    .regex(/^[\p{L}\p{M}' .-]+$/u, "В имени допустимы буквы, пробел, дефис и апостроф"),
  contact: z
    .string()
    .trim()
    .max(120, "Слишком длинное значение")
    .refine(isContact, "Введите email или номер телефона"),
  message: z
    .string()
    .trim()
    .min(10, "Напишите хотя бы 10 символов")
    .max(1500, "Не больше 1500 символов")
    .refine((v) => !CONTROL.test(v), "Сообщение содержит недопустимые символы"),
});

export const contactRequestSchema = contactSchema.extend({
  website: z.string().max(200), // honeypot: люди это поле не видят
  elapsedMs: z.number().int().nonnegative(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type FieldErrors = Partial<Record<ContactField, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const result: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (key === "name" || key === "contact" || key === "message") result[key] ??= issue.message;
  }
  return result;
}
