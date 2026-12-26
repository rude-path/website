import { Check, IdCard, PanelsTopLeft } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/portfolio";

const icons = { landing: PanelsTopLeft, card: IdCard };

export function Services() {
  return (
    <section id="services" className="container-x py-20 sm:py-28">
      <SectionHeading label="Услуги" title="Что можно заказать" />
      <div className="grid gap-5 md:grid-cols-2">
        {services.map((service, i) => {
          const Icon = icons[service.id];
          return (
            <Reveal key={service.id} delay={i * 0.1} className="h-full">
              <article className="card group h-full p-7 transition duration-300 hover:-translate-y-1.5 hover:border-accent sm:p-10">
                <span className="mb-8 grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform group-hover:-rotate-6">
                  <Icon aria-hidden className="size-7" />
                </span>
                <h3 className="text-2xl font-bold tracking-tight">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{service.text}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                  {service.includes.map((line) => (
                    <li key={line} className="flex gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" />{line}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
