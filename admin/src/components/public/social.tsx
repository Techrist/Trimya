import { TIKTOK_PROFILE } from "@/lib/blog";

/** Logo TikTok (monochrome, couleur du texte). */
export function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.59-2.6 2.6 2.6 0 0 1 3.37-2.48V9.66a5.68 5.68 0 0 0-.78-.05A5.7 5.7 0 0 0 4.17 15.3 5.7 5.7 0 0 0 9.86 21a5.7 5.7 0 0 0 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.25-1.48z" />
    </svg>
  );
}

/** Réseaux sociaux officiels de Trimya. Ajouter ici les prochains comptes. */
export const SOCIALS = [{ name: "TikTok", href: TIKTOK_PROFILE, Icon: TikTokIcon }];
