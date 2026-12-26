import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { about } from "@/content/portfolio";

export function About() {
  return (
    <section id="about" className="border-y border-line bg-bg-alt py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading label="Обо мне" title={about.title} />
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <ul aria-label="Технологии" className="flex flex-wrap gap-2 pt-3">
              {about.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-sm text-fg">{tech}</li>
              ))}
            </ul>
          </Reveal>
          <ol className="border-t border-line">
            {about.principles.map((item, i) => (
              <li key={item.title} className="border-b border-line">
                <Reveal delay={i * 0.08} className="flex gap-5 py-6">
                  <span aria-hidden className="font-mono text-accent">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-1 text-muted">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
