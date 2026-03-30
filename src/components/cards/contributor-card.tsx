"use client";

import { motion } from "framer-motion";
import { Contributor } from "@/types";

type ContributorCardProps = {
  contributor: Contributor;
};

export function ContributorCard({ contributor }: ContributorCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-[#e9e4db] bg-white p-5 shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div
          className="h-14 w-14 rounded-full bg-cover bg-center"
          style={{ backgroundImage: `url(${contributor.avatar})` }}
        />
        <div>
          <h3 className="font-semibold text-[#0f1a2f]">{contributor.name}</h3>
          <p className="text-sm text-[#4f5b6d]">{contributor.city}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-[#4f5b6d]">{contributor.bio}</p>
      <p className="mt-3 text-xs text-[#6b7280]">{contributor.specialties.join(" • ")}</p>
      <div className="mt-4 flex gap-4 text-sm text-[#1f2937]">
        <span>{contributor.totalPlaces} mekan</span>
        <span>{contributor.totalPosts} yazı</span>
      </div>
    </motion.article>
  );
}
