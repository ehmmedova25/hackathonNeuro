import { Calendar, ExternalLink, Target, Sparkles } from "lucide-react";

export default function NewsCard({ article }) {
  const {
    title,
    snippet,
    summary,
    source,
    publishedAt,
    published_at,
    date,
    url,
    relevance,
    score,
    matchReason,
    match_reason,
  } = article || {};

  const published = publishedAt || published_at || date;
  const body = snippet || summary;
  const rel = relevance ?? score;
  const reason = matchReason || match_reason;

  return (
    <article className="nt-card p-5 md:p-6">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        {source && (
          <span className="nt-pill bg-[oklch(0.96_0.02_265)] text-primary border-transparent">
            {source}
          </span>
        )}
        {published && (
          <span className="nt-pill">
            <Calendar className="w-3 h-3" />
            {formatDate(published)}
          </span>
        )}
      </div>

      <h3 className="text-lg md:text-xl font-semibold tracking-tight text-foreground leading-snug" dir="auto">
        {title}
      </h3>

      {body && (
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3" dir="auto">
          {body}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {rel != null && (
            <span className="nt-pill text-success border-transparent bg-[oklch(0.95_0.04_160)]">
              <Target className="w-3 h-3" />
              {formatScore(rel)}
            </span>
          )}
          {reason && (
            <span className="nt-pill text-foreground">
              <Sparkles className="w-3 h-3 text-accent" />
              {reason}
            </span>
          )}
        </div>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Open Article <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

function formatDate(d) {
  try {
    return new Date(d).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  } catch {
    return String(d);
  }
}

function formatScore(s) {
  const n = typeof s === "number" ? s : parseFloat(s);
  if (Number.isNaN(n)) return `Relevance: ${s}`;
  const pct = n <= 1 ? Math.round(n * 100) : Math.round(n);
  return `Relevance ${pct}%`;
}
