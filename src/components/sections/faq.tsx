import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faq } from "@/content/portfolio";

export function Faq() {
  return (
    <section id="faq" className="container-x grid gap-x-16 py-20 sm:py-28 lg:grid-cols-[1fr_1.4fr]">
      <SectionHeading label="FAQ" title="Частые вопросы" text="О разработке, сроках, стоимости и процессе." />
      <Reveal><Accordion items={faq} /></Reveal>
    </section>
  );
}
