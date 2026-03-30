export const navLinks = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Keşfet", href: "/kesfet" },
  { label: "Yazılar", href: "/yazilar" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Katkı Sunanlar", href: "/katki-sunanlar" },
  { label: "İletişim", href: "/iletisim" },
];

export const formatDateTR = (date: string) =>
  new Date(date).toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
