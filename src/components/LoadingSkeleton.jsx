export default function LoadingSkeleton({ count = 2 }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="nt-card p-5">
          <div className="flex gap-2 mb-3">
            <div className="nt-skeleton h-5 w-20" />
            <div className="nt-skeleton h-5 w-24" />
          </div>
          <div className="nt-skeleton h-6 w-3/4 mb-2" />
          <div className="nt-skeleton h-4 w-full mb-1.5" />
          <div className="nt-skeleton h-4 w-5/6" />
        </div>
      ))}
    </div>
  );
}
