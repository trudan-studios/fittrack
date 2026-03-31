import MealRow from "./MealRow";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function MealsView({ meals, selectedDay, today, accent, onSelectDay, currentSlot, viewDay }) {
  const dm = meals[selectedDay || today];
  if (!dm) return null;

  return (
    <>
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide">
        {DAYS.map((d) => (
          <button
            key={d}
            onClick={() => onSelectDay(d)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap border-none"
            style={{
              background: (selectedDay || today) === d ? accent : "rgba(255,255,255,0.04)",
              color: (selectedDay || today) === d ? "#0C0F14" : "#8B91A0",
            }}
          >
            {d.slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-4">
        {[
          { l: "kcal", v: dm.total.kcal, c: "#F5A623" },
          { l: "protein", v: dm.total.protein + "g", c: "#5B9BF7" },
          { l: "water", v: dm.total.water, c: "#5B9BF7" },
        ].map((s) => (
          <div
            key={s.l}
            className="flex-1 py-3 px-2 rounded-[10px] text-center border border-white/[0.06]"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            <div className="text-lg font-extrabold" style={{ color: s.c }}>
              {s.v}
            </div>
            <div className="text-[10px] text-[#5A6070] uppercase tracking-widest">
              {s.l}
            </div>
          </div>
        ))}
      </div>

      {dm.meals.map((m, i) => (
        <MealRow key={i} meal={m} isActive={i === currentSlot && viewDay === today} />
      ))}
    </>
  );
}
