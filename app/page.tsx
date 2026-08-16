import { FeatureCard } from "@/components/FeatureCard";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";

const features = [
  {
    title: "Планиране",
    description: "Малко по-малко, но по-ясно. Виждам какво е важно и какво може да почака.",
    accent: "bg-indigo-500",
  },
  {
    title: "Фокус",
    description: "Поддържам най-важните задачи винаги на видно място и не губя време в хаос.",
    accent: "bg-emerald-500",
  },
  {
    title: "Прогрес",
    description: "Следя напредъка и виждам кога работата е завършена или в движение.",
    accent: "bg-violet-500",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Hero />

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Защо работи</p>
          <h2 className="mt-3 text-3xl font-black text-slate-900">Прост, практичен и лесен за използване</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              accent={feature.accent}
            />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
