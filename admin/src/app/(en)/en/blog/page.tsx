import { pageMetadata } from "@/i18n/metadata";
import { BlogIndexView } from "@/views/blog";

export const metadata = pageMetadata("blog", "en");

export default function BlogPage() {
  return <BlogIndexView locale="en" />;
}
