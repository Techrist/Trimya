import { pageMetadata } from "@/i18n/metadata";
import { PricingView } from "@/views/pricing";

export const metadata = pageMetadata("pricing", "en");

export default function PricingPage() {
  return <PricingView locale="en" />;
}
