import { contributors } from "@/data/contributors";
import { ContributorCard } from "@/components/cards/contributor-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTASection } from "@/components/ui/cta-section";

export default function ContributorsPage() {
  return (
    <div className="py-12">
      <SectionHeading
        eyebrow="Katkı Sunanlar"
        title="Farklı şehirlerden gerçek deneyim üreten insanlar"
        description="Kültür Biz'in büyümesi, yerel gözlem ve özgün anlatılarını paylaşan katkı sunanlarla mümkün oluyor."
      />
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {contributors.map((contributor) => (
          <ContributorCard key={contributor.id} contributor={contributor} />
        ))}
      </div>
      <div className="mt-14">
        <CTASection
          title="Sen de katkı sunmak ister misin?"
          description="Kendi şehrinden yerel mekanları, rotaları ve deneyimlerini paylaşarak topluluğa katılabilirsin."
          primaryLabel="Başvuru Bilgisi Al"
          primaryHref="/iletisim"
          secondaryLabel="Yazıları İncele"
          secondaryHref="/yazilar"
        />
      </div>
    </div>
  );
}
