"use client";

import Link from "next/link";
import { useState } from "react";

const progressItems = [
  {
    key: "design",
    label: "Дизайн",
    status: "Готово",
    progress: "w-full",
    accent: "bg-emerald-500",
    detail:
      "Изградихме чист и модерен интерфейс с ясни секции, спокойна цветова палитра и добре подредени елементи, които правят приложението по-приятно за използване.",
  },
  {
    key: "navigation",
    label: "Навигация",
    status: "Готово",
    progress: "w-full",
    accent: "bg-emerald-500",
    detail:
      "Навигацията е структурирана така, че да води логично от началната страница към задачите, страницата за проекта и допълнителните обяснения за технологиите.",
  },
  {
    key: "tasks",
    label: "Задачи",
    status: "Готово",
    progress: "w-full",
    accent: "bg-indigo-500",
    detail: "Тук се управлява работата: задачи, приоритети, статути и проследяване на напредъка.",
  },
] as const;

export function Hero() {
  const [activeKey, setActiveKey] = useState<(typeof progressItems)[number]["key"]>("design");

  const activeItem = progressItems.find((item) => item.key === activeKey) ?? progressItems[0];

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-24">
      <div>
        <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
          Личен проект
        </span>
        <h1 className="mt-6 text-5xl font-black tracking-tight text-slate-900 sm:text-6xl">
          Нека работата ми е под контрол.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
          TaskFlow е моят начин да събирам задачите, да виждам кое е важно и да следя напредъка без да губя време в хаос.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/tasks"
            className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition hover:bg-slate-700"
          >
            Започни
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
          >
            Научи повече
          </Link>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">Напредък</p>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">100%</span>
          </div>

          <div className="mt-6 space-y-3">
            {progressItems.map((item) => {
              const isActive = item.key === activeKey;

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveKey(item.key)}
                  className={`w-full rounded-2xl border p-3 text-left transition ${
                    isActive
                      ? "border-indigo-200 bg-white shadow-sm ring-1 ring-indigo-100"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-slate-700">{item.label}</span>
                    <span className="text-xs font-semibold text-slate-500">{item.status}</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-slate-100">
                    <div className={`h-2 rounded-full ${item.accent} ${item.progress}`} />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Подробности</p>
            <h2 className="mt-2 text-lg font-bold text-slate-900">{activeItem.label}</h2>
            {activeItem.detail ? <p className="mt-2 text-sm leading-6 text-slate-600">{activeItem.detail}</p> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
