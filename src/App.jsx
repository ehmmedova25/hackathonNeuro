import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import SearchInput from "./components/SearchInput.jsx";
import NewsCard from "./components/NewsCard.jsx";
import KeywordsSection from "./components/KeywordsSection.jsx";
import SearchInsights from "./components/SearchInsights.jsx";
import LoadingSkeleton from "./components/LoadingSkeleton.jsx";
import EmptyState from "./components/EmptyState.jsx";
import QuickActions from "./components/QuickActions.jsx";
import { TrendingUp, Sparkles } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

function normalize(data) {
  if (!data) return { articles: [], keywords: [], insights: null, trending: [] };
  if (Array.isArray(data)) return { articles: data, keywords: [], insights: null, trending: [] };
  return {
    articles: data.articles || data.results || data.news || data.items || [],
    keywords: data.keywords || data.entities || [],
    insights: data.insights || null,
    trending: Array.isArray(data.trending) ? data.trending : [],
  };
}

export default function App() {
  const [query, setQuery] = useState("");
  const [pendingPrefill, setPendingPrefill] = useState("");
  const [status, setStatus] = useState("idle");
  const [results, setResults] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [insights, setInsights] = useState(null);
  const [trending, setTrending] = useState([]);
  const [lastQuery, setLastQuery] = useState("");

  // Initial feed: GET /news?limit=20
  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetch(`${API_BASE}/news?limit=20`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data) => {
        if (cancelled) return;
        const n = normalize(data);
        setResults(n.articles);
        setKeywords(n.keywords);
        setInsights(n.insights);
        if (n.trending.length) setTrending(n.trending);
        setStatus(n.articles.length ? "success" : "empty");
      })
      .catch(() => !cancelled && setStatus("error"));
    return () => {
      cancelled = true;
    };
  }, []);

  async function runSearch(text) {
    const q = (text ?? "").trim();
    if (!q) return;
    setLastQuery(q);
    setStatus("loading");
    try {
      const res = await fetch(`${API_BASE}/search?query=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const n = normalize(data);
      setResults(n.articles);
      setKeywords(n.keywords);
      setInsights(n.insights);
      if (n.trending.length) setTrending(n.trending);
      setStatus(n.articles.length ? "success" : "empty");
    } catch {
      setStatus("error");
    }
  }

  function copyResults() {
    if (!results.length) return;
    const text = results
      .map((a) => `• ${a.title}${a.url ? ` — ${a.url}` : ""}`)
      .join("\n");
    navigator.clipboard?.writeText(text).catch(() => {});
  }

  function shareResults() {
    if (!results.length) return;
    const text = results.map((a) => a.title).join(" | ");
    if (navigator.share) {
      navigator.share({ title: "Neurotime results", text }).catch(() => {});
    } else {
      copyResults();
    }
  }

  function openTelegram() {
    const text = encodeURIComponent(lastQuery || "Neurotime news search");
    window.open(`https://t.me/share/url?url=${text}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="nt-bg" aria-hidden />
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 pt-28 pb-16">
        {/* Hero */}
        <section className="text-center pt-6 md:pt-10 nt-fade-up">
          <div className="inline-flex items-center gap-1.5 nt-glass rounded-full px-3.5 py-1.5 text-[11px] text-muted-foreground mb-5">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            Date-aware · Multilingual · Source-verified
          </div>
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground max-w-3xl mx-auto leading-[1.1]">
            Search and explore thousands of news articles intelligently
          </h1>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Search naturally by topic, company, date, entities or trends.
          </p>

          <div className="mt-7 max-w-2xl mx-auto">
            <SearchInput
              value={query}
              onChange={setQuery}
              onSend={runSearch}
              loading={status === "loading"}
              prefill={pendingPrefill}
              onPrefillConsumed={() => setPendingPrefill("")}
            />
            {trending.length > 0 && (
              <div className="mt-6 nt-fade-up">
                <div className="flex items-center justify-center gap-1.5 mb-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  <TrendingUp className="w-3.5 h-3.5 text-primary" />
                  Trending Searches
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {trending.map((t, i) => {
                    const label = t?.label || t?.term || t?.name || String(t);
                    return (
                      <button
                        key={`${label}-${i}`}
                        onClick={() => {
                          setPendingPrefill(label);
                          runSearch(label);
                        }}
                        className="nt-pill hover:text-primary hover:scale-[1.04]"
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Dashboard */}
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
          <div className="min-w-0">
            <ResultsArea status={status} results={results} lastQuery={lastQuery} />
          </div>
          <aside className="flex flex-col gap-4 lg:sticky lg:top-28 self-start">
            <KeywordsSection items={keywords} onPick={(t) => setPendingPrefill(t)} />
            <SearchInsights data={insights} />
            <QuickActions
              disabled={status !== "success"}
              onShare={shareResults}
              onCopy={copyResults}
              onTelegram={openTelegram}
            />
          </aside>
        </section>
      </main>
    </div>
  );
}

function ResultsArea({ status, results, lastQuery }) {
  if (status === "idle") return <EmptyState variant="idle" />;
  if (status === "loading") {
    return (
      <div className="flex flex-col gap-3">
        <TypingIndicator />
        <LoadingSkeleton count={3} />
      </div>
    );
  }
  if (status === "error") return <EmptyState variant="error" />;
  if (status === "empty") return <EmptyState variant="empty" query={lastQuery} />;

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

function TypingIndicator() {
  return (
    <div className="nt-card px-5 py-4 flex items-center gap-3">
      <span className="text-sm text-muted-foreground">Searching news</span>
      <span className="nt-typing-dot" />
      <span className="nt-typing-dot" />
      <span className="nt-typing-dot" />
    </div>
  );
}
