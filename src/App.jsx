import { useEffect, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import ChatInput from "./components/ChatInput.jsx";
import UserMessage from "./components/UserMessage.jsx";
import AssistantMessage from "./components/AssistantMessage.jsx";
import KeywordsSection from "./components/KeywordsSection.jsx";
import SearchInsights from "./components/SearchInsights.jsx";

const API_URL = import.meta.env.VITE_API_URL || "/api/chat";

const SUGGESTIONS = [
  "Find news about AccessBank",
  "Find SOCAR news on May 20",
  "Find banking news between May 18 and May 21",
  "Show risky banking-related news",
  "What are the most common keywords in bank news?",
];

export default function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [keywords, setKeywords] = useState(null);
  const [insights, setInsights] = useState(null);
  const [pendingPrompt, setPendingPrompt] = useState("");
  const scrollerRef = useRef(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text) {
    const content = (text ?? "").trim();
    if (!content || loading) return;
    const userMsg = { id: crypto.randomUUID(), role: "user", content };
    setMessages((m) => [...m, userMsg]);
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          history: [...messages, userMsg].map(({ role, content }) => ({ role, content })),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const assistantMsg = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.reply || data.message || "",
        articles: data.articles || data.results || [],
      };
      setMessages((m) => [...m, assistantMsg]);
      if (data.keywords) setKeywords(data.keywords);
      if (data.insights) setInsights(data.insights);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "assistant", error: true, content: String(err.message || err) },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="nt-bg" aria-hidden />
      <Header />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 pt-28 pb-40">
        {messages.length === 0 ? (
          <Welcome onPick={(t) => setPendingPrompt(t)} suggestions={SUGGESTIONS} />
        ) : (
          <div ref={scrollerRef} className="flex flex-col gap-6">
            {messages.map((m) =>
              m.role === "user" ? (
                <UserMessage key={m.id} content={m.content} />
              ) : (
                <AssistantMessage key={m.id} message={m} />
              )
            )}
            {loading && <TypingIndicator />}
            {keywords && keywords.length > 0 && <KeywordsSection items={keywords} onPick={setPendingPrompt} />}
            {insights && <SearchInsights data={insights} />}
          </div>
        )}
      </main>

      <ChatInput onSend={sendMessage} loading={loading} prefill={pendingPrompt} onPrefillConsumed={() => setPendingPrompt("")} />
    </div>
  );
}

function Welcome({ onPick, suggestions }) {
  return (
    <div className="nt-fade-up flex flex-col items-center text-center pt-10">
      <div className="nt-glass rounded-full px-4 py-1.5 text-xs text-muted-foreground mb-6">
        Date-aware · Multilingual · Source-verified
      </div>
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
        What news do you want to understand?
      </h1>
      <p className="mt-3 text-muted-foreground max-w-lg">
        Ask in any language — by company, topic, date or risk. Neurotime retrieves and analyses the news for you.
      </p>
      <div className="mt-8 grid sm:grid-cols-2 gap-3 w-full max-w-2xl">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => onPick(s)}
            className="text-left nt-card px-5 py-4 text-sm text-foreground hover:text-primary"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="nt-fade-up flex items-center gap-3">
      <div className="nt-bubble-assistant flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Searching news</span>
        <span className="nt-typing-dot" />
        <span className="nt-typing-dot" />
        <span className="nt-typing-dot" />
      </div>
    </div>
  );
}
