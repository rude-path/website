import { MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { ExternalLink } from "@/components/ui/external-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Contact({ whatsappUrl }: { whatsappUrl: string | null }) {
  return (
    <section id="contact" className="border-t border-line bg-bg-alt py-20 sm:py-28">
      <div className="container-x grid gap-x-16 gap-y-4 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading label="Контакты" title="Расскажите о задаче" text="Коротко опишите, какой сайт нужен и для чего." />
          {whatsappUrl ? (
            <ExternalLink href={whatsappUrl} className="btn btn-primary mb-8">
              <MessageCircle aria-hidden className="size-5" /> Написать в WhatsApp
            </ExternalLink>
          ) : (
            <p className="mb-8 rounded-2xl border border-dashed border-line p-4 text-muted">
              Связь через WhatsApp появится, когда будет указан номер.
            </p>
          )}
        </div>
        <Reveal><ContactForm /></Reveal>
      </div>
    </section>
  );
}
