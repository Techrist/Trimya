import Link from "next/link";
import { path, type RouteKey } from "@/i18n/routes";

/** Rappel placé en tête des documents légaux traduits. */
export function TranslationNotice({ page }: { page: RouteKey }) {
  return (
    <p>
      <strong>
        This English translation is provided for convenience. If it differs from
        the French version, the{" "}
        <Link href={path(page, "fr")} hrefLang="fr">
          French version
        </Link>{" "}
        prevails.
      </strong>
    </p>
  );
}
