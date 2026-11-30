import { pageMetadata } from "@/i18n/metadata";
import { ChainsView } from "@/views/chains";

export const metadata = pageMetadata("chains", "en");

export default function ChainsPage() {
  return <ChainsView locale="en" />;
}
