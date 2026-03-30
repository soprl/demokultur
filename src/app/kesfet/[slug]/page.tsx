import { notFound } from "next/navigation";
import { places } from "@/data/places";
import { contributors } from "@/data/contributors";
import { PlaceCard } from "@/components/cards/place-card";
import { MapPlaceholder } from "@/components/ui/map-placeholder";
import { SectionHeading } from "@/components/ui/section-heading";

type PlaceDetailProps = {
  params: Promise<{ slug: string }>;
};

export default async function PlaceDetailPage({ params }: PlaceDetailProps) {
  const { slug } = await params;
  const place = places.find((item) => item.slug === slug);

  if (!place) notFound();

  const contributor = contributors.find((person) => person.id === place.contributorId);
  const related = places.filter((item) => item.category === place.category && item.id !== place.id);

  return (
    <div className="py-12">
      <div className="overflow-hidden rounded-3xl border border-[#e9e4db] bg-white">
        <div className="h-[360px] bg-cover bg-center md:h-[460px]" style={{ backgroundImage: `url(${place.coverImage})` }} />
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#f1ebe0] px-3 py-1 text-xs">{place.category}</span>
            {place.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-[#f7f5f1] px-3 py-1 text-xs">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-4 text-4xl font-semibold text-[#0f1a2f]">{place.title}</h1>
          <p className="mt-2 text-[#4f5b6d]">
            {place.city} / {place.district} • Katkı: {contributor?.name}
          </p>
          <p className="mt-5 text-base leading-7 text-[#374151]">{place.fullDescription}</p>
        </div>
      </div>

      <section className="mt-10 grid gap-4 md:grid-cols-4">
        <article className="rounded-xl border border-[#e9e4db] bg-white p-4"><p className="text-xs text-[#6b7280]">Konum</p><p className="mt-1 font-medium">{place.city}, {place.district}</p></article>
        <article className="rounded-xl border border-[#e9e4db] bg-white p-4"><p className="text-xs text-[#6b7280]">Kategori</p><p className="mt-1 font-medium">{place.category}</p></article>
        <article className="rounded-xl border border-[#e9e4db] bg-white p-4"><p className="text-xs text-[#6b7280]">En Uygun Zaman</p><p className="mt-1 font-medium">{place.bestSeason}</p></article>
        <article className="rounded-xl border border-[#e9e4db] bg-white p-4"><p className="text-xs text-[#6b7280]">Giriş Durumu</p><p className="mt-1 font-medium">{place.entryInfo}</p></article>
      </section>

      <section className="mt-10">
        <SectionHeading title="Fotoğraf Galerisi" />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {place.gallery.map((image) => (
            <div key={image} className="h-52 rounded-2xl bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <article className="rounded-2xl border border-[#e9e4db] bg-white p-6">
          <h3 className="text-xl font-semibold">Nasıl Gidilir?</h3>
          <p className="mt-3 text-sm leading-6 text-[#4f5b6d]">
            Şehir merkezinden toplu taşıma veya kısa araç yolculuğu ile ulaşım mümkündür. Sabah
            saatlerinde yola çıkmak kalabalıktan kaçınmak için önerilir.
          </p>
        </article>
        <MapPlaceholder title="Haritada Gör" />
      </section>

      <section className="mt-12">
        <SectionHeading title="Benzer Yerler" />
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {related.slice(0, 3).map((item) => (
            <PlaceCard key={item.id} place={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
