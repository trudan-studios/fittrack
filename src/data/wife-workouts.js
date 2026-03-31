export const WIFE_WORKOUTS = {
  Monday: {
    title: "Lower Body A",
    tag: "Glutes & Hamstrings",
    duration: "~50 min",
    blocks: [
      {
        name: "Lower Body A",
        time: "50 min",
        warmup: "5 min incline walk + 10 squats + 10 bridges",
        exercises: [
          { id: "w1", name: "Glute Bridge (BW)", sets: 3, reps: "15-20", rest: "60s", notes: "Progress to hip thrust Phase 2", demo: "glute+bridge+form+women" },
          { id: "w2", name: "Romanian Deadlift (DB)", sets: 3, reps: "12-15", rest: "60s", notes: "Hinge at hips", demo: "dumbbell+romanian+deadlift+women" },
          { id: "w3", name: "Leg Curl Machine", sets: 3, reps: "12-15", rest: "60s", notes: "Slow on the way down", demo: "leg+curl+machine+form" },
          { id: "w4", name: "Glute Kickback Machine", sets: 3, reps: "12-15/leg", rest: "45s", notes: "Squeeze glute at top", demo: "glute+kickback+machine+women" },
          { id: "w5", name: "Stationary Lunges (BW)", sets: 3, reps: "10/leg", rest: "60s", notes: "Add DBs Phase 2", demo: "stationary+lunge+beginner+women" },
        ],
      },
    ],
  },
  Tuesday: {
    title: "Upper Body A",
    tag: "Shoulders, Back & Biceps",
    duration: "~50 min",
    blocks: [
      {
        name: "Upper Body A",
        time: "50 min",
        warmup: "5 min rowing + arm circles",
        exercises: [
          { id: "w6", name: "Lat Pulldown", sets: 3, reps: "12-15", rest: "60s", demo: "lat+pulldown+women" },
          { id: "w7", name: "Seated Cable Row", sets: 3, reps: "12-15", rest: "60s", demo: "seated+cable+row+form" },
          { id: "w8", name: "DB Shoulder Press", sets: 3, reps: "12-15", rest: "60s", demo: "dumbbell+shoulder+press+women" },
          { id: "w9", name: "DB Lateral Raises", sets: 3, reps: "12-15", rest: "45s", demo: "dumbbell+lateral+raise+women" },
          { id: "w10", name: "DB Bicep Curls", sets: 3, reps: "12-15", rest: "45s", demo: "dumbbell+bicep+curl+women" },
          { id: "w11", name: "DB Reverse Fly", sets: 3, reps: "12-15", rest: "45s", demo: "dumbbell+reverse+fly+women" },
        ],
      },
    ],
  },
  Wednesday: {
    title: "Active Recovery",
    tag: "Cardio & Mobility",
    duration: "~35 min",
    blocks: [
      {
        name: "Active Recovery",
        time: "35 min",
        exercises: [
          { id: "w12", name: "Cardio (walk/cycle/elliptical)", sets: 1, reps: "20-25 min", rest: "-", notes: "Conversational pace" },
          { id: "w13", name: "Foam rolling", sets: 1, reps: "5 min", rest: "-", notes: "Quads, hams, glutes, back" },
          { id: "w14", name: "Hip opener stretches", sets: 1, reps: "5 min", rest: "-", notes: "90/90, pigeon, squat hold" },
          { id: "w15", name: "Shoulder mobility", sets: 1, reps: "5 min", rest: "-", notes: "Cat-cow, thoracic rotations" },
        ],
      },
    ],
  },
  Thursday: {
    title: "Lower Body B",
    tag: "Quads, Glutes & Calves",
    duration: "~50 min",
    blocks: [
      {
        name: "Lower Body B",
        time: "50 min",
        warmup: "5 min bike + 10 squats + leg swings",
        exercises: [
          { id: "w16", name: "Leg Press", sets: 3, reps: "12-15", rest: "60s", notes: "Feet high+wide for glutes", demo: "leg+press+women+glutes" },
          { id: "w17", name: "Goblet Squat (DB)", sets: 3, reps: "12-15", rest: "60s", demo: "goblet+squat+form" },
          { id: "w18", name: "Smith Machine Squat", sets: 3, reps: "12-15", rest: "60s", demo: "smith+machine+squat+women" },
          { id: "w19", name: "Leg Extension", sets: 3, reps: "12-15", rest: "45s", demo: "leg+extension+form" },
          { id: "w20", name: "Standing Calf Raises", sets: 3, reps: "15-20", rest: "45s", demo: "calf+raise+form" },
          { id: "w21", name: "Hip Abductor Machine", sets: 3, reps: "15-20", rest: "45s", demo: "hip+abductor+machine+women" },
        ],
      },
    ],
  },
  Friday: {
    title: "Upper Body B + Core",
    tag: "Chest, Shoulders, Triceps",
    duration: "~55 min",
    blocks: [
      {
        name: "Upper Body B",
        time: "40 min",
        warmup: "5 min cardio + push-ups",
        exercises: [
          { id: "w22", name: "Chest Press Machine", sets: 3, reps: "12-15", rest: "60s", demo: "chest+press+machine+women" },
          { id: "w23", name: "Pec Deck Machine", sets: 3, reps: "12-15", rest: "60s", demo: "pec+deck+machine+women" },
          { id: "w24", name: "Arnold Press (DB)", sets: 3, reps: "12-15", rest: "60s", demo: "arnold+press+women" },
          { id: "w25", name: "Tricep Press Machine", sets: 3, reps: "12-15", rest: "45s", demo: "tricep+press+machine+women" },
          { id: "w26", name: "DB OH Tricep Extension", sets: 3, reps: "12-15", rest: "45s", demo: "dumbbell+overhead+tricep+extension" },
        ],
      },
      {
        name: "Core Circuit",
        time: "10 min",
        warmup: "3 rounds, 60s between rounds",
        exercises: [
          { id: "w27", name: "Plank Hold", sets: 3, reps: "30-45s", rest: "0s→", demo: "plank+form" },
          { id: "w28", name: "Bicycle Crunches", sets: 3, reps: "15/side", rest: "0s→", demo: "bicycle+crunch+form" },
          { id: "w29", name: "Dead Bugs", sets: 3, reps: "10/side", rest: "0s→", demo: "dead+bug+form" },
          { id: "w30", name: "DB Russian Twists", sets: 3, reps: "12/side", rest: "60s", demo: "russian+twist+form" },
        ],
      },
    ],
  },
  Saturday: {
    title: "Rest Day",
    tag: "Recovery",
    duration: "No training",
    isRest: true,
    blocks: [],
  },
  Sunday: {
    title: "Rest Day",
    tag: "Recovery",
    duration: "No training",
    isRest: true,
    blocks: [],
  },
};
