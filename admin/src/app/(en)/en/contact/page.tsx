import { pageMetadata } from "@/i18n/metadata";
import { ContactView } from "@/views/contact";

export const metadata = pageMetadata("contact", "en");

export default function ContactPage() {
  return <ContactView locale="en" />;
}
