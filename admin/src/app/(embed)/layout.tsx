import type { Metadata } from "next";
import { HtmlDocument } from "@/i18n/document";

// Pages d'intégration (affichées dans un cadre par l'application) : jamais
// indexées.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <HtmlDocument lang="fr">{children}</HtmlDocument>;
}
