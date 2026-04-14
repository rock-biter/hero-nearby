import { BOSS_SPRITE, Z_GROUND, Z_OBSTACLE } from "./constants";
import { useSprite } from "./useSprite";

interface BossProps {
  stomped: boolean;
  position?: [number, number, number];
}

const MESH_SIZE = 3.5;
// Boss is rendered behind obstacles but in front of ground
const BOSS_Z_OFFSET = Z_GROUND - Z_OBSTACLE;

export function Boss({ stomped, position = [0, 0, 0] }: BossProps) {
  const animation = stomped ? "stomped" : "idle";
  const texture = useSprite(BOSS_SPRITE, animation, 1, 0);

  return (
    <mesh
      position={[position[0], position[1], position[2] + BOSS_Z_OFFSET]}
      renderOrder={-1}
    >
      <planeGeometry args={[MESH_SIZE, MESH_SIZE]} />
      <meshBasicMaterial
        map={texture}
        transparent
        alphaTest={0.5}
        depthTest={false}
      />
    </mesh>
  );
}
