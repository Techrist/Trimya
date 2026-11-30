import type { Metadata } from "next";
import { PublicShell } from "@/components/public/PublicShell";
import { HtmlDocument, sharedIcons, sharedViewport } from "@/i18n/document";
import { NotFoundView } from "@/views/not-found";

export const viewport = sharedViewport;
export const metadata: Metadata = { title: "Page introuvable · Trimya", icons: sharedIcons };

/** Adresse qui ne correspond à aucune page (hors /en). */
export default function GlobalNotFound() {
  return (
    <HtmlDocument lang="fr">
      <PublicShell locale="fr">
        <NotFoundView locale="fr" />
      </PublicShell>
    </HtmlDocument>
  );
}
