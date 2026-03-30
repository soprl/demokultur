"use client";

import { useMemo, useState } from "react";
import { blogPosts } from "@/data/blog-posts";
import { BlogCard } from "@/components/cards/blog-card";
import { SectionHeading } from "@/components/ui/section-heading";

const filters = [
  "Tümü",
  "Gezi Rehberi",
  "Yerel Öneriler",
  "Kültür",
  "Fotoğraf Noktaları",
  "Hafta Sonu Rotaları",
];

export default function BlogPage() {
  const [active, setActive] = useState("Tümü");

  const posts = useMemo(
    () => blogPosts.filter((post) => (active === "Tümü" ? true : post.category === active)),
    [active],
  );

  return (
    <div className="py-12">
      <SectionHeading
        eyebrow="Yazılar"
        title="Kültür, rota ve yerel yaşam üzerine editoryal içerikler"
        description="Her yazı, keşif planını kolaylaştıracak pratik öneriler ve sahadan gözlemler içerir."
      />
      <div className="mt-6 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setActive(item)}
            className={`rounded-full px-4 py-2 text-sm ${
              active === item ? "bg-[#0f1a2f] text-white" : "bg-white text-[#1f2937]"
            } border border-[#e2ddcf]`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
