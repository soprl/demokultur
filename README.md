# Kültür Biz - Demo Projesi

Kültür Biz, Türkiye odaklı kültür ve keşif deneyimi sunan modern bir frontend demo projesidir.
Proje; mekan keşfi, editoryal yazılar, katkı sunan profilleri ve gelecekteki CMS entegrasyonuna
uygun ölçeklenebilir bir yapı hedefiyle hazırlanmıştır.

## Projede Neler Var?

- Next.js App Router + TypeScript + Tailwind CSS mimarisi
- Tamamen Türkçe içerik ve arayüz dili
- Ana sayfa, keşfet, mekan detayı, yazılar, yazı detayı, hakkımızda, katkı sunanlar, iletişim
- Reusable bileşenler:
  - `SectionHeading`
  - `PlaceCard`
  - `BlogCard`
  - `ContributorCard`
  - `MapPlaceholder`
  - `FilterBar`
  - `CTASection`
- `framer-motion` ile yumuşak geçişler ve kart hover animasyonları
- `src/data` altında düzenli mock veri katmanı

## Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## Mock Veri Nerede?

Tüm demo verileri `src/data` klasöründedir:

- `src/data/places.ts`
- `src/data/blog-posts.ts`
- `src/data/contributors.ts`
- `src/data/categories.ts`
- `src/data/cities.ts`

Bu dosyalar ileride API/CMS bağlantısı için kolayca servis katmanına taşınabilir.

## Gelecek CMS/Panel Entegrasyonu

En uygun entegrasyon noktaları:

- Sayfalarda kullanılan veri çağrıları (`src/app/**/page.tsx`) API isteklerine çevrilebilir
- `src/data` klasörü yerine `src/lib/api` altında CMS fetch fonksiyonları eklenebilir
- Katkı sunan giriş sistemi ve içerik yönetimi için auth + admin panel rotaları eklenebilir
- `MapPlaceholder` bileşeni Google Maps / Mapbox entegrasyonu ile gerçek haritaya çevrilebilir

## Netlify'a Yayınlama

1. Projeyi bir Git reposuna gönderin (GitHub/GitLab/Bitbucket).
2. Netlify panelinde **Add new site -> Import an existing project** seçin.
3. Repo bağlantısını yapın ve aşağıdaki ayarları kullanın:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Projede `netlify.toml` bulunduğu için Next.js plugin otomatik devreye girer.
5. Deploy tamamlandıktan sonra Netlify size canlı URL verir.
