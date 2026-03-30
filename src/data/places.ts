import { Place } from "@/types";

export const places: Place[] = [
  {
    id: "pl-1",
    slug: "balat-renkli-sokaklar",
    title: "Balat Renkli Sokaklar",
    city: "İstanbul",
    district: "Fatih",
    category: "Tarihi Yerler",
    shortDescription:
      "Tarihi cumbalı evler, küçük atolyeler ve sokak kültürüyle yaşayan bir semt rotası.",
    fullDescription:
      "Balat, İstanbul'un en güçlü mahalle hafızalarından birine sahip. Dar sokakları, restore edilmiş tarihi yapıları ve mahalle esnafıyla kısa bir yürüyüşte bile farklı hikayelerle karşılaşırsınız. Sabah erken saatlerde sakin bir rota, öğleden sonra ise fotoğraf ve kahve molası için ideal bir atmosfer sunar.",
    coverImage:
      "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=900&q=80",
    ],
    coordinates: { lat: 41.0296, lng: 28.9497 },
    featured: true,
    contributorId: "con-1",
    bestSeason: "İlkbahar - Sonbahar",
    entryInfo: "Ücretsiz",
    tags: ["tarih", "sokak", "fotoğraf"],
    popularity: 95,
  },
  {
    id: "pl-2",
    slug: "golyazi-sahil-rotasi",
    title: "Gölyazı Sahil Rotası",
    city: "Bursa",
    district: "Nilüfer",
    category: "Doğa",
    shortDescription:
      "Göl kenarında gün batımı yürüyüşleri ve balıkçı tekneleri eşliğinde dingin bir kaçış.",
    fullDescription:
      "Gölyazı, Uluabat Gölü kıyısında sakinliğiyle öne çıkan bir yerleşim. Ahşap iskeleler, taş evler ve göl manzarası özellikle gün batımında etkileyici bir deneyim sunar. Kısa yürüyüş parkuru, fotoğraf çekimi ve hafta sonu nefeslenmesi için ideal.",
    coverImage:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    ],
    coordinates: { lat: 40.1668, lng: 28.5983 },
    featured: true,
    contributorId: "con-3",
    bestSeason: "Yaz - Sonbahar",
    entryInfo: "Ücretsiz",
    tags: ["göl", "gün batımı", "rota"],
    popularity: 88,
  },
  {
    id: "pl-3",
    slug: "sirince-koy-kahvesi",
    title: "Şirince Köy Kahvesi Rotası",
    city: "İzmir",
    district: "Selçuk",
    category: "Kafeler",
    shortDescription:
      "Taş sokaklar arasında yerel tatlar ve yavaş şehir ritmini birleştiren keyifli duraklar.",
    fullDescription:
      "Şirince'de kahve molası sadece bir içecek değil, köy yaşamına karışma fırsatı. Küçük avlulu mekanlar, ev yapımı tatlılar ve manzaralı teraslar günün temposunu yavaşlatır. Sabah saatlerinde daha sakin bir deneyim yaşanır.",
    coverImage:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80",
    ],
    coordinates: { lat: 37.9156, lng: 27.4514 },
    featured: true,
    contributorId: "con-2",
    bestSeason: "İlkbahar",
    entryInfo: "Mekanlara göre değişir",
    tags: ["kafe", "yerel lezzet", "köy"],
    popularity: 84,
  },
  {
    id: "pl-4",
    slug: "goreme-acik-hava-muzesi",
    title: "Göreme Açık Hava Müzesi",
    city: "Kapadokya",
    district: "Göreme",
    category: "Müzeler",
    shortDescription:
      "Kayalara oyulmuş kiliseler, freskler ve benzersiz bir kültürel miras alanı.",
    fullDescription:
      "UNESCO Dünya Mirası listesinde yer alan Göreme Açık Hava Müzesi, Kapadokya'nın tarihsel dokusunu güçlü biçimde yansıtır. Alan içerisinde farklı dönemlere ait kiliseler, şapeller ve manastır yapıları bulunur. Rehberli gezilerle anlatı zenginleşir.",
    coverImage:
      "https://images.unsplash.com/photo-1646141168459-95c2995f6f82?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1604232277117-4f84322f3a7f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1631512734401-89131819784a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1518632617760-44a8f2385f35?auto=format&fit=crop&w=900&q=80",
    ],
    coordinates: { lat: 38.643, lng: 34.8453 },
    featured: true,
    contributorId: "con-4",
    bestSeason: "İlkbahar - Yaz",
    entryInfo: "Ücretli",
    tags: ["müze", "kültür", "kapadokya"],
    popularity: 97,
  },
  {
    id: "pl-5",
    slug: "kas-gun-batimi-seyir",
    title: "Kaş Gün Batımı Seyir Noktası",
    city: "Antalya",
    district: "Kaş",
    category: "Manzara Noktaları",
    shortDescription:
      "Akdeniz ufkuna karşı sakin bir gün batımı deneyimi sunan yüksek seyir alanı.",
    fullDescription:
      "Kaş merkezden kısa bir araç yolculuğuyla ulaşılan seyir noktası, özellikle altın saatlerde etkileyici bir panorama sunar. Yanınızda su ve hafif atıştırmalık getirerek daha uzun vakit geçirebilirsiniz.",
    coverImage:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80",
    ],
    coordinates: { lat: 36.2021, lng: 29.6387 },
    featured: true,
    contributorId: "con-2",
    bestSeason: "Yaz - Sonbahar",
    entryInfo: "Ücretsiz",
    tags: ["manzara", "akdeniz", "gün batımı"],
    popularity: 92,
  },
  {
    id: "pl-6",
    slug: "mardin-tas-evler-rotasi",
    title: "Mardin Taş Evler Rotası",
    city: "Mardin",
    district: "Artuklu",
    category: "Rotalar",
    shortDescription:
      "Tarihi sokaklar, teras manzaraları ve yerel atolyelerle zenginleşen yürüyüş rotası.",
    fullDescription:
      "Mardin'in taş mimarisi, her sokakta farklı bir detay sunar. Artuklu hattında hazırlanmış bu rota, medrese avlularından yerel zanaat dükkanlarına uzanır. Akşamüstü ışığında şehir silueti fotoğraf için en iyi zamanı verir.",
    coverImage:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1487260211189-670c54da558d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=80",
    ],
    coordinates: { lat: 37.3212, lng: 40.7245 },
    featured: true,
    contributorId: "con-4",
    bestSeason: "İlkbahar - Sonbahar",
    entryInfo: "Ücretsiz",
    tags: ["rota", "taş mimari", "kültür"],
    popularity: 90,
  },
];
