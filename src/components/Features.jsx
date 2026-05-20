import {
  Brain,
  Activity,
  FileText,
  ShieldCheck,
  BarChart3,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Otomatik Uyku Evreleme",
    text: "EEG, EOG ve EMG sinyallerinden AASM 2020 standartlarına uygun uyku evre tahmini.",
  },
  {
    icon: Activity,
    title: "Apne ve Hipopne Tespiti",
    text: "Solunum sinyalleri üzerinden event-level apne, hipopne ve ilişkili olay analizi.",
  },
  {
    icon: FileText,
    title: "Klinik Rapor Üretimi",
    text: "Analiz sonuçlarını doktorların inceleyebileceği sade ve anlaşılır rapor formatına dönüştürür.",
  },
  {
    icon: ShieldCheck,
    title: "Standart Uyumlu Analiz",
    text: "AASM kurallarına göre yapılandırılmış ölçüm, sınıflandırma ve değerlendirme yaklaşımı.",
  },
  {
    icon: BarChart3,
    title: "Görsel Sonuç Paneli",
    text: "Uyku evreleri, olaylar ve metrikler grafiksel olarak kolay takip edilebilir.",
  },
  {
    icon: Clock,
    title: "Zaman Kazandıran Süreç",
    text: "Manuel PSG inceleme sürecini hızlandırarak klinik iş yükünü azaltmayı hedefler.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Temel Özellikler
          </span>

          <h2 className="mt-4 text-4xl font-extrabold text-slate-950 md:text-5xl">
            Uyku Analizinde Yapay Zekâ Destekli Yaklaşım
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            AUTO-PSG+EventNet, polisomnografi verilerini analiz ederek uyku evreleme,
            solunum olayı tespiti ve klinik raporlama süreçlerini tek platformda birleştirir.
          </p>
        </div>

        <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:bg-white hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-extrabold text-slate-950">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-relaxed text-slate-600">
                  {feature.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}