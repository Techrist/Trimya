import { pageMetadata } from "@/i18n/metadata";
import { ClientsView } from "@/views/clients";

export const metadata = pageMetadata("clients", "fr");

export default function ClientsPage() {
  return <ClientsView locale="fr" />;
}
