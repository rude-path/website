import { ArrowDownRight, ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { hero } from "@/content/portfolio";
import { Typewriter } from "./typewriter";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="container-x pt-12 pb-20 sm:pt-20 sm:pb-28">
      <p className="mb-6 inline-block rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-xs text-muted">
        Демонстрационное портфолио
      </p>
      <h1 id="hero-title">
        <span className="block text-[clamp(6rem,30vw,21rem)] leading-[0.8] font-extrabold tracking-[-0.07em]">
          rude<span className="text-accent">.</span>
        </span>
        <span className="mt-6 flex items-center gap-4 text-2xl font-medium tracking-tight sm:text-4xl">
          <span aria-hidden className="h-px w-12 bg-fg sm:w-24" />
          {site.role}
        </span>
      </h1>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div className="card p-6">
          <div aria-hidden className="mb-4 flex gap-1.5">
            <span className="size-2.5 rounded-full bg-accent" />
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
          </div>
          <Typewriter phrases={hero.phrases} />
        </div>
        <div>
          <p className="max-w-md text-lg leading-relaxed text-muted">{hero.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">Смотреть проекты <ArrowDownRight aria-hidden className="size-4" /></a>
            <a href="#contact" className="btn btn-ghost">Связаться <ArrowRight aria-hidden className="size-4" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
