"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BlogPost } from "@/types";
import { formatDateTR } from "@/lib/site";

type BlogCardProps = {
  post: BlogPost;
};

export function BlogCard({ post }: BlogCardProps) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden rounded-2xl border border-[#e9e4db] bg-white shadow-sm"
    >
      <div
        className="h-52 bg-cover bg-center"
        style={{ backgroundImage: `url(${post.coverImage})` }}
      />
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7d69]">
          {post.category}
        </p>
        <h3 className="mt-2 text-xl font-semibold text-[#0f1a2f]">{post.title}</h3>
        <p className="mt-3 text-sm leading-6 text-[#4f5b6d]">{post.excerpt}</p>
        <div className="mt-4 text-xs text-[#6b7280]">
          {formatDateTR(post.publishedAt)} • {post.readingTime}
        </div>
        <Link href={`/yazilar/${post.slug}`} className="btn-ghost mt-5 inline-flex">
          Yazıyı Oku
        </Link>
      </div>
    </motion.article>
  );
}
