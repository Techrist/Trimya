"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

/**
 * Sommaire construit à partir des titres <h2> du document, pour ne pas avoir
 * à le maintenir à la main dans chaque page légale.
 */
export function LegalToc({ label }: { label: string }) {
  const pathname = usePathname();
  const [items, setItems] = useState<{ id: string; label: string }[]>([]);

  useEffect(() => {
    // Les ancres n'existent qu'après le rendu du document.
    const frame = requestAnimationFrame(() => {
      const titles = document.querySelectorAll<HTMLHeadingElement>("#document-legal h2");
      setItems(
        Array.from(titles, (h, i) => {
          h.id ||= `section-${i + 1}`;
          return { id: h.id, label: h.textContent ?? "" };
        }),
      );
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  if (items.length === 0) return <div className="hidden lg:block" />;

  const list = (
    <ol className="space-y-0.5">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="block rounded-lg px-3 py-1.5 text-sm text-text-muted transition-colors hover:bg-surface-elevated hover:text-text"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav aria-label={label} className="min-w-0 lg:sticky lg:top-28 lg:self-start">
      <details className="group rounded-2xl border border-border bg-surface lg:hidden">
        <summary className="flex items-center justify-between p-4 font-semibold">
          {label}
          <ChevronDown aria-hidden className="h-5 w-5 transition-transform group-open:rotate-180" />
        </summary>
        <div className="px-1 pb-3">{list}</div>
      </details>
      <div className="hidden max-h-[calc(100vh-9rem)] overflow-y-auto pr-1 lg:block">
        <p className="mb-3 px-3 text-sm font-semibold">{label}</p>
        {list}
      </div>
    </nav>
  );
}
