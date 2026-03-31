import { useRef } from "react";

export default function ProgressView({ user, profile, accent, weightLog, onLogWeight }) {
  const inputRef = useRef(null);

  const handleLog = () => {
    const v = inputRef.current?.value;
    if (v) {
      onLogWeight(v);
      inputRef.current.value = "";
    }
  };

  const userWeights = weightLog.filter((w) => w.user === profile.name);

  return (
    <>
      <div className="p-5 rounded-[14px] mb-4 border border-white/[0.06]" style={{ background: "rgba(255,255,255,0.03)" }}>
        <div className="text-sm font-bold mb-3">Log Weight</div>
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="number"
            step="0.1"
            placeholder={profile.name === "Jose" ? "80.0" : "57.0"}
            className="flex-1 py-2.5 px-3.5 rounded-[10px] text-base font-semibold outline-none border border-white/10 text-[#E8EAF0]"
            style={{ background: "rgba(255,255,255,0.04)" }}
            onKeyDown={(e) => e.key === "Enter" && handleLog()}
          />
          <button
            onClick={handleLog}
            className="py-2.5 px-5 rounded-[10px] border-none font-bold text-sm cursor-pointer text-[#0C0F14]"
            style={{ background: accent }}
          >
            Log
          </button>
        </div>
      </div>

      {userWeights.length > 0 && (
        <div className="p-4 rounded-[14px] border border-white/[0.06]" style={{ background: "rgba(255,255,255,0.03)" }}>
          <div className="text-sm font-bold mb-3">Weight History</div>
          {userWeights
            .slice(-10)
            .reverse()
            .map((w, i) => (
              <div
                key={i}
                className="flex justify-between py-2 border-b border-white/[0.04]"
              >
                <span className="text-[13px] text-[#8B91A0]">{w.date}</span>
                <span className="text-sm font-bold" style={{ color: accent }}>
                  {w.weight} kg
                </span>
              </div>
            ))}
        </div>
      )}

      <div className="p-4 rounded-[14px] mt-3 border border-white/[0.06]" style={{ background: "rgba(255,255,255,0.03)" }}>
        <div className="text-sm font-bold mb-2">Profile</div>
        <div className="text-[13px] text-[#8B91A0]">
          {profile.name === "Jose"
            ? "182cm • 80kg → 84-86kg • 39yr • Gym + Football"
            : "160cm • 57kg → 55kg • 39yr • Gym"}
        </div>
        {user && (
          <div className="text-[11px] text-[#5A6070] mt-2">
            Signed in as {user.email}
          </div>
        )}
      </div>
    </>
  );
}
