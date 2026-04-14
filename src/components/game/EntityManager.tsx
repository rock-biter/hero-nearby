import { useFrame } from "@react-three/fiber";
import { useCallback, useEffect, useRef } from "react";
import { Cables } from "./Cables";
import {
  BASE_GAME_SPEED,
  gameSpeed,
  OBSTACLE_SPAWN_X,
  SPAWN_DISTANCE_INTERVAL,
} from "./constants";
import type { GameState } from "./DinoGame";
import { type CamperHandle, GiuppiCamper } from "./GiuppiCamper";
import type { ObstacleHandle } from "./Obstacle";
import { Printer } from "./Printer";
import type { GameStats } from "./useGameStats";
import { WalkingElder } from "./WalkingElder";

interface EntityManagerProps {
  gameState: GameState;
  addDistance: (meters: number) => void;
  addBonus: (points: number) => void;
  onStat: (key: keyof GameStats) => void;
}

const OBSTACLE_POOL_SIZE = 2;
const PRINTER_POOL_SIZE = 2;

const CAMPER_MILESTONES = [150, 250, 500, 1000, 2500];
const CAMPER_RECURRING_INTERVAL = 2500;
const CAMPER_SAFE_GAP = 20;

const ELDER_MILESTONES = [80, 205, 432];
const ELDER_RECURRING_INTERVAL = 217;
const ELDER_SAFE_GAP = 15;
const ELDER_SPAWN_JITTER = 40;

const ELDER_FEMALE_MILESTONES = [132, 284, 523];
const ELDER_FEMALE_RECURRING_INTERVAL = 195;
const ELDER_FEMALE_SPAWN_JITTER = 40;

function shuffle(arr: number[]) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getNextMilestone(
  distance: number,
  milestones: number[],
  recurringInterval: number,
  jitter = 0,
): number {
  for (const m of milestones) {
    if (distance < m) return m;
  }
  const last = milestones[milestones.length - 1];
  const past = distance - last;
  const base =
    last + (Math.floor(past / recurringInterval) + 1) * recurringInterval;
  const offset =
    jitter > 0 ? Math.floor(Math.random() * jitter * 2) - jitter : 0;
  return base + offset;
}

export function EntityManager({
  gameState,
  addDistance,
  addBonus,
  onStat,
}: EntityManagerProps) {
  const obstacleRefs = useRef<(ObstacleHandle | null)[]>([]);
  const camperRef = useRef<CamperHandle | null>(null);
  const elderRef = useRef<ObstacleHandle | null>(null);
  const elderFemaleRef = useRef<ObstacleHandle | null>(null);
  const totalPool = OBSTACLE_POOL_SIZE + PRINTER_POOL_SIZE;
  const queueRef = useRef<number[]>(shuffle([...Array(totalPool).keys()]));
  const distanceRef = useRef(0);
  const nextSpawnDistanceRef = useRef(SPAWN_DISTANCE_INTERVAL);
  const nextCamperDistanceRef = useRef(CAMPER_MILESTONES[0]);
  const nextElderDistanceRef = useRef(ELDER_MILESTONES[0]);
  const nextElderFemaleDistanceRef = useRef(ELDER_FEMALE_MILESTONES[0]);
  const hitCamperMilestonesRef = useRef(new Map<number, number>());
  const currentCamperMilestoneRef = useRef(0);

  const running = gameState === "running";

  // Reset only when returning to idle (not during dying)
  useEffect(() => {
    if (gameState === "idle") {
      distanceRef.current = 0;
      nextSpawnDistanceRef.current = SPAWN_DISTANCE_INTERVAL;
      nextCamperDistanceRef.current = CAMPER_MILESTONES[0];
      nextElderDistanceRef.current = ELDER_MILESTONES[0];
      nextElderFemaleDistanceRef.current = ELDER_FEMALE_MILESTONES[0];
      for (const handle of obstacleRefs.current) {
        handle?.freeze();
      }
      camperRef.current?.freeze();
      elderRef.current?.freeze();
      elderFemaleRef.current?.freeze();
      queueRef.current = shuffle([...Array(totalPool).keys()]);
      gameSpeed.current = BASE_GAME_SPEED;
    }
  }, [gameState, totalPool]);

  const handleFreeze = useCallback((id: number) => {
    queueRef.current.push(id);
  }, []);

  useFrame((_, delta) => {
    if (!running) return;

    // Logarithmic speed increase: starts flat, grows gently
    gameSpeed.current =
      BASE_GAME_SPEED * (1 + 0.25 * Math.log(1 + distanceRef.current / 400));

    const distance = gameSpeed.current * delta;
    distanceRef.current += distance;
    addDistance(distance);

    // Spawn regular obstacles (skip if too close to camper milestone)
    if (
      distanceRef.current >= nextSpawnDistanceRef.current &&
      queueRef.current.length > 0
    ) {
      const distToCamper = nextCamperDistanceRef.current - distanceRef.current;
      if (distToCamper >= 0 && distToCamper < CAMPER_SAFE_GAP) {
        // Too close to an upcoming camper, delay this obstacle
        nextSpawnDistanceRef.current =
          nextCamperDistanceRef.current + CAMPER_SAFE_GAP;
      } else {
        const id = queueRef.current.shift()!;
        obstacleRefs.current[id]?.activate(OBSTACLE_SPAWN_X);
        nextSpawnDistanceRef.current += SPAWN_DISTANCE_INTERVAL;
      }
    }

    // Spawn camper at milestones
    if (distanceRef.current >= nextCamperDistanceRef.current) {
      const milestone = nextCamperDistanceRef.current;
      currentCamperMilestoneRef.current = milestone;
      const hits = hitCamperMilestonesRef.current.get(milestone) ?? 0;
      camperRef.current?.activate(OBSTACLE_SPAWN_X, hits);
      nextCamperDistanceRef.current = getNextMilestone(
        distanceRef.current,
        CAMPER_MILESTONES,
        CAMPER_RECURRING_INTERVAL,
      );
      // Push next obstacle spawn after the camper
      const minNext = distanceRef.current + CAMPER_SAFE_GAP;
      if (nextSpawnDistanceRef.current < minNext) {
        nextSpawnDistanceRef.current = minNext;
      }
    }

    // Spawn elder at milestones
    if (distanceRef.current >= nextElderDistanceRef.current) {
      elderRef.current?.activate(OBSTACLE_SPAWN_X);
      nextElderDistanceRef.current = getNextMilestone(
        distanceRef.current,
        ELDER_MILESTONES,
        ELDER_RECURRING_INTERVAL,
        ELDER_SPAWN_JITTER,
      );
      const minNext = distanceRef.current + ELDER_SAFE_GAP;
      if (nextSpawnDistanceRef.current < minNext) {
        nextSpawnDistanceRef.current = minNext;
      }
    }

    // Spawn female elder at milestones
    if (distanceRef.current >= nextElderFemaleDistanceRef.current) {
      elderFemaleRef.current?.activate(OBSTACLE_SPAWN_X);
      nextElderFemaleDistanceRef.current = getNextMilestone(
        distanceRef.current,
        ELDER_FEMALE_MILESTONES,
        ELDER_FEMALE_RECURRING_INTERVAL,
        ELDER_FEMALE_SPAWN_JITTER,
      );
      const minNext = distanceRef.current + ELDER_SAFE_GAP;
      if (nextSpawnDistanceRef.current < minNext) {
        nextSpawnDistanceRef.current = minNext;
      }
    }
  }, -1);

  return (
    <>
      {Array.from({ length: OBSTACLE_POOL_SIZE }, (_, i) => (
        <Cables
          key={i}
          id={i}
          ref={(el) => {
            obstacleRefs.current[i] = el;
          }}
          playing={running}
          onFreeze={handleFreeze}
          onStat={onStat}
        />
      ))}
      {Array.from({ length: PRINTER_POOL_SIZE }, (_, i) => (
        <Printer
          key={`printer-${i}`}
          id={OBSTACLE_POOL_SIZE + i}
          ref={(el) => {
            obstacleRefs.current[OBSTACLE_POOL_SIZE + i] = el;
          }}
          playing={running}
          onFreeze={handleFreeze}
          addBonus={addBonus}
          onStat={onStat}
        />
      ))}
      <GiuppiCamper
        ref={(el) => {
          camperRef.current = el;
        }}
        id={totalPool}
        playing={running}
        onFreeze={() => {}}
        onCamperHit={() => {
          const m = currentCamperMilestoneRef.current;
          const prev = hitCamperMilestonesRef.current.get(m) ?? 0;
          hitCamperMilestonesRef.current.set(m, prev + 1);
        }}
        addBonus={addBonus}
        onStat={onStat}
      />
      <WalkingElder
        ref={(el) => {
          elderRef.current = el;
        }}
        id={totalPool + 1}
        playing={running}
        onFreeze={() => {}}
        addBonus={addBonus}
        onStat={onStat}
      />
      <WalkingElder
        ref={(el) => {
          elderFemaleRef.current = el;
        }}
        id={totalPool + 2}
        gender="female"
        playing={running}
        onFreeze={() => {}}
        addBonus={addBonus}
        onStat={onStat}
      />
    </>
  );
}
