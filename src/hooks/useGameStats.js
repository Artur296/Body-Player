import { useState, useCallback } from "react";
import { loadStats, recordGameResult, resetStats } from "../utils/storage";

export function useGameStats() {
  const [stats, setStats] = useState(() => loadStats());

  const saveResult = useCallback((result) => {
    const updated = recordGameResult(result);
    setStats(updated);
    return updated;
  }, []);

  const reset = useCallback(() => {
    resetStats();
    setStats(loadStats());
  }, []);

  const refresh = useCallback(() => {
    setStats(loadStats());
  }, []);

  return { stats, saveResult, reset, refresh };
}
