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

export default function SearchInput({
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
  const [focused, setFocused] = useState(false);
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
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [v]);

  function submit() {
    if (!v.trim() || loading) return;
    onSend?.(v);
    set("");
  }

  return (
    <div
      className={`nt-glass flex items-end gap-2 rounded-[28px] p-2.5 pl-4 transition-shadow duration-300 ${
        focused ? "shadow-[0_0_0_4px_rgba(59,130,246,0.12),0_18px_48px_rgba(20,30,60,0.10)]" : "shadow-float"
      }`}
    >
      <Search className="w-5 h-5 text-muted-foreground shrink-0 mb-3" />

      <textarea
        ref={taRef}
        rows={1}
        value={v}
        onChange={(e) => set(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        placeholder={PLACEHOLDERS[phIndex]}
        dir="auto"
        className="flex-1 resize-none bg-transparent outline-none px-1 py-2.5 text-[15px] leading-relaxed placeholder:text-muted-foreground/80 max-h-[200px]"
      />

      <button
        type="button"
        aria-label="Attach"
        className="shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/70 transition"
      >
        <Paperclip className="w-5 h-5" />
      </button>
      <button
        type="button"
        aria-label="Voice"
        className="shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/70 transition"
      >
        <Mic className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={submit}
        disabled={!v.trim() || loading}
        aria-label="Send"
        className="shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-accent text-white shadow-soft hover:shadow-float hover:scale-[1.03] transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        <ArrowUp className="w-5 h-5" strokeWidth={2.4} />
      </button>
    </div>
  );
}
