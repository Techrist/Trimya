import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";

/**
 * Éléments partagés par les trois layouts racines (français, anglais,
 * console) : polices, icônes et balise <html>.
 */

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--font-display-face", subsets: ["latin"] });

export const sharedViewport: Viewport = { themeColor: "#f5f4f1" };

// Fichiers servis depuis public/ : URL fixes, comme Google le demande pour
// un favicon. Ne pas les renommer. Générés depuis public/icon.png.
export const sharedIcons: Metadata["icons"] = {
  icon: [
    { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
    { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
    { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
  ],
  apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
};

export function HtmlDocument({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-text">{children}</body>
    </html>
  );
}
