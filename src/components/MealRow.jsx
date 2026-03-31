const bgMap = {
  water: "rgba(91,155,247,0.06)",
  recovery: "rgba(176,124,255,0.06)",
  train: "rgba(74,237,196,0.06)",
  match: "rgba(245,166,35,0.08)",
  warmup: "rgba(245,166,35,0.06)",
  shake: "rgba(74,237,196,0.04)",
  wake: "rgba(255,255,255,0.02)",
  rest: "rgba(255,255,255,0.02)",
  pm: "rgba(245,166,35,0.04)",
};

const colorMap = {
  water: "#5B9BF7",
  recovery: "#B07CFF",
  train: "#4AEDC4",
  match: "#F5A623",
  warmup: "#F5A623",
  shake: "#4AEDC4",
  pm: "#F5A623",
};

export default function MealRow({ meal, isActive }) {
  return (
    <div
      className="grid items-center gap-2 px-3 py-2.5 rounded-lg mb-1"
      style={{
        gridTemplateColumns: "55px 1fr auto",
        background: bgMap[meal.type] || "rgba(255,255,255,0.02)",
        borderLeft: isActive
          ? "3px solid #4AEDC4"
          : "3px solid transparent",
      }}
    >
      <span
        className="text-[11px] font-bold"
        style={{ color: colorMap[meal.type] || "#8B91A0" }}
      >
        {meal.time}
      </span>
      <span
        className="text-[13px]"
        style={{ color: colorMap[meal.type] || "#8B91A0" }}
      >
        {meal.item}
      </span>
      <div className="flex gap-2">
        {meal.kcal > 0 && (
          <span className="text-[11px] font-semibold text-[#F5A623]">
            {meal.kcal}
          </span>
        )}
        {meal.protein > 0 && (
          <span className="text-[11px] font-semibold text-[#5B9BF7]">
            {meal.protein}g
          </span>
        )}
      </div>
    </div>
  );
}
