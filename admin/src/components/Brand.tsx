import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Logo + nom. La marque (blanche et orange) est toujours posée sur sa tuile
 * charbon d'origine, pour rester lisible sur les fonds clairs.
 */
export function Brand({
  href = "/",
  sub,
  onDark = false,
  className,
}: {
  href?: string;
  sub?: string;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl bg-ink",
          onDark && "ring-1 ring-white/15",
        )}
      >
        <Image
          src="/logo-mark.png"
          alt=""
          width={40}
          height={40}
          priority
          className="h-9 w-9 object-contain"
        />
      </span>
      <span className="leading-none">
        <span className="font-display block text-xl font-bold tracking-tight">
          Trimya
        </span>
        {sub ? (
          <span
            className={cn(
              "mt-1 block text-xs",
              onDark ? "text-on-ink-muted" : "text-text-dim",
            )}
          >
            {sub}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
