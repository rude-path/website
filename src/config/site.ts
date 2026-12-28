/** Единое место для имени, ссылок и навигации. Секреты и номера — в переменных окружения. */
export const site = {
  name: "rude",
  /** Адрес опубликованного сайта; переменная SITE_URL имеет приоритет. */
  url: "https://mywebsite.thepathofrudeness.workers.dev",
  role: "Web Developer",
  title: "rude — Web Developer: лендинги и сайты-визитки",
  description:
    "Портфолио веб-разработчика rude: разработка лендингов и сайтов-визиток на Next.js. Аккуратный дизайн, адаптивность, быстрая загрузка.",
  locale: "ru_RU",
  whatsappMessage: "Здравствуйте, rude! Хочу обсудить разработку сайта.",
  nav: [
    { id: "about", label: "Обо мне" },
    { id: "services", label: "Услуги" },
    { id: "projects", label: "Проекты" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Контакты" },
  ],
} as const;
