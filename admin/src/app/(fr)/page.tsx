import { pageMetadata } from "@/i18n/metadata";
import { HomeView } from "@/views/home";

export const metadata = pageMetadata("home", "fr");

export default function HomePage() {
  return <HomeView locale="fr" />;
}
