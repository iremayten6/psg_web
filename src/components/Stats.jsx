import { Activity, Brain, CheckCircle, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Activity,
    value: "13",
    label: "PSG Kanalı",
  },
  {
    icon: Brain,
    value: "2",
    label: "Ana Modül",
  },
  {
    icon: CheckCircle,
    value: "AASM 2020",
    label: "Standart Uyum",
  },
  {
    icon: TrendingUp,
    value: "%95+",
    label: "Doğruluk Oranı",
  },
];

export default function Stats() {
  return (
    <section id="stats" className="bg-slate-50 px-6 py-20">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"
            >
              <Icon className="mx-auto mb-5 text-blue-600" size={38} />
              <h3 className="text-4xl font-extrabold text-slate-950">{item.value}</h3>
              <p className="mt-2 font-medium text-slate-500">{item.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}