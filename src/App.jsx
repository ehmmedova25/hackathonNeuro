import { useState } from "react";
import Header from "./components/Header.jsx";
import ChatInput from "./components/ChatInput.jsx";
import NewsCard from "./components/NewsCard.jsx";
import KeywordsSection from "./components/KeywordsSection.jsx";
import SearchInsights from "./components/SearchInsights.jsx";
import LoadingSkeleton from "./components/LoadingSkeleton.jsx";
import { Building2, Tag, CalendarRange, ShieldAlert, Hash, Radio, Newspaper, AlertCircle, Sparkles } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

const CHIPS = [
  { label: "Company", icon: Building2 },
  { label: "Topic", icon: Tag },
  { label: "Date", icon: CalendarRange },
  { label: "Risk", icon: ShieldAlert },
  { label: "Keywords", icon: Hash },
  { label: "Sources", icon: Radio },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [pendingPrefill, setPendingPrefill] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | empty | error
  const [results, setResults] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [insights, setInsights] = useState(null);
  const [lastQuery, setLastQuery] = useState("");

  async function runSearch(text) {
    const q = (text ?? "").trim();
    if (!q) return;
    setLastQuery(q);
    setStatus("loading");

    if (!API_URL) {
      // Backend not connected yet — surface friendly error
      setTimeout(() => setStatus("error"), 600);
      return;
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const articles = data.articles || data.results || [];
      setResults(articles);
      setKeywords(data.keywords || []);
      setInsights(data.insights || null);
      setStatus(articles.length ? "success" : "empty");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="nt-bg" aria-hidden />
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 pt-28 pb-40">
        {/* Hero search */}
        <section className="text-center pt-6 md:pt-10 nt-fade-up">
          <div className="inline-flex items-center gap-1.5 nt-glass rounded-full px-3.5 py-1.5 text-[11px] text-muted-foreground mb-5">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            Date-aware · Multilingual · Source-verified
          </div>
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground">
            Search the world's news, intelligently.
          </h1>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Ask Neurotime by company, topic, date range, or risk signal — in any language.
          </p>

          <div className="mt-7 max-w-2xl mx-auto">
            <ChatInput
              variant="hero"
              value={query}
              onChange={setQuery}
              onSend={runSearch}
              loading={status === "loading"}
              prefill={pendingPrefill}
              onPrefillConsumed={() => setPendingPrefill("")}
            />
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {CHIPS.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  onClick={() => setPendingPrefill(label + ": ")}
                  className="nt-pill hover:text-primary"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Results + analytics */}
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          <div className="min-w-0">
            <ResultsArea status={status} results={results} lastQuery={lastQuery} />
          </div>
          <aside className="flex flex-col gap-4 lg:sticky lg:top-28 self-start">
            <KeywordsSection items={keywords} onPick={(t) => setPendingPrefill(t)} />
            <SearchInsights data={insights} />
            {status === "idle" && <AsideHint />}
          </aside>
        </section>
      </main>

      <ChatInput
        variant="dock"
        onSend={runSearch}
        loading={status === "loading"}
        prefill={pendingPrefill}
        onPrefillConsumed={() => setPendingPrefill("")}
      />
    </div>
  );
}

function ResultsArea({ status, results, lastQuery }) {
  if (status === "idle") return <IdleState />;
  if (status === "loading") {
    return (
      <div className="flex flex-col gap-3">
        <TypingIndicator query={lastQuery} />
        <LoadingSkeleton count={3} />
      </div>
    );
  }
  if (status === "error") {
    return (
      <div className="nt-card p-6 flex items-start gap-3">
        <div className="w-10 h-10 rounded-2xl bg-[oklch(0.96_0.02_25)] flex items-center justify-center shrink-0">
          <AlertCircle className="w-5 h-5 text-danger" />
        </div>
        <div>
          <div className="font-semibold text-foreground">Unable to retrieve data</div>
          <div className="text-sm text-muted-foreground mt-1">
            Connect your backend API and try again.
          </div>
        </div>
      </div>
    );
  }
  if (status === "empty") {
    return (
      <div className="nt-card p-8 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-3xl bg-muted flex items-center justify-center mb-4">
          <Newspaper className="w-8 h-8 text-muted-foreground" />
        </div>
        <div className="font-semibold text-foreground">No matching articles found</div>
        <div className="text-sm text-muted-foreground mt-1 max-w-sm">
          Try a different company, date range, or topic.
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3 nt-fade-up">
      <div className="px-1 text-xs text-muted-foreground">
        {results.length} result{results.length === 1 ? "" : "s"} for “{lastQuery}”
      </div>
      {results.map((a, i) => (
        <NewsCard key={a.id || a.url || i} article={a} />
      ))}
    </div>
  );
}

function IdleState() {
  return (
    <div className="nt-card p-8 md:p-10 text-center nt-fade-up">
      <div className="w-14 h-14 rounded-3xl bg-muted mx-auto flex items-center justify-center mb-4">
        <Newspaper className="w-7 h-7 text-primary" />
      </div>
      <div className="font-semibold text-foreground">Start a search to see results</div>
      <div className="text-sm text-muted-foreground mt-1 max-w-md mx-auto">
        Try “Find banking news between May 18 and May 21” or pick a chip above.
      </div>
    </div>
  );
}

function TypingIndicator({ query }) {
  return (
    <div className="nt-card px-5 py-4 flex items-center gap-3">
      <span className="text-sm text-muted-foreground">
        Searching news{query ? ` for “${query}”` : ""}
      </span>
      <span className="nt-typing-dot" />
      <span className="nt-typing-dot" />
      <span className="nt-typing-dot" />
    </div>
  );
}

function AsideHint() {
  return (
    <div className="nt-card p-5">
      <div className="text-sm font-semibold text-foreground">Analytics will appear here</div>
      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
        Keywords, entities and search insights surface automatically as you query.
      </p>
    </div>
  );
}
