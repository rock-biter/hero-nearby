import { useFrame, useLoader } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Mesh } from "three";
import { NearestFilter, TextureLoader } from "three";
import { GROUND_Y, gameSpeed, Z_OBSTACLE } from "./constants";

const SIGNAL_HEIGHT = 4;
const SCREEN_LEFT = -25;
const START_X = 10;

export function Signal({ playing }: { playing: boolean }) {
  const meshRef = useRef<Mesh>(null);
  const posRef = useRef(START_X);
  const visibleRef = useRef(true);

  const texture = useLoader(TextureLoader, "/game/sprite/signal.png");

  useEffect(() => {
    texture.magFilter = NearestFilter;
    texture.minFilter = NearestFilter;
    texture.needsUpdate = true;
  }, [texture]);

  const width = useMemo(() => {
    const aspect = texture.image.width / texture.image.height;
    return SIGNAL_HEIGHT * aspect;
  }, [texture]);

  useFrame((_, delta) => {
    if (!playing || !visibleRef.current) return;

    posRef.current -= gameSpeed.current * delta;

    if (posRef.current < SCREEN_LEFT - width / 2) {
      visibleRef.current = false;
      if (meshRef.current) meshRef.current.visible = false;
      return;
    }

    if (meshRef.current) {
      meshRef.current.position.x = posRef.current;
    }
  }, -1);

  return (
    <mesh
      ref={meshRef}
      position={[START_X, GROUND_Y + SIGNAL_HEIGHT / 2 + 0.5, Z_OBSTACLE]}
      renderOrder={5}
    >
      <planeGeometry args={[width, SIGNAL_HEIGHT]} />
      <meshBasicMaterial
        map={texture}
        transparent
        alphaTest={0.5}
        depthTest={false}
      />
    </mesh>
  );
}
