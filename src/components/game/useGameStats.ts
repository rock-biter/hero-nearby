import { useCallback, useRef, useState } from "react";

export interface GameStats {
  printerFixed: number;
  elderHelped: number;
  camperJumped: number;
  cablesSlid: number;
  elderCrushed: number;
  camperDestroyed: number;
  playerDeaths: number;
}

const INITIAL_STATS: GameStats = {
  printerFixed: 0,
  elderHelped: 0,
  camperJumped: 0,
  cablesSlid: 0,
  elderCrushed: 0,
  camperDestroyed: 0,
  playerDeaths: 0,
};

export function useGameStats() {
  const [stats, setStats] = useState<GameStats>(INITIAL_STATS);
  const statsRef = useRef(stats);
  statsRef.current = stats;

  const increment = useCallback((key: keyof GameStats) => {
    setStats((prev) => ({ ...prev, [key]: prev[key] + 1 }));
  }, []);

  const reset = useCallback(() => {
    setStats((prev) => ({
      ...INITIAL_STATS,
      playerDeaths: prev.playerDeaths,
      cablesSlid: prev.cablesSlid,
      elderCrushed: prev.elderCrushed,
      camperDestroyed: prev.camperDestroyed,
    }));
  }, []);

  return { stats, increment, reset };
}
