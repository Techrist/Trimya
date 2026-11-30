import { pageMetadata } from "@/i18n/metadata";
import { SalonsView } from "@/views/salons";

export const metadata = pageMetadata("salons", "fr");

export default function SalonsPage() {
  return <SalonsView locale="fr" />;
}
