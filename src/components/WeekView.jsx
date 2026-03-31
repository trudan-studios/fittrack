const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function WeekView({ workouts, today, accent, onSelectDay }) {
  return (
    <div>
      {DAYS.map((day) => {
        const w = workouts[day];
        const isT = day === today;
        return (
          <button
            key={day}
            onClick={() => onSelectDay(day)}
            className="w-full p-3.5 px-4 mb-1.5 rounded-xl cursor-pointer flex justify-between items-center text-left border"
            style={{
              background: isT ? "rgba(74,237,196,0.06)" : "rgba(255,255,255,0.02)",
              borderColor: isT ? accent + "40" : "rgba(255,255,255,0.06)",
            }}
          >
            <div>
              <div
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: isT ? accent : "#8B91A0" }}
              >
                {day}
                {isT ? " ← TODAY" : ""}
              </div>
              <div className="text-[15px] font-bold text-[#E8EAF0] mt-0.5">
                {w?.title || "Rest"}
              </div>
            </div>
            <div className="text-xs text-[#5A6070]">{w?.duration}</div>
          </button>
        );
      })}
    </div>
  );
}
