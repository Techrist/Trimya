import type { Metadata } from "next";
import { pageMetadata } from "@/i18n/metadata";
import { BLOG_POSTS } from "@/lib/blog";
import { ArticleView } from "@/views/blog/article-kit";
import { PAPER_VS_DIGITAL_CARD } from "@/views/blog/articles/paper-vs-digital-card";

const base = pageMetadata("blogPaperVsDigital", "en");
const post = BLOG_POSTS.find((p) => p.key === "blogPaperVsDigital")!;

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, type: "article", publishedTime: post.published },
};

export default function PaperVsDigitalArticlePage() {
  return <ArticleView locale="en" postKey="blogPaperVsDigital" content={PAPER_VS_DIGITAL_CARD.en} />;
}
