import { AppShell } from "@/components/AppShell";

const settings = [
  { title: "Визуален стил", description: "Лека и ясна палитра за по-приятен изглед и добър контраст." },
  { title: "Известия", description: "Напомняния за задачи, които се нуждаят от внимание или следваща стъпка." },
  { title: "Лични предпочитания", description: "Промени в приоритетите, статута и начина, по който се показват задачите." },
  { title: "Архивиране", description: "Запазване на резултата и лесен преглед на предишни етапи от проекта." },
];

export default function SettingsPage() {
  return (
    <AppShell>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Настройки</p>
        <h1 className="mt-3 text-3xl font-black text-slate-900">Управление на предпочитанията</h1>
        <p className="mt-3 text-slate-600">
          Тук ще се настройват визуалният стил, известията и начинът, по който приложението работи за теб.
        </p>

        <div className="mt-8 grid gap-4">
          {settings.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
              <p className="mt-2 leading-7 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
