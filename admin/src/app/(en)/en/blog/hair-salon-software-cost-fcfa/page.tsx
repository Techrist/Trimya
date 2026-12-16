import type { Metadata } from "next";
import { pageMetadata } from "@/i18n/metadata";
import { BLOG_POSTS } from "@/lib/blog";
import { SoftwareCostArticleView } from "@/views/blog/software-cost";

const base = pageMetadata("blogSoftwareCost", "en");
const post = BLOG_POSTS.find((p) => p.key === "blogSoftwareCost")!;

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, type: "article", publishedTime: post.published },
};

export default function SoftwareCostArticlePage() {
  return <SoftwareCostArticleView locale="en" />;
}
