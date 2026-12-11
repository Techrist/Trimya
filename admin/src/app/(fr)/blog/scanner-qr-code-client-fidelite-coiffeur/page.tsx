import type { Metadata } from "next";
import { pageMetadata } from "@/i18n/metadata";
import { BLOG_POSTS } from "@/lib/blog";
import { ScanQrArticleView } from "@/views/blog/scan-qr";

const base = pageMetadata("blogScanQr", "fr");
const post = BLOG_POSTS.find((p) => p.key === "blogScanQr")!;

export const metadata: Metadata = {
  ...base,
  openGraph: {
    ...base.openGraph,
    type: "article",
    publishedTime: post.published,
    videos: [{ url: post.video!.src, width: 720, height: 1280, type: "video/mp4" }],
  },
};

export default function ScanQrArticlePage() {
  return <ScanQrArticleView locale="fr" />;
}
