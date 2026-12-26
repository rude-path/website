import { ArrowLeft, Flower2, Leaf, MessagesSquare, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingDemo } from "@/components/demo/booking-demo";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { benefits, contacts, demoFaq, gallery, specialist, treatments } from "@/content/cosmetologist";

const title = "Demo Project: косметолог-эстетист";
const description = "Демонстрационный сайт косметолога-эстетиста. Специалист и услуги вымышлены.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects/cosmetologist" },
  openGraph: { title, description, images: ["/images/demo/hero.jpg"] },
};

const nav = [["about", "О специалисте"], ["services", "Услуги"], ["gallery", "Галерея"], ["faq", "Вопросы"], ["booking", "Запись"]] as const;
const icons = [Flower2, MessagesSquare, Leaf];
const h2 = "font-serif text-4xl leading-[1.05] sm:text-6xl";
const wrap = "container-x py-20 sm:py-28";

export default function CosmetologistDemo() {
  return (
    <div className="demo min-h-screen">
      <div className="bg-[#3f2a2e] text-sm text-[#f8ece8]">
        <div className="container-x flex flex-wrap items-center justify-between gap-2 py-2.5">
          <Link href="/#projects" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
            <ArrowLeft aria-hidden className="size-4" /> Портфолио rude
          </Link>
          <span>Demo Project · всё вымышлено</span>
        </div>
      </div>

      <header className="container-x flex flex-wrap items-center justify-between gap-4 py-6">
        <a href="#main" className="font-serif text-3xl">{specialist.name}</a>
        <nav aria-label="Разделы демо-сайта">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {nav.map(([id, label]) => <li key={id}><a href={`#${id}`} className="py-1 hover:underline">{label}</a></li>)}
          </ul>
        </nav>
      </header>

      <main id="main">
        <section className="container-x grid items-center gap-10 pb-16 lg:grid-cols-2">
          <div className="lg:pr-10">
            <p className="text-sm tracking-[0.25em] text-[#8a5a5c] uppercase">{specialist.role}</p>
            <h1 className="mt-5 font-serif text-[clamp(3.75rem,11vw,8rem)] leading-[0.9]">{specialist.name}</h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-[#6d585a]">{specialist.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#booking" className="btn demo-primary">Записаться</a>
              <a href="#services" className="btn border border-[#cfb4ac]">Смотреть услуги</a>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
            <Image src="/images/demo/hero.jpg" alt="Уходовая маска для лица в кабинете косметолога" fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
        </section>

        <section id="about" className="bg-[#efe2de]">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:items-center`}>
            <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src="/images/demo/about.jpg" alt="Процедура ухода за лицом с кистью" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </Reveal>
            <Reveal>
              <h2 className={h2}>Уход начинается с разговора</h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#6d585a]">
                {specialist.about.map((p) => <p key={p}>{p}</p>)}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="services" className={wrap}>
          <h2 className={h2}>Услуги</h2>
          <p className="mt-4 text-[#6d585a]">Примерный перечень. Длительность указана для демонстрации.</p>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {treatments.map((t) => (
              <li key={t.title} className="border-t border-[#d9c3bd]">
                <Reveal className="py-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl sm:text-3xl">{t.title}</h3>
                    <span className="shrink-0 text-sm text-[#8a5a5c]">{t.time}</span>
                  </div>
                  <p className="mt-2 text-[#6d585a]">{t.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="benefits-title" className="bg-[#dfe3da]">
          <div className={wrap}>
            <h2 id="benefits-title" className={h2}>Почему здесь спокойно</h2>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {benefits.map((b, i) => {
                const Icon = icons[i] ?? Sparkles;
                return (
                  <Reveal key={b.title} delay={i * 0.1} className="h-full">
                    <article className="h-full rounded-3xl bg-[#fbfaf6] p-8 transition-transform duration-300 hover:-translate-y-1">
                      <Icon aria-hidden className="size-7 text-[#5d6b53]" />
                      <h3 className="mt-10 font-serif text-3xl">{b.title}</h3>
                      <p className="mt-3 text-[#5e5b55]">{b.text}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="gallery" className={wrap}>
          <h2 className={h2}>Атмосфера кабинета</h2>
          <p className="mt-4 text-[#6d585a]">Стоковые фотографии с Unsplash для демонстрации. Это не работы и не результаты процедур реального специалиста.</p>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {gallery.map((image) => (
              <li key={image.src} className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 380px, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className="bg-[#f1e7e3]">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr]`}>
            <h2 className={h2}>Вопросы перед визитом</h2>
            <Accordion items={demoFaq} />
          </div>
        </section>

        <section id="booking" className="bg-[#5c3940] text-[#fbf0ec]">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
            <div>
              <h2 className={h2}>Контакты и запись</h2>
              <dl className="mt-10 space-y-5">
                {contacts.map((c) => (
                  <div key={c.label} className="border-t border-white/20 pt-4">
                    <dt className="text-sm text-[#e3c6c0]">{c.label}</dt>
                    <dd className="mt-1 text-lg">{c.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <BookingDemo />
          </div>
        </section>
      </main>

      <footer className="container-x flex flex-wrap justify-between gap-4 py-8 text-sm text-[#6d585a]">
        <p>Demo Project. Медицинские услуги не оказываются.</p>
        <Link href="/#contact" className="underline underline-offset-4">Хочу такой сайт</Link>
      </footer>
    </div>
  );
}
