export default function Exercise({ ex, done, onToggle, accent }) {
  const demo = ex.demo
    ? `https://www.youtube.com/results?search_query=${ex.demo}`
    : null;

  return (
    <div
      onClick={onToggle}
      className={`flex gap-3 p-3 rounded-[10px] cursor-pointer mb-1.5 items-start border transition-colors ${
        done
          ? "bg-[rgba(74,237,196,0.08)] border-[rgba(74,237,196,0.3)]"
          : "bg-white/[0.03] border-white/[0.06]"
      }`}
    >
      <div
        className={`w-[22px] h-[22px] rounded-md shrink-0 mt-0.5 flex items-center justify-center text-[13px] font-extrabold ${
          done
            ? "bg-[#4AEDC4] text-[#0C0F14]"
            : "border-2 border-white/20 bg-transparent"
        }`}
      >
        {done ? "✓" : ""}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center gap-2">
          <span
            className={`font-bold text-sm ${
              done
                ? "text-[#4AEDC4] line-through opacity-60"
                : "text-[#E8EAF0]"
            }`}
          >
            {ex.superset && (
              <span className="text-[#F5A623] mr-1.5 text-[11px] font-extrabold">
                {ex.superset}
              </span>
            )}
            {ex.name}
          </span>
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[10px] font-bold px-2 py-0.5 rounded bg-[rgba(74,237,196,0.12)] text-[#4AEDC4] no-underline shrink-0"
            >
              Demo
            </a>
          )}
        </div>
        <div className="flex gap-3 mt-1 flex-wrap">
          <span className="text-xs text-[#8B91A0]">
            {ex.sets}×{ex.reps}
          </span>
          {ex.weight && (
            <span className="text-xs text-[#F5A623]">{ex.weight}</span>
          )}
          {ex.tempo && (
            <span className="text-xs text-[#5B9BF7]">Tempo {ex.tempo}</span>
          )}
          <span className="text-xs text-[#5A6070]">Rest {ex.rest}</span>
        </div>
        {ex.notes && (
          <div className="text-[11px] text-[#5A6070] mt-0.5">{ex.notes}</div>
        )}
      </div>
    </div>
  );
}
