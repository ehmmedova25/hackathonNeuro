import { useEffect, useRef, useState } from "react";
import { Paperclip, Mic, ArrowUp } from "lucide-react";

const PLACEHOLDERS = [
  "Ask about news, companies, dates or topics...",
  "Find SOCAR news on May 20",
  "AccessBank haqqında xəbərləri göstər",
  "Покажи новости про банки",
  "اعرض أخبار البنوك",
  "Mostrar noticias sobre SOCAR",
  "银行相关新闻",
];

export default function ChatInput({ onSend, loading, prefill, onPrefillConsumed }) {
  const [value, setValue] = useState("");
  const [phIndex, setPhIndex] = useState(0);
  const taRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setPhIndex((i) => (i + 1) % PLACEHOLDERS.length), 3200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (prefill) {
      setValue(prefill);
      onPrefillConsumed?.();
      taRef.current?.focus();
    }
  }, [prefill, onPrefillConsumed]);

  useEffect(() => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);

  function submit() {
    if (!value.trim() || loading) return;
    onSend(value);
    setValue("");
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 pb-4 pt-6 bg-gradient-to-t from-[#F7F9FC] via-[#F7F9FC]/85 to-transparent">
      <div className="mx-auto max-w-3xl px-4">
        <div className="nt-glass rounded-[28px] p-2 pl-3 flex items-end gap-2 shadow-float">
          <button
            type="button"
            aria-label="Attach"
            className="shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/70 transition"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          <textarea
            ref={taRef}
            rows={1}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder={PLACEHOLDERS[phIndex]}
            className="flex-1 resize-none bg-transparent outline-none px-2 py-2.5 text-[15px] leading-relaxed placeholder:text-muted-foreground/80 max-h-[200px]"
            dir="auto"
          />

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
            disabled={!value.trim() || loading}
            aria-label="Send"
            className="shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-accent text-white shadow-soft hover:shadow-float transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ArrowUp className="w-5 h-5" strokeWidth={2.4} />
          </button>
        </div>
        <p className="text-center text-[11px] text-muted-foreground mt-2">
          Neurotime can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  );
}
