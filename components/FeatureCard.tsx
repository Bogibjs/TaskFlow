type FeatureCardProps = {
  title: string;
  description: string;
  accent: string;
};

export function FeatureCard({ title, description, accent }: FeatureCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className={`mb-4 h-11 w-11 rounded-xl ${accent} flex items-center justify-center text-lg font-bold text-white`}>
        {title[0]}
      </div>
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}
