import { useState, useEffect, useCallback } from "react";
import { useAuth } from "./hooks/useAuth";
import { loadUserData, saveProfile, saveCompleted, saveWeightLog } from "./lib/firestore";
import { JOSE_WORKOUTS } from "./data/jose-workouts";
import { JOSE_MEALS } from "./data/jose-meals";
import { WIFE_WORKOUTS } from "./data/wife-workouts";
import { WIFE_MEALS } from "./data/wife-meals";
import TodayView from "./components/TodayView";
import WeekView from "./components/WeekView";
import MealsView from "./components/MealsView";
import ProgressView from "./components/ProgressView";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function getGreeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

function getCurrentSlot(meals) {
  if (!meals) return -1;
  const now = new Date();
  const nm = now.getHours() * 60 + now.getMinutes();
  let c = 0;
  for (let i = 0; i < meals.length; i++) {
    const p = meals[i].time.split(":").map(Number);
    if (!isNaN(p[0]) && nm >= p[0] * 60 + (p[1] || 0)) c = i;
  }
  return c;
}

const TABS = [
  { id: "today", label: "Today", icon: "📋" },
  { id: "week", label: "Week", icon: "📅" },
  { id: "meals", label: "Meals", icon: "🍽️" },
  { id: "progress", label: "Progress", icon: "📈" },
];

const PROFILES = [
  { name: "Jose", goal: "Muscle Building → 84-86kg", icon: "💪", accent: "#4AEDC4" },
  { name: "Wife", goal: "Tighten Up → 55kg", icon: "🔥", accent: "#C46B5A" },
];

export default function App() {
  const { user: authUser, login, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [tab, setTab] = useState("today");
  const [selectedDay, setSelectedDay] = useState(null);
  const [completed, setCompleted] = useState({});
  const [weightLog, setWeightLog] = useState([]);
  const [loading, setLoading] = useState(true);

  const today = DAYS[new Date().getDay()];

  useEffect(() => {
    if (authUser === undefined) return;
    if (!authUser) {
      setProfile(null);
      setCompleted({});
      setWeightLog([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    loadUserData(authUser.uid)
      .then((data) => {
        if (data) {
          setProfile(data.profile || null);
          setCompleted(data.completed || {});
          setWeightLog(data.weightLog || []);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [authUser]);

  const selectProfile = useCallback(
    (p) => {
      setProfile(p);
      if (authUser) saveProfile(authUser.uid, p);
    },
    [authUser]
  );

  const toggleEx = useCallback(
    (id) => {
      const viewDay = selectedDay || today;
      const k = `${viewDay}-${id}`;
      setCompleted((prev) => {
        const next = { ...prev, [k]: !prev[k] };
        if (authUser) saveCompleted(authUser.uid, next);
        return next;
      });
    },
    [authUser, selectedDay, today]
  );

  const logW = useCallback(
    (w) => {
      const entry = {
        date: new Date().toISOString().split("T")[0],
        weight: parseFloat(w),
        user: profile.name,
      };
      setWeightLog((prev) => {
        const next = [...prev, entry];
        if (authUser) saveWeightLog(authUser.uid, next);
        return next;
      });
    },
    [authUser, profile]
  );

  if (authUser === undefined || loading) {
    return (
      <div className="min-h-screen bg-[#0C0F14] flex items-center justify-center">
        <div className="text-[#4AEDC4] text-sm font-semibold tracking-widest uppercase animate-pulse">
          FitTrack
        </div>
      </div>
    );
  }

  if (!authUser) {
    return (
      <div className="min-h-screen bg-[#0C0F14] flex flex-col items-center justify-center px-6">
        <div className="text-[13px] font-semibold tracking-[3px] text-[#4AEDC4] uppercase mb-4">
          FitTrack
        </div>
        <h1 className="text-4xl font-black text-[#E8EAF0] mb-2">Let's go.</h1>
        <p className="text-[#8B91A0] mb-8 text-[15px]">Sign in to sync your data</p>
        <button
          onClick={login}
          className="w-full max-w-[320px] py-4 px-6 rounded-2xl bg-white/[0.04] border border-white/[0.08] cursor-pointer flex items-center gap-4"
        >
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          <div className="text-left">
            <div className="font-bold text-lg text-[#E8EAF0]">Sign in with Google</div>
            <div className="text-[13px] text-[#8B91A0]">Sync across devices</div>
          </div>
        </button>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#0C0F14] flex flex-col items-center justify-center px-6">
        <div className="text-[13px] font-semibold tracking-[3px] text-[#4AEDC4] uppercase mb-4">
          FitTrack
        </div>
        <h1 className="text-4xl font-black text-[#E8EAF0] mb-2">Who's training?</h1>
        <p className="text-[#8B91A0] mb-8 text-[15px]">Select your profile</p>
        {PROFILES.map((p) => (
          <button
            key={p.name}
            onClick={() => selectProfile(p)}
            className="w-full max-w-[320px] py-5 px-6 mb-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] cursor-pointer flex items-center gap-4"
          >
            <span className="text-[32px]">{p.icon}</span>
            <div className="text-left">
              <div className="font-bold text-lg text-[#E8EAF0]">{p.name}</div>
              <div className="text-[13px] text-[#8B91A0]">{p.goal}</div>
            </div>
          </button>
        ))}
        <button
          onClick={logout}
          className="mt-4 text-xs text-[#5A6070] bg-transparent border-none cursor-pointer"
        >
          Sign out
        </button>
      </div>
    );
  }

  const workouts = profile.name === "Jose" ? JOSE_WORKOUTS : WIFE_WORKOUTS;
  const meals = profile.name === "Jose" ? JOSE_MEALS : WIFE_MEALS;
  const viewDay = selectedDay || today;
  const dw = workouts[viewDay];
  const dm = meals[viewDay];
  const cs = viewDay === today ? getCurrentSlot(dm?.meals || []) : -1;
  const accent = profile.name === "Jose" ? "#4AEDC4" : "#C46B5A";
  const allEx = dw?.blocks?.flatMap((b) => b.exercises) || [];
  const doneCount = allEx.filter((e) => completed[`${viewDay}-${e.id}`]).length;

  return (
    <div className="min-h-screen bg-[#0C0F14] pb-20">
      <div className="flex justify-between items-center px-5 pt-4 pb-3">
        <div>
          <div className="text-[13px] text-[#8B91A0]">{getGreeting()}</div>
          <div className="text-xl font-extrabold">
            {profile.name} <span style={{ color: accent }}>{profile.icon}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setProfile(null);
              if (authUser) saveProfile(authUser.uid, null);
            }}
            className="bg-white/[0.06] border-none rounded-lg px-3 py-1.5 text-[#8B91A0] text-xs cursor-pointer"
          >
            Switch
          </button>
          <button
            onClick={logout}
            className="bg-white/[0.06] border-none rounded-lg px-3 py-1.5 text-[#5A6070] text-xs cursor-pointer"
          >
            Out
          </button>
        </div>
      </div>

      <div className="px-5 pb-4">
        <div className="text-[11px] font-semibold tracking-[2px] uppercase" style={{ color: accent }}>
          {viewDay}{viewDay === today ? " — TODAY" : ""}
        </div>
        <div className="text-[22px] font-extrabold mt-0.5">{dw?.title || "Rest"}</div>
        {dw?.tag && (
          <span
            className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full mt-1 inline-block"
            style={{ background: accent + "20", color: accent }}
          >
            {dw.tag}
          </span>
        )}
      </div>

      <div className="px-4">
        {tab === "today" && (
          <TodayView
            dw={dw}
            viewDay={viewDay}
            today={today}
            completed={completed}
            toggleEx={toggleEx}
            accent={accent}
            allEx={allEx}
            doneCount={doneCount}
          />
        )}
        {tab === "week" && (
          <WeekView
            workouts={workouts}
            today={today}
            accent={accent}
            onSelectDay={(day) => {
              setSelectedDay(day);
              setTab("today");
            }}
          />
        )}
        {tab === "meals" && (
          <MealsView
            meals={meals}
            selectedDay={selectedDay}
            today={today}
            accent={accent}
            onSelectDay={setSelectedDay}
            currentSlot={cs}
            viewDay={viewDay}
          />
        )}
        {tab === "progress" && (
          <ProgressView
            user={authUser}
            profile={profile}
            accent={accent}
            weightLog={weightLog}
            onLogWeight={logW}
          />
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 flex bg-[#13161D] border-t border-white/[0.06] py-2 pb-[max(8px,env(safe-area-inset-bottom))] z-50">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setTab(t.id);
              if (t.id === "today") setSelectedDay(null);
            }}
            className="flex-1 flex flex-col items-center gap-0.5 bg-transparent border-none cursor-pointer py-2"
          >
            <span className="text-lg">{t.icon}</span>
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.5px]"
              style={{ color: tab === t.id ? accent : "#5A6070" }}
            >
              {t.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
