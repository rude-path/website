import { ExternalLink } from "@/components/ui/external-link";
import { site } from "@/config/site";

export function Footer({ whatsappUrl }: { whatsappUrl: string | null }) {
  return (
    <footer className="border-t border-line bg-bg-alt">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <p className="text-3xl font-extrabold tracking-tighter">rude<span className="text-accent">.</span></p>
          <p className="mt-3 max-w-xs text-muted">{site.role}. Лендинги и сайты-визитки.</p>
        </div>
        <nav aria-label="Разделы сайта">
          <ul className="space-y-2">
            {site.nav.map((item) => (
              <li key={item.id}><a className="text-muted hover:text-fg" href={`/#${item.id}`}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-2 font-semibold">Связь</p>
          {whatsappUrl ? (
            <ExternalLink href={whatsappUrl} className="text-accent underline underline-offset-4">Написать в WhatsApp</ExternalLink>
          ) : (
            <p className="text-muted">WhatsApp пока не указан.</p>
          )}
        </div>
      </div>
      <p className="container-x border-t border-line py-5 text-sm text-muted">Тестовое портфолио с демонстрационным контентом.</p>
    </footer>
  );
}
