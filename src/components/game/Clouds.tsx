import { useFrame, useLoader } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Mesh } from "three";
import { NearestFilter, TextureLoader } from "three";
import { gameSpeed, Z_BACKGROUND } from "./constants";

const CLOUD_TEXTURES = [
  "/game/sprite/cloud-01.png",
  "/game/sprite/cloud-02.png",
];

const SCREEN_LEFT = -30;
const SCREEN_RIGHT = 30;
const RESPAWN_MARGIN = 10;

/** Base drift speed when game is idle */
const BASE_SPEED = 1.5;

/** Layer configs: far → near */
const LAYERS = [
  {
    scale: 1.2,
    speedFactor: 0.25,
    z: Z_BACKGROUND - 3,
    renderOrder: -6,
    yMin: 5,
    yMax: 7,
  },
  {
    scale: 2.0,
    speedFactor: 0.45,
    z: Z_BACKGROUND - 2,
    renderOrder: -5,
    yMin: 4,
    yMax: 6,
  },
  {
    scale: 3.0,
    speedFactor: 0.65,
    z: Z_BACKGROUND - 1,
    renderOrder: -4,
    yMin: 3,
    yMax: 5,
  },
];

interface CloudInstance {
  x: number;
  y: number;
  layer: number;
  spriteIndex: number;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function initClouds(): CloudInstance[] {
  const clouds: CloudInstance[] = [];
  // 2 clouds per layer = 6 total
  for (let layer = 0; layer < 3; layer++) {
    for (let i = 0; i < 2; i++) {
      const seed = layer * 10 + i;
      const cfg = LAYERS[layer];
      clouds.push({
        x:
          SCREEN_LEFT +
          seededRandom(seed) * (SCREEN_RIGHT - SCREEN_LEFT + RESPAWN_MARGIN),
        y: cfg.yMin + seededRandom(seed + 100) * (cfg.yMax - cfg.yMin),
        layer,
        spriteIndex: (layer + i) % 2,
      });
    }
  }
  return clouds;
}

function CloudMesh({
  cloud,
  playing,
}: {
  cloud: CloudInstance;
  playing: boolean;
}) {
  const meshRef = useRef<Mesh>(null);
  const posRef = useRef(cloud.x);
  const texture = useLoader(TextureLoader, CLOUD_TEXTURES[cloud.spriteIndex]);

  useEffect(() => {
    texture.magFilter = NearestFilter;
    texture.minFilter = NearestFilter;
    texture.needsUpdate = true;
  }, [texture]);

  const cfg = LAYERS[cloud.layer];
  const { width, height } = useMemo(() => {
    const aspect = texture.image.width / texture.image.height;
    const h = cfg.scale;
    return { width: h * aspect, height: h };
  }, [texture, cfg.scale]);

  useFrame((_, delta) => {
    const speed =
      BASE_SPEED * cfg.speedFactor +
      (playing ? gameSpeed.current * cfg.speedFactor * 0.4 : 0);
    posRef.current -= speed * delta;

    // Recycle: when fully off-screen left, respawn to the right
    if (posRef.current < SCREEN_LEFT - width / 2) {
      posRef.current =
        SCREEN_RIGHT + RESPAWN_MARGIN * seededRandom(posRef.current * 37);
    }

    if (meshRef.current) {
      meshRef.current.position.x = posRef.current;
    }
  }, -2);

  return (
    <mesh
      ref={meshRef}
      position={[cloud.x, cloud.y, cfg.z]}
      renderOrder={cfg.renderOrder}
    >
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        map={texture}
        transparent
        alphaTest={0.5}
        depthTest={false}
      />
    </mesh>
  );
}

export function Clouds({ playing }: { playing: boolean }) {
  const clouds = useMemo(initClouds, []);

  return (
    <>
      {clouds.map((cloud, i) => (
        <CloudMesh key={i} cloud={cloud} playing={playing} />
      ))}
    </>
  );
}
