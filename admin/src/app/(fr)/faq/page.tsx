import { pageMetadata } from "@/i18n/metadata";
import { FaqView } from "@/views/faq";

export const metadata = pageMetadata("faq", "fr");

export default function FaqPage() {
  return <FaqView locale="fr" />;
}
