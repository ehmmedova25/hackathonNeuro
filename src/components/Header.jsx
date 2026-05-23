import { Sparkles, Brain } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-30">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <div className="nt-glass rounded-2xl px-4 py-3 flex items-center justify-between shadow-soft">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-soft">
              <Brain className="w-5 h-5 text-white" strokeWidth={2.2} />
            </div>
            <span className="font-semibold tracking-tight text-foreground hidden sm:block">Neurotime</span>
          </div>

          <div className="text-center">
            <h1 className="text-sm md:text-base font-semibold text-foreground leading-none">
              AI News Search Assistant
            </h1>
            <p className="text-[11px] md:text-xs text-muted-foreground mt-1">
              Intelligent date-aware news retrieval
            </p>
          </div>

          <div className="flex items-center gap-1.5 nt-pill text-primary">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI</span>
          </div>
        </div>
      </div>
    </header>
  );
}
