import { MapPin } from "lucide-react";

type MapPlaceholderProps = {
  title?: string;
};

export function MapPlaceholder({ title = "Harita Görünümü" }: MapPlaceholderProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#e6e2db] bg-[#f7f5f1] p-8 shadow-sm">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,26,47,0.08),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(174,141,97,0.12),transparent_30%)]" />
      <div className="relative flex min-h-[240px] flex-col items-center justify-center gap-3 text-center">
        <MapPin className="h-10 w-10 text-[#0f1a2f]" />
        <h3 className="text-xl font-semibold text-[#0f1a2f]">{title}</h3>
        <p className="max-w-md text-sm text-[#4f5b6d]">
          Harita entegrasyonu burada gösterilecek
        </p>
      </div>
    </div>
  );
}
