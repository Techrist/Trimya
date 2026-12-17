import { pageMetadata } from "@/i18n/metadata";
import { ProGuideView } from "@/views/pro-guide";

export const metadata = pageMetadata("proGuide", "fr");

export default function ProGuidePage() {
  return <ProGuideView locale="fr" />;
}
