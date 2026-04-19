import { useCallback, useRef, useState } from "react";
import { audioManager } from "./AudioManager";

export interface ScoreManager {
  score: number;
  distance: number;
  addDistance: (meters: number) => void;
  addBonus: (points: number) => void;
  reset: () => void;
}

export function useScore(): ScoreManager {
  const scoreRef = useRef(0);
  const distanceRef = useRef(0);
  const [score, setScore] = useState(0);
  const [distance, setDistance] = useState(0);

  const flush = useCallback(() => {
    const rounded = Math.floor(scoreRef.current);
    setScore(rounded);
    setDistance(Math.floor(distanceRef.current));
  }, []);

  const addDistance = useCallback(
    (meters: number) => {
      scoreRef.current += meters;
      distanceRef.current += meters;
      flush();
    },
    [flush],
  );

  const addBonus = useCallback(
    (points: number) => {
      scoreRef.current += points;
      flush();
      audioManager.playSfx("ding");
    },
    [flush],
  );

  const reset = useCallback(() => {
    scoreRef.current = 0;
    distanceRef.current = 0;
    setScore(0);
    setDistance(0);
  }, []);

  return { score, distance, addDistance, addBonus, reset };
}
