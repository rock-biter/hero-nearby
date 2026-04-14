import { forwardRef, useCallback, useState } from "react";
import { audioManager } from "./AudioManager";
import { CABLES_SPRITE } from "./constants";
import { Obstacle, type ObstacleHandle } from "./Obstacle";
import type { GameStats } from "./useGameStats";
import { useSprite } from "./useSprite";

interface CablesProps {
  id: number;
  speedFactor?: number;
  playing: boolean;
  onFreeze: (id: number) => void;
  onStat?: (key: keyof GameStats) => void;
  renderOrder?: number;
}

const SIZE = 2;
const COLLIDER_HEIGHT = 1.2;
const MESH_SIZE = 2.5;
const MESH_OFFSET_Y = -((SIZE - COLLIDER_HEIGHT) / 2) + 0.3;

function CablesSprite({ frozen }: { frozen: boolean }) {
  const animation = frozen ? "frozen" : "idle";
  const texture = useSprite(
    CABLES_SPRITE,
    animation,
    4,
    frozen ? 0 : undefined,
  );

  return (
    <mesh position={[0, MESH_OFFSET_Y, 0]}>
      <planeGeometry args={[MESH_SIZE, MESH_SIZE]} />
      <meshBasicMaterial map={texture} transparent alphaTest={0.5} />
    </mesh>
  );
}

export const Cables = forwardRef<ObstacleHandle, CablesProps>(function Cables(
  { id, speedFactor = 1, playing, onFreeze, onStat, renderOrder = 0 },
  ref,
) {
  const [frozen, setFrozen] = useState(false);

  const handleActivate = useCallback(() => {
    setFrozen(false);
  }, []);

  const handleHit = useCallback(() => {
    setFrozen(true);
    audioManager.playSfx("slideUp");
    onStat?.("cablesSlid");
  }, [onStat]);

  return (
    <Obstacle
      ref={ref}
      id={id}
      width={SIZE}
      height={COLLIDER_HEIGHT}
      speedFactor={speedFactor}
      playing={playing}
      onFreeze={onFreeze}
      onActivate={handleActivate}
      onHit={handleHit}
      renderOrder={renderOrder}
    >
      <CablesSprite frozen={frozen} />
    </Obstacle>
  );
});
