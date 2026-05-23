export default function UserMessage({ content }) {
  return (
    <div className="nt-fade-up flex justify-end">
      <div className="nt-bubble-user text-[15px] leading-relaxed whitespace-pre-wrap" dir="auto">
        {content}
      </div>
    </div>
  );
}
