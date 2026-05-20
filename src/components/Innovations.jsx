import {
  Target,
  Shield,
  ClipboardList,
  Link2,
  Zap,
  BarChart4,
} from "lucide-react";

const innovations = [
  {
    icon: Target,
    title: "Event-Level Tespit",
    text: "Epoch değil event-level (zaman çizgisi) apne/hipopne tespiti",
  },
  {
    icon: Shield,
    title: "Belirsizlik Analizi",
    text: "Uncertainty-aware inference ile klinik güvenliği artırma",
  },
  {
    icon: ClipboardList,
    title: "AASM Uyumlu Rapor",
    text: "Tam otomatik doktor raporu üretimi",
  },
  {
    icon: Link2,
    title: "Entegre Analiz",
    text: "Uyku + solunum + kardiyak verilerin tek raporda birleştirilmesi",
  },
  {
    icon: Zap,
    title: "Klinik Entegrasyon",
    text: "HBYS ve karar destek sistemlerine doğrudan entegre edilebilir çıktı",
  },
  {
    icon: BarChart4,
    title: "İleri Metrikler",
    text: "Cohen’s Kappa, MCC, ECE, Brier Score gibi ileri teknik metrikler",
  },
];

export default function Innovations() {
  return (
    <section
      id="innovations"
      className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-900 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-blue-300">
            Yenilikçi Yaklaşım
          </span>

          <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
            Mevcut Sistemlerden Ayrışan Özellikler
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-blue-100">
            AUTO-PSG+EventNet yalnızca sınıflandırma yapan bir sistem değil,
            klinik karar destek süreçlerine katkı sağlayan bütünleşik bir analiz platformudur.
          </p>
        </div>

        <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {innovations.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-300">
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-relaxed text-blue-100">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-20 rounded-[2rem] border border-white/10 bg-white/10 p-10 backdrop-blur">
          <h3 className="text-center text-3xl font-extrabold">
            Hedef Kullanım Alanları
          </h3>

          <div className="mt-12 grid gap-8 text-center md:grid-cols-4">
            <div>
              <div className="text-5xl">🏥</div>
              <h4 className="mt-4 text-xl font-bold">
                Uyku Laboratuvarları
              </h4>
            </div>

            <div>
              <div className="text-5xl">🖥️</div>
              <h4 className="mt-4 text-xl font-bold">
                Hastane Bilgi Sistemleri
              </h4>
            </div>

            <div>
              <div className="text-5xl">🔬</div>
              <h4 className="mt-4 text-xl font-bold">
                Klinik Araştırmalar
              </h4>
            </div>

            <div>
              <div className="text-5xl">📱</div>
              <h4 className="mt-4 text-xl font-bold">
                Tele-Uyku Sistemleri
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}