import Image from "next/image";
import type { BlogPost } from "@/lib/blog";

/** Image mise en avant, sous l'en-tête d'un article (même image qu'au partage). */
export function ArticleCover({ post, title }: { post: BlogPost; title: string }) {
  return (
    <div className="relative mt-8 aspect-[3/2] max-w-4xl overflow-hidden rounded-[2rem] bg-surface shadow-soft sm:aspect-[16/9]">
      <Image
        src={post.cover}
        alt={title}
        fill
        priority
        sizes="(min-width: 960px) 896px, 100vw"
        className="object-cover"
        style={post.coverPosition ? { objectPosition: post.coverPosition } : undefined}
      />
    </div>
  );
}
