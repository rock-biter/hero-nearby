import { useFrame, useLoader } from "@react-three/fiber";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import {
  type Mesh,
  type MeshBasicMaterial,
  NearestFilter,
  TextureLoader,
} from "three";

const POINT_TEXTURES: Record<number, string> = {
  100: "/game/points/100pti.png",
  200: "/game/points/200pti.png",
  500: "/game/points/500pti.png",
};

const ANIMATION_DURATION = 0.8;
const RISE_HEIGHT = 2.5;
const FADE_START = 0.6;

function easeOutPower3(t: number) {
  const inv = 1 - t;
  return 1 - inv * inv * inv;
}

export interface PointsHandle {
  trigger: () => void;
  reset: () => void;
}

interface PointsProps {
  points: 100 | 200 | 500;
  position?: [number, number, number];
}

export const Points = forwardRef<PointsHandle, PointsProps>(function Points(
  { points, position = [0, 0, 0] },
  ref,
) {
  const meshRef = useRef<Mesh>(null);
  const activeRef = useRef(false);
  const timerRef = useRef(0);
  const baseY = position[1];

  const url = POINT_TEXTURES[points];
  const texture = useLoader(TextureLoader, url);

  useEffect(() => {
    texture.magFilter = NearestFilter;
    texture.minFilter = NearestFilter;
    texture.needsUpdate = true;
  }, [texture]);

  const { width, height } = useMemo(() => {
    const aspect = texture.image
      ? texture.image.width / texture.image.height
      : 1;
    const h = 2;
    return { width: h * aspect, height: h };
  }, [texture]);

  useImperativeHandle(ref, () => ({
    trigger() {
      activeRef.current = true;
      timerRef.current = 0;
      if (meshRef.current) {
        meshRef.current.visible = true;
        meshRef.current.position.y = baseY;
        const mat = meshRef.current.material as MeshBasicMaterial;
        mat.opacity = 1;
      }
    },
    reset() {
      activeRef.current = false;
      timerRef.current = 0;
      if (meshRef.current) {
        meshRef.current.visible = false;
        meshRef.current.position.y = baseY;
        const mat = meshRef.current.material as MeshBasicMaterial;
        mat.opacity = 1;
      }
    },
  }));

  const initRef = useCallback((node: Mesh | null) => {
    (meshRef as React.MutableRefObject<Mesh | null>).current = node;
    if (node) node.visible = false;
  }, []);

  useFrame((_, delta) => {
    if (!activeRef.current || !meshRef.current) return;

    timerRef.current += delta;
    const t = Math.min(timerRef.current / ANIMATION_DURATION, 1);
    const eased = easeOutPower3(t);

    meshRef.current.position.y = baseY + eased * RISE_HEIGHT;

    const mat = meshRef.current.material as MeshBasicMaterial;
    if (t >= FADE_START) {
      const fadeT = (t - FADE_START) / (1 - FADE_START);
      mat.opacity = 1 - fadeT;
    } else {
      mat.opacity = 1;
    }

    if (t >= 1) {
      activeRef.current = false;
      meshRef.current.visible = false;
      meshRef.current.position.y = baseY;
      mat.opacity = 1;
    }
  });

  return (
    <mesh ref={initRef} position={position}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} transparent depthTest={false} />
    </mesh>
  );
});
