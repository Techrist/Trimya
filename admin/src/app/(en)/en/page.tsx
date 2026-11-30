import { pageMetadata } from "@/i18n/metadata";
import { HomeView } from "@/views/home";

export const metadata = pageMetadata("home", "en");

export default function HomePage() {
  return <HomeView locale="en" />;
}
