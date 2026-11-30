import { pageMetadata } from "@/i18n/metadata";
import { ClientsView } from "@/views/clients";

export const metadata = pageMetadata("clients", "en");

export default function ClientsPage() {
  return <ClientsView locale="en" />;
}
