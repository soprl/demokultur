"use client";

import { useMemo, useState } from "react";
import { places } from "@/data/places";
import { PlaceCard } from "@/components/cards/place-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { FilterBar } from "@/components/ui/filter-bar";
import { MapPlaceholder } from "@/components/ui/map-placeholder";

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [popularity, setPopularity] = useState("");

  const cities = [...new Set(places.map((place) => place.city))];
  const categories = [...new Set(places.map((place) => place.category))];

  const filteredPlaces = useMemo(() => {
    const list = places
      .filter((place) => (city ? place.city === city : true))
      .filter((place) => (category ? place.category === category : true))
      .filter((place) =>
        search
          ? `${place.title} ${place.shortDescription}`.toLowerCase().includes(search.toLowerCase())
          : true,
      );

    if (popularity === "desc") return [...list].sort((a, b) => b.popularity - a.popularity);
    if (popularity === "asc") return [...list].sort((a, b) => a.popularity - b.popularity);
    return list;
  }, [search, city, category, popularity]);

  return (
    <div className="py-12">
      <SectionHeading
        eyebrow="Keşfet"
        title="Türkiye'de keşfedilecek kültür ve gezi noktaları"
        description="Filtreleyerek şehir, kategori ve popülerlik bazında sana en uygun mekanları bul."
      />
      <div className="mt-8">
        <FilterBar
          search={search}
          city={city}
          category={category}
          popularity={popularity}
          cities={cities}
          categories={categories}
          onSearch={setSearch}
          onCity={setCity}
          onCategory={setCategory}
          onPopularity={setPopularity}
        />
      </div>
      <div className="mt-8">
        <MapPlaceholder title="Keşif Haritası" />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredPlaces.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  );
}
