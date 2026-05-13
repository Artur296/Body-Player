const STORAGE_KEY = "bodyplay_stats";

function defaultStats() {
  return {
    bestScore: 0,
    lastScore: 0,
    gamesPlayed: 0,
    totalPlayTime: 0,
    gestureCounts: {
      lean_left: 0,
      lean_right: 0,
      right_hand_up: 0,
      left_hand_up: 0,
      both_hands_up: 0,
      squat: 0,
    },
    sessions: [],
  };
}

export function loadStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultStats();
    return { ...defaultStats(), ...JSON.parse(raw) };
  } catch {
    return defaultStats();
  }
}

export function saveStats(stats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    console.warn("Could not save stats:", e);
  }
}

export function recordGameResult(result) {
  const stats = loadStats();
  stats.gamesPlayed += 1;
  stats.lastScore = result.score;
  stats.totalPlayTime += result.duration || 0;
  if (result.score > stats.bestScore) stats.bestScore = result.score;

  if (result.gestureCounts) {
    for (const [gesture, count] of Object.entries(result.gestureCounts)) {
      if (stats.gestureCounts[gesture] !== undefined) {
        stats.gestureCounts[gesture] += count;
      }
    }
  }

  stats.sessions.unshift({
    score: result.score,
    duration: result.duration,
    date: new Date().toISOString(),
    difficulty: result.difficulty || "normal",
  });
  if (stats.sessions.length > 20) stats.sessions = stats.sessions.slice(0, 20);

  saveStats(stats);
  return stats;
}

export function resetStats() {
  saveStats(defaultStats());
}
