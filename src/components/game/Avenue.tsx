import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react";
import { NearestFilter, RepeatWrapping, TextureLoader } from "three";
import { GROUND_Y, gameSpeed, Z_BACKGROUND } from "./constants";

const MESH_WIDTH = 80;
const MESH_HEIGHT = 12;
const PARALLAX_FACTOR = 0.85;

export function Avenue({ playing }: { playing: boolean }) {
  const texture = useLoader(TextureLoader, "/game/sprite/avenue.png");
  const initialized = useRef(false);

  if (!initialized.current) {
    texture.wrapS = RepeatWrapping;
    texture.magFilter = NearestFilter;
    texture.minFilter = NearestFilter;
    const aspect = texture.image.width / texture.image.height;
    texture.repeat.set(MESH_WIDTH / (MESH_HEIGHT * aspect), 1);
    initialized.current = true;
  }

  useFrame((_, delta) => {
    if (!playing) return;
    texture.offset.x +=
      (gameSpeed.current * PARALLAX_FACTOR * delta * texture.repeat.x) /
      MESH_WIDTH;
  }, -1);

  return (
    <mesh
      position={[0, GROUND_Y + MESH_HEIGHT / 2 + 0.9, Z_BACKGROUND + 0.5]}
      renderOrder={-3}
    >
      <planeGeometry args={[MESH_WIDTH, MESH_HEIGHT]} />
      <meshBasicMaterial
        map={texture}
        transparent
        alphaTest={0.5}
        depthTest={false}
      />
    </mesh>
  );
}
