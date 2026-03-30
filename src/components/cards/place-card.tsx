"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Place } from "@/types";
import { MapPin, Tag } from "lucide-react";

type PlaceCardProps = {
  place: Place;
};

export function PlaceCard({ place }: PlaceCardProps) {
  return (
    <motion.article
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden rounded-2xl border border-[#e9e4db] bg-white shadow-sm"
    >
      <div
        className="h-48 bg-cover bg-center"
        style={{ backgroundImage: `url(${place.coverImage})` }}
      />
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a7d69]">
          {place.category}
        </p>
        <h3 className="mt-2 text-xl font-semibold text-[#0f1a2f]">{place.title}</h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-[#4f5b6d]">
          <MapPin className="h-4 w-4" /> {place.city} / {place.district}
        </p>
        <p className="mt-3 text-sm leading-6 text-[#4f5b6d]">{place.shortDescription}</p>
        <div className="mt-4 flex items-center gap-2 text-xs text-[#6b7280]">
          <Tag className="h-3.5 w-3.5" />
          {place.tags.slice(0, 3).join(" • ")}
        </div>
        <Link href={`/kesfet/${place.slug}`} className="btn-primary mt-5 inline-flex">
          İncele
        </Link>
      </div>
    </motion.article>
  );
}
