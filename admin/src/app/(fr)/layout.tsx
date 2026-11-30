import type { Metadata } from "next";
import { PublicShell } from "@/components/public/PublicShell";
import { HtmlDocument, sharedIcons, sharedViewport } from "@/i18n/document";
import { siteMetadata } from "@/i18n/metadata";

export const viewport = sharedViewport;
export const metadata: Metadata = { ...siteMetadata("fr"), icons: sharedIcons };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <HtmlDocument lang="fr">
      <PublicShell locale="fr">{children}</PublicShell>
    </HtmlDocument>
  );
}
