import { SectionHeading } from "@/components/ui/section-heading";

const values = [
  {
    title: "Küratörlü İçerik",
    text: "Her mekan ve yazı, kalite ve güvenilirlik odaklı editoryal bir yaklaşımla seçilir.",
  },
  {
    title: "Gerçek Deneyimler",
    text: "Sahadan gelen deneyimler sayesinde öneriler yalnızca teoride değil, pratikte de işe yarar.",
  },
  {
    title: "Yerel Keşif",
    text: "Büyük şehir listelerinin ötesine geçip mahalle kültürü ve yerel hikayeleri görünür kılar.",
  },
  {
    title: "Katkı Sunan Topluluk",
    text: "Farklı şehirlerden üreticilerle büyüyen, canlı ve paylaşımcı bir kültür ağı hedefler.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-12">
      <SectionHeading
        eyebrow="Hakkımızda"
        title="Kültür Biz, keşif odaklı sıcak bir dijital rehber"
        description="Misyonumuz; Türkiye'nin kültürel noktalarını, gizli duraklarını ve özgün rotalarını erişilebilir bir dille görünür kılmak."
      />
      <div className="mt-8 rounded-3xl border border-[#e9e4db] bg-white p-6 md:p-8">
        <p className="text-base leading-8 text-[#374151]">
          Kültür Biz, yalnızca &quot;nereye gidilir?&quot; sorusuna cevap vermez. &quot;Neden
          gitmeli, nasıl deneyimlenmeli?&quot; sorularına da samimi ve sade bir dille rehberlik
          eder. Yerel yaşamın içinden gelen önerilerle şehirleri daha derinlikli biçimde tanımanı
          sağlar.
        </p>
      </div>
      <section className="mt-12">
        <h2 className="text-3xl font-semibold text-[#0f1a2f]">Neden Kültür Biz?</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {values.map((item) => (
            <article key={item.title} className="rounded-2xl border border-[#e9e4db] bg-white p-6">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#4f5b6d]">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
