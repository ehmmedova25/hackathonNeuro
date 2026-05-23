import { FileText, Radio, Layers } from "lucide-react";

export default function SearchInsights({ data }) {
  if (!data) return null;
  const items = [
    { icon: FileText, label: "Total articles", value: data.total ?? data.totalArticles },
    { icon: Radio, label: "Most active source", value: data.topSource ?? data.mostActiveSource },
    { icon: Layers, label: "Top category", value: data.topCategory ?? data.mostCommonCategory },
  ].filter((i) => i.value != null);

  if (!items.length) return null;

  return (
    <section className="nt-fade-up mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="nt-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</div>
            <div className="text-sm font-semibold text-foreground truncate">{value}</div>
          </div>
        </div>
      ))}
    </section>
  );
}
