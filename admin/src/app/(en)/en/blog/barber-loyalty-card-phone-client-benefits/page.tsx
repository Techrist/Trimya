import type { Metadata } from "next";
import { pageMetadata } from "@/i18n/metadata";
import { BLOG_POSTS } from "@/lib/blog";
import { ClientBenefitsArticleView } from "@/views/blog/client-benefits";

const base = pageMetadata("blogClientBenefits", "en");
const post = BLOG_POSTS.find((p) => p.key === "blogClientBenefits")!;

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, type: "article", publishedTime: post.published },
};

export default function ClientBenefitsArticlePage() {
  return <ClientBenefitsArticleView locale="en" />;
}
