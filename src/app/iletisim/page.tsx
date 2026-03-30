import { SectionHeading } from "@/components/ui/section-heading";

export default function ContactPage() {
  return (
    <div className="py-12">
      <SectionHeading
        eyebrow="İletişim"
        title="Öneri, iş birliği ve katkı başvuruları için bize yaz"
        description="Form demo amaçlıdır. Gelecekte gerçek bir backend ve bildirim altyapısı ile bağlanacaktır."
      />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <form className="rounded-3xl border border-[#e9e4db] bg-white p-6 md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="input" placeholder="Ad Soyad" />
            <input className="input" placeholder="E-posta" type="email" />
          </div>
          <input className="input mt-4" placeholder="Konu" />
          <textarea className="input mt-4 min-h-[160px]" placeholder="Mesaj" />
          <button type="button" className="btn-primary mt-5">
            Mesajı Gönder
          </button>
        </form>
        <aside className="rounded-3xl border border-[#e9e4db] bg-[#f7f4ed] p-6 md:p-8">
          <h3 className="text-xl font-semibold text-[#0f1a2f]">Kültür Biz İletişim</h3>
          <p className="mt-3 text-sm leading-6 text-[#4f5b6d]">
            Marka iş birlikleri, içerik katkıları ve platform önerileri için bize her zaman
            ulaşabilirsin.
          </p>
          <div className="mt-5 space-y-2 text-sm text-[#374151]">
            <p>E-posta: merhaba@kulturbiz.demo</p>
            <p>Instagram: @kulturbiz</p>
            <p>X: @kulturbiz</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
