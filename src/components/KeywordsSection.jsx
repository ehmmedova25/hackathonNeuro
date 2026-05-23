import { Hash } from "lucide-react";

export default function KeywordsSection({ items = [], onPick }) {
  if (!items.length) return null;
  return (
    <section className="nt-fade-up mt-4">
      <div className="flex items-center gap-2 mb-3 px-1">
        <Hash className="w-4 h-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold text-foreground">Most Appeared Keywords & Entities</h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((k) => {
          const label = k.label || k.term || k.name || String(k);
          const count = k.count ?? k.value;
          return (
            <button
              key={label}
              onClick={() => onPick?.(label)}
              className="nt-pill hover:text-primary"
            >
              <span className="font-medium">{label}</span>
              {count != null && <span className="text-muted-foreground">({count})</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
