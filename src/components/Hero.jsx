import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-b from-blue-50 to-slate-50 px-6 py-24 text-center"
    >
      <div className="mx-auto max-w-5xl">
        <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-600">
          AASM 2020 Standartlarına Uyumlu
        </span>

        <h1 className="mt-10 text-5xl font-extrabold tracking-tight text-slate-950 md:text-7xl">
          AUTO-PSG<span className="text-blue-600">+</span>EventNet
        </h1>

        <p className="mx-auto mt-8 max-w-4xl text-2xl leading-relaxed text-slate-600">
          Polisomnografi Verilerinden Otomatik Uyku Evrelemesi, Event-Level Apne Tespiti ve
          Klinik Doktor Raporu Üreten
        </p>

        <h2 className="mt-5 text-3xl font-extrabold text-blue-600">
          Uçtan Uca Yapay Zekâ Platformu
        </h2>

        <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#modules"
            className="rounded-xl bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-md hover:bg-blue-700"
          >
            Modülleri Keşfet
          </a>

          <a
            href="#contact"
            className="rounded-xl border border-slate-300 bg-white px-8 py-4 text-lg font-bold text-slate-900 hover:bg-slate-100"
          >
            Demo Talep Et
          </a>
        </div>

        <a href="#stats" className="mt-20 inline-flex text-slate-400 hover:text-blue-600">
          <ChevronDown size={34} />
        </a>
      </div>
    </section>
  );
}