# rude — портфолио веб-разработчика

Тестовое портфолио (русский язык, светлая и тёмная темы) и демо-сайт косметолога-эстетиста по адресу `/projects/cosmetologist`. Весь контент демонстрационный.

**Стек:** Next.js (App Router), React, TypeScript (strict), Tailwind CSS, Motion, Lucide, Zod.

## Запуск

Нужен Node.js 20.9 или новее.

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

Проверки: `npm run typecheck`, `npm run lint`, `npm run build`. Сквозная проверка запущенного сайта (без `CONTACT_WEBHOOK_URL`): `npm i --no-save playwright && npx playwright install chromium && npm run verify`.

## Переменные окружения

| Переменная | Назначение |
|---|---|
| `SITE_URL` | Адрес сайта для canonical, sitemap и Open Graph. По умолчанию `url` из `src/config/site.ts` |
| `WHATSAPP_NUMBER` | Номер (только цифры, с кодом страны). По умолчанию `whatsappNumber` из `src/config/site.ts` |
| `RESEND_API_KEY` | Секрет: API-ключ [Resend](https://resend.com) для отправки заявок на почту |
| `CONTACT_EMAIL` | Секрет: куда слать заявки. Без своего домена в Resend — только адрес вашего аккаунта |
| `CONTACT_WEBHOOK_URL` | HTTPS-адрес для заявок. Без него форма отвечает, что отправка не подключена |
| `CONTACT_WEBHOOK_SECRET` | Необязательный Bearer-токен для webhook |

Значения читаются на сервере и не попадают в клиентский код.

Webhook получает JSON `{ name, contact, message, sentAt }` и должен вернуть 2xx. Другой API подключается в `src/server/deliver.ts`. Получатель обязан экранировать эти поля, если выводит их в HTML.

## Где менять содержимое

- `src/config/site.ts` — имя, навигация, SEO-тексты, сообщение для WhatsApp
- `src/content/` — тексты портфолио и демо-сайта
- `src/data/projects.ts` — список проектов
- `src/styles/globals.css` — дизайн-токены обеих тем

## Безопасность: что сделано

- CSP с nonce (`src/proxy.ts`), заголовки безопасности (`next.config.ts`)
- Zod-валидация на клиенте и сервере, ограничение размера тела запроса
- CSRF: проверка `Origin` и `Sec-Fetch-Site`, только `application/json`
- XSS: пользовательский ввод не вставляется как HTML
- Антиспам: скрытое поле и минимальное время заполнения
- Rate limit: 5 запросов с IP и 60 всего за 10 минут
- Внешние ссылки с `noopener noreferrer`; ошибки без внутренних деталей

### Ограничения

- Rate limit хранится в памяти процесса. На serverless или нескольких инстансах нужен общий store (Redis и т. п.).
- IP берётся из `X-Forwarded-For` и достоверен только за доверенным прокси.
- Антиспам базовый и обходится целенаправленным ботом; для серьёзной защиты нужна CAPTCHA или аналог.
- CSP допускает `'unsafe-inline'` для стилей (нужно анимациям).
- Из-за nonce страницы рендерятся на каждый запрос, без статического кеша.

## Публикация

**Vercel:** импортируйте репозиторий, задайте переменные окружения, нажмите Deploy.

**Cloudflare Workers** (через [OpenNext](https://opennext.js.org/cloudflare); поддержка `proxy.ts` там экспериментальная). Импортируйте репозиторий в Workers & Pages, имя Worker — `rude-portfolio`, build command `npm run cf:build`, deploy command `npx wrangler deploy`. Переменные окружения задаются в Settings → Variables and Secrets.

**Свой сервер:** `npm ci && npm run build && npm start` за reverse-proxy с HTTPS, который сам выставляет `X-Forwarded-For`. GitHub Pages не подходит: нужен Node.js-сервер.

## Фотографии

Стоковые снимки с [Unsplash](https://unsplash.com/license) скачиваются в `public/images/demo` перед `npm run dev` и `npm run build` (список — в `scripts/fetch-images.mjs`). Они уже лежат в репозитории. Они не показывают работы реального специалиста.
