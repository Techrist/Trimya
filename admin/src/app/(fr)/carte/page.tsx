import { pageMetadata } from "@/i18n/metadata";
import { MapPageView } from "@/views/map-page";

export const metadata = pageMetadata("map", "fr");

export default function Page() {
  return <MapPageView locale="fr" />;
}
