import { Reveal } from "./reveal";

export function SectionHeading({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <Reveal className="mb-10 max-w-2xl sm:mb-14">
      <p className="mb-3 font-mono text-sm text-accent">{label}</p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}
