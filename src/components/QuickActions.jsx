import { Share2, Copy, Send } from "lucide-react";

export default function QuickActions({ disabled, onShare, onCopy, onTelegram }) {
  const items = [
    { label: "Share Results", icon: Share2, onClick: onShare },
    { label: "Copy Results", icon: Copy, onClick: onCopy },
    { label: "Open Telegram", icon: Send, onClick: onTelegram },
  ];
  return (
    <section className="nt-card p-5 nt-fade-up">
      <h2 className="text-sm font-semibold text-foreground mb-3">Quick Actions</h2>
      <div className="flex flex-col gap-2">
        {items.map(({ label, icon: Icon, onClick }) => (
          <button
            key={label}
            disabled={disabled}
            onClick={onClick}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border border-border bg-card text-sm text-foreground font-medium hover:border-primary/30 hover:text-primary hover:bg-primary/5 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
