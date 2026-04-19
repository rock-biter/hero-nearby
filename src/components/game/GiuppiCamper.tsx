import { useFrame, useLoader } from "@react-three/fiber";
import { CuboidCollider } from "@react-three/rapier";
import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import { NearestFilter, TextureLoader } from "three";
import { audioManager } from "./AudioManager";
import { GroundObstacle } from "./GroundObstacle";
import type { ObstacleHandle } from "./Obstacle";
import { Points, type PointsHandle } from "./Points";

import type { GameStats } from "./useGameStats";

export interface CamperHandle {
  activate(x: number, hitCount?: number): void;
  freeze(): void;
}

interface GiuppiCamperProps {
  id: number;
  speedFactor?: number;
  playing: boolean;
  onFreeze: (id: number) => void;
  onCamperHit?: () => void;
  addBonus?: (points: number) => void;
  onStat?: (key: keyof GameStats) => void;
  bonusPoints?: number;
  renderOrder?: number;
}

const WIDTH = 8;
const HEIGHT = 4.5;
const FRONT_SENSOR_HEIGHT = HEIGHT - 0.9;
const FRONT_SENSOR_THICKNESS = 0.4;
const CABIN_WIDTH = WIDTH * 0.55;
const BODY_WIDTH = WIDTH - CABIN_WIDTH;
const CABIN_DROP = 0.25;

const FRAMES = 3;

function GiuppiCamperSprite({ frame }: { frame: number }) {
  const baseTexture = useLoader(
    TextureLoader,
    "/game/sprite/giuppi-camper.png",
  );
  const frameRef = useRef(frame);
  frameRef.current = frame;

  const texture = useMemo(() => {
    const clone = baseTexture.clone();
    clone.magFilter = NearestFilter;
    clone.minFilter = NearestFilter;
    clone.repeat.set(1 / FRAMES, 1);
    return clone;
  }, [baseTexture]);

  useFrame(() => {
    texture.offset.set(frameRef.current / FRAMES, 0);
  });

  return (
    <mesh>
      <planeGeometry args={[WIDTH, HEIGHT]} />
      <meshBasicMaterial
        map={texture}
        transparent
        alphaTest={0.5}
        depthTest={false}
      />
    </mesh>
  );
}

export const GiuppiCamper = forwardRef<CamperHandle, GiuppiCamperProps>(
  function GiuppiCamper(
    {
      id,
      speedFactor = 1,
      playing,
      onFreeze,
      onCamperHit,
      addBonus,
      onStat,
      bonusPoints = 500,
      renderOrder = 0,
    },
    ref,
  ) {
    const groundRef = useRef<ObstacleHandle>(null);
    const pointsRef = useRef<PointsHandle>(null);
    const walkedRef = useRef(false);
    const hitCountRef = useRef(0);
    const [hitCount, setHitCount] = useState(0);

    useImperativeHandle(ref, () => ({
      activate(x: number, hits = 0) {
        hitCountRef.current = hits;
        setHitCount(hits);
        walkedRef.current = false;
        pointsRef.current?.reset();
        groundRef.current?.activate(x);
      },
      freeze() {
        groundRef.current?.freeze();
      },
    }));

    const handleHit = useCallback(() => {
      const prev = hitCountRef.current;
      const next = Math.min(prev + 1, FRAMES - 1);
      hitCountRef.current = next;
      setHitCount(next);
      if (next === FRAMES - 1 && prev < FRAMES - 1) {
        onStat?.("camperDestroyed");
      }
      audioManager.playSfx("crash");
      onCamperHit?.();
    }, [onCamperHit, onStat]);

    const handleWalkOn = useCallback(() => {
      audioManager.playSfx("punch");
      if (walkedRef.current) return;
      walkedRef.current = true;
      addBonus?.(bonusPoints);
      pointsRef.current?.trigger();
      onStat?.("camperJumped");
    }, [addBonus, bonusPoints, onStat]);

    const handleFreeze = useCallback(
      (fid: number) => {
        walkedRef.current = false;
        pointsRef.current?.reset();
        onFreeze(fid);
      },
      [onFreeze],
    );

    return (
      <GroundObstacle
        ref={groundRef}
        id={id}
        height={HEIGHT}
        speedFactor={speedFactor}
        playing={playing}
        onFreeze={handleFreeze}
        onHit={handleHit}
        onWalkOn={handleWalkOn}
        renderOrder={renderOrder}
        colliders={
          <>
            {/* Left solid body (cabin) – slightly lower */}
            <CuboidCollider
              args={[
                CABIN_WIDTH / 2 - FRONT_SENSOR_THICKNESS / 2,
                HEIGHT / 2,
                0.25,
              ]}
              position={[
                -(WIDTH - CABIN_WIDTH) / 2 + FRONT_SENSOR_THICKNESS / 2,
                0,
                0,
              ]}
            />
            {/* Right solid body (main body) */}
            <CuboidCollider
              args={[BODY_WIDTH / 2, HEIGHT / 2 - CABIN_DROP, 0.25]}
              position={[CABIN_WIDTH / 2, -CABIN_DROP, 0]}
            />
            {/* Front sensor – deadly, slightly shorter so player clears it from above */}
            <CuboidCollider
              args={[FRONT_SENSOR_THICKNESS / 2, FRONT_SENSOR_HEIGHT / 2, 0.25]}
              position={[
                -WIDTH / 2 + FRONT_SENSOR_THICKNESS / 2,
                -(HEIGHT - FRONT_SENSOR_HEIGHT) / 2,
                0,
              ]}
              sensor
            />
          </>
        }
      >
        <GiuppiCamperSprite frame={hitCount} />
        <Points ref={pointsRef} points={500} position={[0, HEIGHT / 2, 0]} />
      </GroundObstacle>
    );
  },
);
