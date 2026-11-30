import { pageMetadata } from "@/i18n/metadata";
import { PricingView } from "@/views/pricing";

export const metadata = pageMetadata("pricing", "fr");

export default function PricingPage() {
  return <PricingView locale="fr" />;
}
