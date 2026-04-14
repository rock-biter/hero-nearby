import { useFrame, useLoader } from "@react-three/fiber";
import { CuboidCollider, RigidBody } from "@react-three/rapier";
import { useRef } from "react";
import { NearestFilter, RepeatWrapping, TextureLoader } from "three";
import { GROUND_HEIGHT, GROUND_Y, gameSpeed, Z_GROUND } from "./constants";

const GROUND_WIDTH = 80;
const MESH_OVERFLOW = 1.6;
const MESH_HEIGHT = GROUND_HEIGHT;

export function Ground({ playing }: { playing: boolean }) {
  const texture = useLoader(TextureLoader, "/game/sprite/ground-03.png");
  const initialized = useRef(false);

  if (!initialized.current) {
    texture.wrapS = RepeatWrapping;
    // texture.wrapT = RepeatWrapping
    texture.magFilter = NearestFilter;
    texture.minFilter = NearestFilter;
    const aspect = texture.image.width / texture.image.height;
    texture.repeat.set((1 * GROUND_WIDTH) / (MESH_HEIGHT * aspect), 1);
    initialized.current = true;
  }

  useFrame((_, delta) => {
    if (!playing) return;
    texture.offset.x +=
      (gameSpeed.current * delta * texture.repeat.x) / GROUND_WIDTH;
  }, -1);

  return (
    <RigidBody
      type="fixed"
      position={[0, GROUND_Y - GROUND_HEIGHT / 2, 0]}
      colliders={false}
    >
      <CuboidCollider args={[GROUND_WIDTH / 2, GROUND_HEIGHT / 2, 0.5]} />
      <mesh
        position={[
          0,
          MESH_OVERFLOW + GROUND_HEIGHT / 2 - MESH_HEIGHT / 2,
          Z_GROUND,
        ]}
        renderOrder={-2}
      >
        <planeGeometry args={[GROUND_WIDTH, MESH_HEIGHT]} />
        <meshBasicMaterial map={texture} transparent alphaTest={0.5} />
      </mesh>
    </RigidBody>
  );
}
