import { Newspaper, AlertCircle, Search } from "lucide-react";

export default function EmptyState({ variant = "empty", query }) {
  if (variant === "error") {
    return (
      <div className="nt-card p-8 flex flex-col items-center text-center nt-fade-up">
        <div className="w-16 h-16 rounded-3xl bg-[oklch(0.96_0.02_25)] flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8 text-danger" />
        </div>
        <div className="font-semibold text-foreground text-lg">Unable to retrieve data</div>
        <div className="text-sm text-muted-foreground mt-1.5 max-w-sm">
          Something went wrong while contacting the news engine. Please try again in a moment.
        </div>
      </div>
    );
  }

  if (variant === "idle") {
    return (
      <div className="nt-card p-10 flex flex-col items-center text-center nt-fade-up">
        <div className="w-16 h-16 rounded-3xl bg-muted flex items-center justify-center mb-4">
          <Search className="w-8 h-8 text-primary" />
        </div>
        <div className="font-semibold text-foreground text-lg">Start a search to see results</div>
        <div className="text-sm text-muted-foreground mt-1.5 max-w-md">
          Try “Find banking news between May 18 and May 21” or pick a chip above.
        </div>
      </div>
    );
  }

  return (
    <div className="nt-card p-10 flex flex-col items-center text-center nt-fade-up">
      <div className="w-16 h-16 rounded-3xl bg-muted flex items-center justify-center mb-4">
        <Newspaper className="w-8 h-8 text-muted-foreground" />
      </div>
      <div className="font-semibold text-foreground text-lg">No matching articles found</div>
      <div className="text-sm text-muted-foreground mt-1.5 max-w-sm">
        {query ? `We couldn't find anything for "${query}".` : "Try a different company, date range, or topic."}
      </div>
    </div>
  );
}
