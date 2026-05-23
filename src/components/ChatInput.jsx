import { useEffect, useRef, useState } from "react";
import { Paperclip, Mic, ArrowUp, Search } from "lucide-react";

const PLACEHOLDERS = [
  "Find news about AccessBank",
  "Find SOCAR news on May 20",
  "Find banking news between dates",
  "Find risky news",
  "Search by keywords",
  "Покажи новости про банки",
  "اعرض أخبار البنوك",
  "银行相关新闻",
];

export default function ChatInput({
  variant = "dock",
  value,
  onChange,
  onSend,
  loading,
  prefill,
  onPrefillConsumed,
}) {
  const isControlled = value !== undefined;
  const [inner, setInner] = useState("");
  const v = isControlled ? value : inner;
  const set = (next) => (isControlled ? onChange?.(next) : setInner(next));

  const [phIndex, setPhIndex] = useState(0);
  const taRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setPhIndex((i) => (i + 1) % PLACEHOLDERS.length), 3000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (prefill) {
      set(prefill);
      onPrefillConsumed?.();
      taRef.current?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill]);

  useEffect(() => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 180) + "px";
  }, [v]);

  function submit() {
    if (!v.trim() || loading) return;
    onSend?.(v);
    set("");
  }

  const isHero = variant === "hero";

  const inner_jsx = (
    <div
      className={`nt-glass flex items-end gap-2 shadow-float ${
        isHero ? "rounded-[24px] p-2.5 pl-4" : "rounded-[28px] p-2 pl-3"
      }`}
    >
      {isHero ? (
        <Search className="w-5 h-5 text-muted-foreground shrink-0 mb-3" />
      ) : (
        <button
          type="button"
          aria-label="Attach"
          className="shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/70 transition"
        >
          <Paperclip className="w-5 h-5" />
        </button>
      )}

      <textarea
        ref={taRef}
        rows={1}
        value={v}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        placeholder={PLACEHOLDERS[phIndex]}
        dir="auto"
        className="flex-1 resize-none bg-transparent outline-none px-2 py-2.5 text-[15px] leading-relaxed placeholder:text-muted-foreground/80 max-h-[180px]"
      />

      {!isHero && (
        <button
          type="button"
          aria-label="Voice"
          className="shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/70 transition"
        >
          <Mic className="w-5 h-5" />
        </button>
      )}

      <button
        type="button"
        onClick={submit}
        disabled={!v.trim() || loading}
        aria-label="Send"
        className="shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-accent text-white shadow-soft hover:shadow-float transition disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ArrowUp className="w-5 h-5" strokeWidth={2.4} />
      </button>
    </div>
  );

  if (isHero) return inner_jsx;

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 pb-4 pt-6 bg-gradient-to-t from-[#F7F9FC] via-[#F7F9FC]/85 to-transparent">
      <div className="mx-auto max-w-3xl px-4">
        {inner_jsx}
        <p className="text-center text-[11px] text-muted-foreground mt-2">
          Neurotime can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  );
}
