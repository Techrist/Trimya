import type { Metadata } from "next";
import { PublicShell } from "@/components/public/PublicShell";
import { HtmlDocument, sharedIcons, sharedViewport } from "@/i18n/document";
import { siteMetadata } from "@/i18n/metadata";

export const viewport = sharedViewport;
export const metadata: Metadata = { ...siteMetadata("en"), icons: sharedIcons };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <HtmlDocument lang="en">
      <PublicShell locale="en">{children}</PublicShell>
    </HtmlDocument>
  );
}
