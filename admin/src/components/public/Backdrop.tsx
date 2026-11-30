import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Photo de fond d'une section, avec un voile pour garder le texte lisible.
 * La section parente doit porter `relative isolate overflow-hidden`.
 * Décorative : masquée aux lecteurs d'écran.
 */
export function Backdrop({
  src,
  veil,
  className,
  priority = false,
}: {
  src: string;
  /** Classes du voile posé sur la photo. */
  veil?: string;
  /** Cadrage de la photo (object-position…). */
  className?: string;
  priority?: boolean;
}) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className={cn("object-cover", className)}
      />
      {veil ? <div className={cn("absolute inset-0", veil)} /> : null}
    </div>
  );
}
