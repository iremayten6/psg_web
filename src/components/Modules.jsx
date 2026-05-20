import { Brain, Activity, CheckCircle2, ArrowRight } from "lucide-react";

const modules = [
  {
    icon: Brain,
    name: "AUTO-PSG",
    subtitle: "Otomatik Uyku Evreleme Modülü",
    description:
      "Çok kanallı PSG sinyallerinden uyku evrelerini analiz ederek hipnogram üretir ve gece boyunca uyku mimarisini değerlendirir.",
    items: [
      "Wake, N1, N2, N3 ve REM sınıflandırması",
      "Çok kanallı EEG, EOG ve EMG sinyal analizi",
      "Hipnogram görselleştirme",
      "Uyku süresi ve evre dağılımı hesaplama",
    ],
  },
  {
    icon: Activity,
    name: "EventNet",
    subtitle: "Apne ve Solunum Olayı Tespit Modülü",
    description:
      "Solunum, oksijen satürasyonu ve ilişkili PSG kanallarını kullanarak apne/hipopne olaylarını event-level seviyede tespit eder.",
    items: [
      "Obstrüktif, santral ve mikst apne analizi",
      "Hipopne olaylarının tespiti",
      "AHI ve olay yoğunluğu hesaplama",
      "Klinik raporlamaya uygun çıktı üretimi",
    ],
  },
];

export default function Modules() {
  return (
    <section id="modules" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Sistem Modülleri
          </span>

          <h2 className="mt-4 text-4xl font-extrabold text-slate-950 md:text-5xl">
            İki Ana Yapay Zekâ Bileşeni
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Platform, uyku evreleme ve solunum olayı tespitini birbirini tamamlayan iki
            ayrı modül üzerinden ele alır.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {modules.map((module) => {
            const Icon = module.icon;

            return (
              <div
                key={module.name}
                className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white">
                    <Icon size={34} />
                  </div>

                  <div>
                    <h3 className="text-3xl font-extrabold text-slate-950">
                      {module.name}
                    </h3>
                    <p className="mt-1 font-semibold text-blue-600">
                      {module.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-8 text-lg leading-relaxed text-slate-600">
                  {module.description}
                </p>

                <div className="mt-8 space-y-4">
                  {module.items.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={21} />
                      <span className="leading-relaxed text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>

                <button className="mt-10 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3 font-bold text-white hover:bg-blue-600">
                  Detayları İncele
                  <ArrowRight size={19} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}