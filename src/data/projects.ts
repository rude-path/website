export interface Project {
  slug: string;
  href: string;
  title: string;
  category: string;
  summary: string;
  features: readonly string[];
  image: { src: string; alt: string };
}

export const projects: readonly Project[] = [
  {
    slug: "cosmetologist",
    href: "/projects/cosmetologist",
    title: "Алина Вернер — эстетика ухода",
    category: "Сайт косметолога-эстетиста",
    summary:
      "Отдельная многосекционная страница в мягкой палитре: услуги, преимущества, галерея, FAQ и блок записи. Специалист вымышлен.",
    features: ["Своя палитра и шрифты", "Крупные фотографии", "Мобильная версия"],
    image: { src: "/images/demo/hero.jpg", alt: "Уходовая маска для лица в кабинете косметолога" },
  },
];
