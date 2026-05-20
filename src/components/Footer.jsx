import { Brain } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 px-6 py-14 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
                <Brain size={26} />
              </div>
              <span className="text-xl font-extrabold">
                AUTO-PSG+EventNet
              </span>
            </div>

            <p className="mt-5 leading-relaxed text-slate-400">
              Polisomnografi verilerinden otomatik uyku evreleme, solunum olayı tespiti
              ve klinik rapor üretimi sağlayan yapay zekâ destekli karar destek platformu.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold">Hızlı Bağlantılar</h3>

            <div className="mt-5 space-y-3 text-slate-400">
              <a href="#home" className="block hover:text-white">Ana Sayfa</a>
              <a href="#features" className="block hover:text-white">Özellikler</a>
              <a href="#modules" className="block hover:text-white">Modüller</a>
              <a href="#innovations" className="block hover:text-white">Yenilikler</a>
              <a href="#contact" className="block hover:text-white">İletişim</a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold">Proje Bilgisi</h3>

            <p className="mt-5 leading-relaxed text-slate-400">
              Bu platform bitirme projesi kapsamında geliştirilmekte olan akademik bir
              yapay zekâ destekli sağlık teknolojisi prototipidir.
            </p>

            <p className="mt-4 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-slate-300">
              Not: Bu sistem klinik karar destek amacıyla tasarlanmıştır. Nihai tıbbi karar
              uzman hekim değerlendirmesi ile verilmelidir.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
          © 2026 AUTO-PSG+EventNet. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}