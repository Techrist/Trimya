import type { Metadata } from "next";
import { HtmlDocument, sharedIcons, sharedViewport } from "@/i18n/document";

export const viewport = sharedViewport;
export const metadata: Metadata = {
  title: "Trimya Admin",
  description: "Console de pilotage des salons Trimya",
  icons: sharedIcons,
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <HtmlDocument lang="fr">{children}</HtmlDocument>;
}
