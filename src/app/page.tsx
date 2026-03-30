import Link from "next/link";
import { Landmark, Trees, Coffee, Building2, Mountain, Route } from "lucide-react";
import { places } from "@/data/places";
import { categories } from "@/data/categories";
import { cities } from "@/data/cities";
import { blogPosts } from "@/data/blog-posts";
import { contributors } from "@/data/contributors";
import { PlaceCard } from "@/components/cards/place-card";
import { BlogCard } from "@/components/cards/blog-card";
import { ContributorCard } from "@/components/cards/contributor-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTASection } from "@/components/ui/cta-section";
import { FadeIn } from "@/components/ui/fade-in";

const iconMap = { Landmark, Trees, Coffee, Building2, Mountain, Route };

export default function Home() {
  const featuredPlaces = places.filter((place) => place.featured).slice(0, 6);

  return (
    <div className="py-10 md:py-14">
      <section className="grid gap-8 rounded-3xl border border-[#e7e1d7] bg-gradient-to-br from-[#fbf8f2] to-[#f0ece4] p-7 md:grid-cols-2 md:p-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#8a7d69]">
            Küratörlü Türkiye Keşif Platformu
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-[#0f1a2f] md:text-5xl">
            Gizli güzellikleri, kültürel durakları ve yerel hikayeleri birlikte keşfet.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#4f5b6d]">
            Kültür Biz; şehirlerin bilinen noktalarının ötesine geçip sana sıcak, güvenilir ve
            editoryal bir keşif deneyimi sunar.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/kesfet" className="btn-primary">
              Keşfetmeye Başla
            </Link>
            <Link href="/yazilar" className="btn-ghost">
              Son Yazıları Gör
            </Link>
          </div>
          <div className="mt-8 grid gap-3 rounded-2xl border border-[#dfd8cb] bg-white p-4 md:grid-cols-3">
            <input className="input" placeholder="Şehir" />
            <input className="input" placeholder="Kategori" />
            <button className="btn-primary">Lokasyon Ara</button>
          </div>
        </div>
        <div className="relative min-h-[360px] rounded-3xl bg-[#0f1a2f] p-5 shadow-2xl">
          <div
            className="h-[320px] min-h-[320px] rounded-2xl bg-cover bg-center md:h-[420px]"
            style={{
              backgroundImage: "url('/hero-kultur.svg')",
            }}
          />
          <div className="absolute -left-4 top-6 rounded-2xl bg-white/95 p-3 shadow-lg">
            <p className="text-xs text-[#4f5b6d]">Öne Çıkan Şehir</p>
            <p className="font-semibold text-[#0f1a2f]">Kapadokya</p>
          </div>
          <div className="absolute -right-4 bottom-8 rounded-2xl bg-white/95 p-3 shadow-lg">
            <p className="text-xs text-[#4f5b6d]">Toplam Rota</p>
            <p className="font-semibold text-[#0f1a2f]">120+ keşif noktası</p>
          </div>
        </div>
      </section>

      <FadeIn>
        <section className="mt-16">
        <SectionHeading
          eyebrow="Öne Çıkanlar"
          title="Bu hafta keşfetmeye değer yerler"
          description="Ekibimizin ve katkı sunanlarımızın özenle seçtiği, her biri özgün bir deneyim sunan mekanlar."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredPlaces.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="mt-16">
        <SectionHeading eyebrow="Kategoriler" title="Nasıl bir keşif arıyorsun?" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap];
            return (
              <article
                key={category.id}
                className="rounded-2xl border border-[#e9e4db] bg-white p-5 transition hover:-translate-y-1"
              >
                <Icon className="h-6 w-6 text-[#0f1a2f]" />
                <h3 className="mt-3 text-lg font-semibold text-[#0f1a2f]">{category.name}</h3>
                <p className="mt-2 text-sm text-[#4f5b6d]">{category.description}</p>
              </article>
            );
          })}
        </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="mt-16">
        <SectionHeading eyebrow="Popüler Şehirler" title="Türkiye'nin güçlü kültür durakları" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cities.map((city) => (
            <article
              key={city.id}
              className="overflow-hidden rounded-2xl border border-[#e9e4db] bg-white shadow-sm"
            >
              <div className="h-44 bg-cover bg-center" style={{ backgroundImage: `url(${city.image})` }} />
              <div className="p-5">
                <h3 className="text-lg font-semibold text-[#0f1a2f]">{city.name}</h3>
                <p className="mt-2 text-sm text-[#4f5b6d]">{city.description}</p>
              </div>
            </article>
          ))}
        </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="mt-16">
        <SectionHeading
          eyebrow="Son Yazılar"
          title="Editoryal notlar ve gezi önerileri"
          description="Kısa ama etkili yazılarla bir sonraki rotana ilham olacak fikirler."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {blogPosts.slice(0, 4).map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="mt-16">
        <SectionHeading
          eyebrow="Katkı Sunanlar"
          title="Kültür Biz birlikte büyüyen bir keşif ağı"
          description="Farklı şehirlerden içerik üreten katkı sunanlar, gerçek deneyimlerini toplulukla paylaşıyor."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {contributors.map((person) => (
            <ContributorCard key={person.id} contributor={person} />
          ))}
        </div>
        </section>
      </FadeIn>

      <FadeIn>
        <div className="mt-16">
        <CTASection
          title="Yeni bir rota keşfetmeye hazır mısın?"
          description="Şehrine yakın gizli durakları bul, ilham veren yazıları oku ve bir sonraki gezi planını birkaç dakikada oluştur."
          primaryLabel="Yerleri Keşfet"
          primaryHref="/kesfet"
          secondaryLabel="Yazılara Git"
          secondaryHref="/yazilar"
        />
        </div>
      </FadeIn>
    </div>
  );
}
