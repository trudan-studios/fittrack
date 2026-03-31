import Exercise from "./Exercise";

export default function TodayView({
  dw,
  viewDay,
  today,
  completed,
  toggleEx,
  accent,
  allEx,
  doneCount,
}) {
  return (
    <>
      {allEx.length > 0 && (
        <div className="mb-4">
          <div className="flex justify-between mb-1.5">
            <span className="text-xs text-[#8B91A0]">Progress</span>
            <span className="text-xs font-bold" style={{ color: accent }}>
              {doneCount}/{allEx.length}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full transition-[width] duration-300"
              style={{
                background: accent,
                width: `${allEx.length ? (doneCount / allEx.length) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      )}

      {dw?.isMatchDay &&
        dw.matchProtocol?.map((p, i) => (
          <div
            key={i}
            className="flex gap-3 p-2.5 px-3.5 rounded-lg mb-1"
            style={{ background: "rgba(245,166,35,0.06)" }}
          >
            <span className="text-xs font-bold text-[#F5A623] min-w-[80px]">
              {p.time}
            </span>
            <span className="text-[13px] text-[#8B91A0]">{p.activity}</span>
          </div>
        ))}

      {dw?.isRest && (
        <div className="p-6 rounded-[14px] text-center mb-4" style={{ background: "rgba(91,155,247,0.06)" }}>
          <div className="text-[32px] mb-2">😴</div>
          <div className="text-base font-bold text-[#5B9BF7]">Rest Day</div>
          <div className="text-[13px] text-[#8B91A0] mt-1">
            Recovery is when muscles grow.
          </div>
          {dw.recovery && (
            <div className="text-xs text-[#B07CFF] mt-2">{dw.recovery}</div>
          )}
        </div>
      )}

      {dw?.blocks?.map((block, bi) => (
        <div key={bi} className="mb-5">
          <div className="mb-2">
            <div className="text-sm font-bold" style={{ color: accent }}>
              {block.name}
            </div>
            {block.time && (
              <div className="text-[11px] text-[#5A6070]">{block.time}</div>
            )}
          </div>
          {block.warmup && (
            <div className="text-xs text-[#F5A623] p-1.5 px-2.5 rounded-md mb-2 border-l-2 border-[#F5A623]" style={{ background: "rgba(245,166,35,0.06)" }}>
              {block.warmup}
            </div>
          )}
          {block.exercises.map((ex) => (
            <Exercise
              key={ex.id}
              ex={ex}
              done={!!completed[`${viewDay}-${ex.id}`]}
              onToggle={() => toggleEx(ex.id)}
              accent={accent}
            />
          ))}
        </div>
      ))}

      {dw?.recovery && !dw.isRest && !dw.isMatchDay && (
        <div className="p-2.5 px-3.5 rounded-lg border-l-2 border-[#B07CFF] mt-3" style={{ background: "rgba(176,124,255,0.06)" }}>
          <span className="text-xs font-semibold text-[#B07CFF]">Recovery: </span>
          <span className="text-xs text-[#8B91A0]">{dw.recovery}</span>
        </div>
      )}

      {dw?.pm && !dw.isRest && (
        <div className="p-2.5 px-3.5 rounded-lg border-l-2 border-[#F5A623] mt-1.5" style={{ background: "rgba(245,166,35,0.06)" }}>
          <span className="text-xs font-semibold text-[#F5A623]">PM: </span>
          <span className="text-xs text-[#8B91A0]">{dw.pm}</span>
        </div>
      )}
    </>
  );
}
