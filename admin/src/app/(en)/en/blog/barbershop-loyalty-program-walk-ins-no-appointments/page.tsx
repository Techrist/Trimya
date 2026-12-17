import type { Metadata } from "next";
import { pageMetadata } from "@/i18n/metadata";
import { BLOG_POSTS } from "@/lib/blog";
import { ArticleView } from "@/views/blog/article-kit";
import { WALK_IN_LOYALTY } from "@/views/blog/articles/walk-in-loyalty";

const base = pageMetadata("blogWalkInLoyalty", "en");
const post = BLOG_POSTS.find((p) => p.key === "blogWalkInLoyalty")!;

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, type: "article", publishedTime: post.published },
};

export default function WalkInLoyaltyArticlePage() {
  return <ArticleView locale="en" postKey="blogWalkInLoyalty" content={WALK_IN_LOYALTY.en} />;
}
