import Link from "next/link";
import { navLinks } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#ece7dd] bg-[#f6f3ed]">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <h3 className="text-lg font-semibold text-[#0f1a2f]">Kültür Biz</h3>
          <p className="mt-3 text-sm leading-6 text-[#4f5b6d]">
            Türkiye&apos;nin kültürel duraklarını, yerel hikayelerini ve keşif rotalarını bir araya
            getiren editoryal keşif platformu.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-[#0f1a2f]">Menü</h4>
          <div className="mt-3 grid gap-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-[#4f5b6d]">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-[#0f1a2f]">Sosyal</h4>
          <div className="mt-3 flex gap-3 text-sm text-[#4f5b6d]">
            <span>Instagram</span>
            <span>X</span>
            <span>YouTube</span>
          </div>
        </div>
      </div>
      <p className="border-t border-[#ece7dd] px-4 py-4 text-center text-xs text-[#6b7280] md:px-6">
        © {new Date().getFullYear()} Kültür Biz. Tüm hakları saklıdır.
      </p>
    </footer>
  );
}
