import { ButtonLink } from "@/components/public/primitives";

/**
 * Colonne de droite des articles sans vidéo : sommaire (liens d'ancre) et
 * encart d'appel à l'action, collés en haut pendant la lecture. Réservée aux
 * grands écrans : sur mobile, le bandeau d'appel final prend le relais.
 */
export function ArticleAside({
  tocTitle,
  items,
  cta,
}: {
  tocTitle: string;
  items: { id: string; label: string }[];
  cta: { title: string; text: string; label: string; href: string };
}) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28 space-y-5">
        <nav aria-label={tocTitle} className="rounded-[1.5rem] border border-border bg-surface p-6">
          <p className="font-display text-lg font-bold">{tocTitle}</p>
          <ol className="mt-3 space-y-2 text-sm">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="block leading-snug text-text-muted underline-offset-4 hover:text-text hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="rounded-[2rem] bg-ink p-7 text-on-ink">
          <p className="font-display text-2xl font-bold">{cta.title}</p>
          <p className="mt-2 text-sm text-on-ink-muted">{cta.text}</p>
          <ButtonLink label={cta.label} href={cta.href} size="md" arrow className="mt-6 w-full" />
        </div>
      </div>
    </aside>
  );
}
