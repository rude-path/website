// Сквозная проверка запущенного сайта. Нужен Playwright: npm i --no-save playwright
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3000";
mkdirSync("report/shots", { recursive: true });
let failed = 0;
const check = (name, ok, extra = "") => {
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name} ${extra}`);
};

const valid = { name: "Тест", contact: "test@example.com", message: "Проверочное сообщение формы", website: "", elapsedMs: 5000 };
const post = (body, headers = {}) =>
  fetch(`${base}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: base, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
const ip = (n) => ({ "X-Forwarded-For": `10.0.0.${n}` });

check("api: чужой Origin -> 403", (await post(valid, { Origin: "https://evil.example", ...ip(1) })).status === 403);
check("api: text/plain -> 415", (await post(valid, { "Content-Type": "text/plain", ...ip(2) })).status === 415);
check("api: битый JSON -> 400", (await post("{", ip(3))).status === 400);
check("api: большое тело -> 413", (await post({ ...valid, message: "а".repeat(9000) }, ip(4))).status === 413);
check("api: невалидные поля -> 422", (await post({ ...valid, contact: "abc" }, ip(5))).status === 422);
check("api: honeypot -> 400", (await post({ ...valid, website: "x" }, ip(6))).status === 400);
check("api: без webhook -> 503", (await post(valid, ip(7))).status === 503);
const codes = [];
for (let i = 0; i < 7; i++) codes.push((await post(valid, ip(8))).status);
check("api: rate limit -> 429", codes.at(-1) === 429, codes.join(","));

const page1 = await fetch(base);
for (const h of ["content-security-policy", "x-content-type-options", "x-frame-options", "referrer-policy", "strict-transport-security"]) {
  check(`header ${h}`, page1.headers.has(h));
}
for (const path of ["/sitemap.xml", "/robots.txt", "/opengraph-image", "/icon.svg"]) {
  check(`GET ${path}`, (await fetch(base + path)).ok);
}

const browser = await chromium.launch();
const sizes = { mobile: [390, 844], tablet: [820, 1180], desktop: [1440, 900], wide: [2560, 1200] };

for (const [size, [width, height]] of Object.entries(sizes)) {
  for (const scheme of ["light", "dark"]) {
    for (const [slug, path] of [["home", "/"], ["demo", "/projects/cosmetologist"]]) {
      if (slug === "demo" && scheme === "dark") continue;
      const context = await browser.newContext({ viewport: { width, height }, colorScheme: scheme });
      const page = await context.newPage();
      const errors = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(base + path, { waitUntil: "networkidle" });
      const total = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < total; y += 400) {
        await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y);
        await page.waitForTimeout(80);
      }
      await page.waitForLoadState("networkidle");
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(900);
      const id = `${slug}-${size}-${scheme}`;
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      check(`${id}: нет горизонтальной прокрутки`, overflow <= 0, String(overflow));
      check(`${id}: нет ошибок консоли`, errors.length === 0, errors.join(" | ").slice(0, 600));
      const broken = await page.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).length);
      check(`${id}: изображения загружены`, broken === 0, String(broken));
      if (size === "mobile" || size === "desktop") {
        await page.screenshot({ path: `report/shots/${id}.jpg`, fullPage: true, type: "jpeg", quality: 70, scale: "css" });
      }
      await context.close();
    }
  }
}

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: "dark" });
const page = await context.newPage();
await page.goto(base, { waitUntil: "networkidle" });
const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
check("тема: системная тёмная", (await theme()) === "dark");
await page.getByRole("switch").click();
await page.waitForTimeout(600);
check("тема: переключение", (await theme()) === "light");
await page.reload({ waitUntil: "networkidle" });
check("тема: сохраняется", (await theme()) === "light");

await page.getByRole("button", { name: "Открыть меню" }).click();
check("меню открывается", await page.locator("#mobile-nav").isVisible());
await page.keyboard.press("Escape");
check("меню закрывается по Escape", (await page.locator("#mobile-nav").count()) === 0);

const question = page.getByRole("button", { name: "Сколько стоит сайт?" });
await question.click();
check("FAQ открывается", (await question.getAttribute("aria-expanded")) === "true");

await page.getByRole("button", { name: "Отправить" }).click();
check("форма: ошибки полей", (await page.locator('[aria-invalid="true"]').count()) === 3);
await page.getByLabel("Имя").fill("Тест");
await page.getByLabel("Email или телефон").fill("+7 700 000 00 00");
await page.getByLabel("Сообщение").fill("Нужен сайт-визитка, это проверка.");
await page.waitForTimeout(2700);
await page.getByRole("button", { name: "Отправить" }).click();
const status = page.locator("#contact [role=status]");
await status.getByText("не подключена").waitFor({ timeout: 8000 }).catch(() => {});
check("форма: честный ответ без API", (await status.innerText()).includes("не подключена"));
await status.screenshot({ path: "report/shots/form-status.jpg", type: "jpeg" });

await page.goto(`${base}/projects/cosmetologist`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Увлажняющий уход" }).click();
check("демо: выбор услуги", await page.getByText("Выбрано:").isVisible());

await browser.close();
console.log(failed ? `\n${failed} проверок не прошло` : "\nВсе проверки пройдены");
process.exit(failed ? 1 : 0);
