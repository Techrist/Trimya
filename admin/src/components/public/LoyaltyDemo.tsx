"use client";

import { useState } from "react";
import { Check, Gift, RotateCcw, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routes";

/** Seuil par défaut d'un salon : 4 coupes payées, la 5ᵉ offerte. */
const THRESHOLD = 4;

/**
 * Carte de fidélité manipulable : le visiteur « scanne » et voit le compteur
 * monter jusqu'à la coupe offerte. Purement local, rien n'est envoyé.
 */
const COPY = {
  fr: {
    card: "Carte de Brice",
    hint: "Exemple interactif",
    freeCut: "Coupe offerte",
    unlocked: "Récompense débloquée : la 5ᵉ coupe est offerte.",
    progress: (n: number, left: number) => `${n} sur ${THRESHOLD}. Encore ${left} avant la coupe offerte.`,
    restart: "Recommencer",
    scan: "Simuler un scan",
  },
  en: {
    card: "Brice's card",
    hint: "Interactive example",
    freeCut: "Free haircut",
    unlocked: "Reward unlocked: the 5th haircut is free.",
    progress: (n: number, left: number) => `${n} of ${THRESHOLD}. ${left} more before the free haircut.`,
    restart: "Start over",
    scan: "Simulate a scan",
  },
};

export function LoyaltyDemo({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [count, setCount] = useState(1);
  const unlocked = count >= THRESHOLD;

  const message = unlocked ? t.unlocked : t.progress(count, THRESHOLD - count);

  return (
    <div className="rounded-[2rem] border border-border bg-surface p-5 shadow-lift sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-display text-xl font-bold">{t.card}</p>
        <p className="text-xs text-text-dim">{t.hint}</p>
      </div>

      <ol className="mt-6 grid grid-cols-5 gap-2 sm:gap-3">
        {Array.from({ length: THRESHOLD }, (_, i) => (
          <li
            key={i}
            className={cn(
              "flex aspect-square items-center justify-center rounded-full transition-colors",
              i < count
                ? "bg-ink text-sun"
                : "border-2 border-dashed border-border text-text-dim",
            )}
          >
            {i < count ? (
              <Check className="pop h-5 w-5 sm:h-7 sm:w-7" strokeWidth={3.5} />
            ) : (
              <span className="text-sm font-semibold">{i + 1}</span>
            )}
          </li>
        ))}
        <li
          className={cn(
            "flex aspect-square items-center justify-center rounded-full transition-all duration-300",
            unlocked
              ? "bg-gradient-to-br from-sun to-primary text-ink shadow-lift"
              : "bg-surface-elevated text-text-dim",
          )}
        >
          <Gift
            key={String(unlocked)}
            className={cn("h-5 w-5 sm:h-7 sm:w-7", unlocked && "pop")}
          />
          <span className="sr-only">{t.freeCut}</span>
        </li>
      </ol>

      <p
        role="status"
        className={cn(
          "mt-6 rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
          unlocked ? "bg-sun-wash text-text" : "bg-surface-elevated text-text-muted",
        )}
      >
        {message}
      </p>

      <Button
        className="mt-4 w-full"
        size="lg"
        variant={unlocked ? "secondary" : "primary"}
        onClick={() => setCount(unlocked ? 0 : count + 1)}
      >
        {unlocked ? (
          <>
            <RotateCcw className="h-4 w-4" /> {t.restart}
          </>
        ) : (
          <>
            <ScanLine className="h-4 w-4" /> {t.scan}
          </>
        )}
      </Button>
    </div>
  );
}
