import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="border-y border-line bg-bg-alt py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading label="Проекты" title="Демо-проект" text="Полноценный сайт для другой ниши — со своим характером, а не в стиле этого портфолио." />
        {projects.map((project) => (
          <Reveal key={project.slug}>
            <article className="card group relative overflow-hidden p-3 sm:p-5">
              {/* Превью в рамке браузера повторяет первый экран демо-сайта */}
              <div className="overflow-hidden rounded-2xl border border-line bg-[#f8f1ee] text-[#3b2c2e]">
                <div aria-hidden className="flex items-center gap-1.5 border-b border-[#e4d3ce] bg-[#fffaf8] px-4 py-3">
                  <span className="size-2.5 rounded-full bg-[#d8bab3]" /><span className="size-2.5 rounded-full bg-[#d8bab3]" /><span className="size-2.5 rounded-full bg-[#d8bab3]" />
                </div>
                <div className="grid md:grid-cols-2">
                  <div className="flex flex-col justify-center p-7 sm:p-12">
                    <p className="text-xs tracking-[0.2em] text-[#8a5a5c] uppercase">косметолог-эстетист</p>
                    <p className="mt-4 font-serif text-5xl leading-none sm:text-6xl">Алина Вернер</p>
                    <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#6d585a]">Спокойный уход за кожей без спешки.</p>
                    <span aria-hidden className="mt-7 w-fit rounded-full bg-[#7a4a4f] px-5 py-2.5 text-sm text-white">Записаться</span>
                  </div>
                  <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[26rem]">
                    <Image src={project.image.src} alt={project.image.alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-5 p-4 pt-7 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-xl">
                  <p className="mb-3 inline-block rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-accent-fg">Demo Project</p>
                  <h3 className="text-2xl font-bold">{project.category}</h3>
                  <p className="mt-2 text-muted">{project.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                    {project.features.map((f) => <li key={f} className="rounded-full border border-line px-3 py-1">{f}</li>)}
                  </ul>
                </div>
                <Link href={project.href} className="btn btn-primary shrink-0 after:absolute after:inset-0">
                  Открыть сайт <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
