import { forwardRef, useEffect, useRef } from "react";
import { audioManager } from "./AudioManager";
import { Boss } from "./Boss";
import { BouncyObstacle } from "./BouncyObstacle";
import { PRINTER_SPRITE } from "./constants";
import type { ObstacleHandle } from "./Obstacle";
import { Points, type PointsHandle } from "./Points";
import type { GameStats } from "./useGameStats";
import { useSprite } from "./useSprite";

interface PrinterProps {
  id: number;
  speedFactor?: number;
  playing: boolean;
  onFreeze: (id: number) => void;
  bonusPoints?: number;
  addBonus?: (points: number) => void;
  onStat?: (key: keyof GameStats) => void;
  renderOrder?: number;
}

const SIZE = 2;
const MESH_SIZE = 2.5;
const MESH_OFFSET_Y = (MESH_SIZE - SIZE) / 2;

function PrinterSprite({ stomped }: { stomped: boolean }) {
  const animation = stomped ? "stomped" : "idle";
  const texture = useSprite(PRINTER_SPRITE, animation, 1, 0);
  const pointsRef = useRef<PointsHandle>(null);

  useEffect(() => {
    if (stomped) {
      pointsRef.current?.trigger();
    } else {
      pointsRef.current?.reset();
    }
  }, [stomped]);

  return (
    <mesh position={[0, MESH_OFFSET_Y, 0]}>
      <planeGeometry args={[MESH_SIZE, MESH_SIZE]} />
      <meshBasicMaterial map={texture} transparent alphaTest={0.5} />
      <Boss stomped={stomped} position={[-1.8, 1, 0]} />
      <Points ref={pointsRef} points={100} position={[0, MESH_SIZE / 2, 0]} />
    </mesh>
  );
}

export const Printer = forwardRef<ObstacleHandle, PrinterProps>(
  function Printer(
    {
      id,
      speedFactor = 1,
      playing,
      onFreeze,
      bonusPoints = 100,
      addBonus,
      onStat,
      renderOrder = 0,
    },
    ref,
  ) {
    return (
      <BouncyObstacle
        ref={ref}
        id={id}
        width={SIZE}
        height={SIZE}
        speedFactor={speedFactor}
        playing={playing}
        onFreeze={onFreeze}
        onStomp={() => {
          addBonus?.(bonusPoints);
          onStat?.("printerFixed");
        }}
        onHit={() => audioManager.playSfx("punch")}
        renderOrder={renderOrder}
      >
        {(stomped) => <PrinterSprite stomped={stomped} />}
      </BouncyObstacle>
    );
  },
);
