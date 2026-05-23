import { AlertCircle, Newspaper } from "lucide-react";
import NewsCard from "./NewsCard.jsx";
import LoadingSkeleton from "./LoadingSkeleton.jsx";

export default function AssistantMessage({ message }) {
  if (message.error) {
    return (
      <div className="nt-fade-up flex justify-start">
        <div className="nt-bubble-assistant flex items-start gap-3 max-w-full">
          <div className="w-9 h-9 rounded-xl bg-[oklch(0.96_0.02_25)] flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5 text-danger" />
          </div>
          <div>
            <div className="font-medium text-foreground">Unable to retrieve articles</div>
            <div className="text-sm text-muted-foreground mt-1">
              {message.content || "Please try again in a moment."}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const articles = message.articles || [];
  const empty = !message.content && articles.length === 0;

  return (
    <div className="nt-fade-up flex flex-col gap-3 w-full">
      {message.content && (
        <div className="flex justify-start">
          <div className="nt-bubble-assistant max-w-[88%] text-[15px] leading-relaxed whitespace-pre-wrap" dir="auto">
            {message.content}
          </div>
        </div>
      )}

      {articles.length > 0 && (
        <div className="flex flex-col gap-3">
          {articles.map((a, i) => (
            <NewsCard key={a.id || a.url || i} article={a} />
          ))}
        </div>
      )}

      {empty && <EmptyState />}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="nt-card p-8 flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-3xl bg-muted flex items-center justify-center mb-4">
        <Newspaper className="w-8 h-8 text-muted-foreground" />
      </div>
      <div className="font-semibold text-foreground">No matching articles found</div>
      <div className="text-sm text-muted-foreground mt-1 max-w-sm">
        Try a different company name, date range, or topic.
      </div>
    </div>
  );
}

export { LoadingSkeleton };
