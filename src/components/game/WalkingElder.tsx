import { useLoader } from "@react-three/fiber";
import { CuboidCollider } from "@react-three/rapier";
import { forwardRef, useCallback, useEffect, useRef } from "react";
import { NearestFilter, TextureLoader } from "three";
import { audioManager } from "./AudioManager";
import { ELDER_FEMALE_SPRITE, ELDER_SPRITE } from "./constants";
import { HelpableEntity, type HelpableState } from "./HelpableEntity";
import type { ObstacleHandle } from "./Obstacle";
import { Points, type PointsHandle } from "./Points";
import type { GameStats } from "./useGameStats";
import { useSprite } from "./useSprite";

export type ElderGender = "male" | "female";

interface WalkingElderProps {
  id: number;
  gender?: ElderGender;
  speedFactor?: number;
  playing: boolean;
  onFreeze: (id: number) => void;
  addBonus?: (points: number) => void;
  onStat?: (key: keyof GameStats) => void;
  bonusPoints?: number;
  renderOrder?: number;
}

const WIDTH = 3;
const HEIGHT = 3.5;
const WALK_SPEED = 0.6;
const DEATH_SENSOR_WIDTH = WIDTH * 0.4;
const DEATH_SENSOR_HEIGHT = 1.2;

const HELPED_TEXTURES: Record<ElderGender, string> = {
  male: "/game/sprite/boy.png",
  female: "/game/sprite/girl.png",
};

function ElderSprite({
  state,
  gender,
}: {
  state: HelpableState;
  gender: ElderGender;
}) {
  const spriteConfig = gender === "female" ? ELDER_FEMALE_SPRITE : ELDER_SPRITE;
  const elderAnim = state === "dead" ? "death" : "walk";
  const elderTexture = useSprite(spriteConfig, elderAnim, 4);
  const helpedTexture = useLoader(TextureLoader, HELPED_TEXTURES[gender]);

  useEffect(() => {
    helpedTexture.magFilter = NearestFilter;
    helpedTexture.minFilter = NearestFilter;
    helpedTexture.needsUpdate = true;
  }, [helpedTexture]);

  const texture = state === "helped" ? helpedTexture : elderTexture;

  return (
    <mesh position={[0, state === "dead" ? -1 : 0, 0]}>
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

export const WalkingElder = forwardRef<ObstacleHandle, WalkingElderProps>(
  function WalkingElder(
    {
      id,
      gender = "male",
      speedFactor = 1,
      playing,
      onFreeze,
      addBonus,
      onStat,
      bonusPoints = 200,
      renderOrder = 0,
    },
    ref,
  ) {
    const pointsRef = useRef<PointsHandle>(null);

    const handleHelp = useCallback(() => {
      addBonus?.(bonusPoints);
      pointsRef.current?.trigger();
      onStat?.("elderHelped");
    }, [addBonus, bonusPoints, onStat]);

    const handleDeath = useCallback(() => {
      audioManager.playSfx("elderDie");
      onStat?.("elderCrushed");
    }, [onStat]);

    const handleFreeze = useCallback(
      (fid: number) => {
        pointsRef.current?.reset();
        onFreeze(fid);
      },
      [onFreeze],
    );

    return (
      <HelpableEntity
        ref={ref}
        id={id}
        height={HEIGHT}
        speedFactor={speedFactor}
        walkSpeed={WALK_SPEED}
        playing={playing}
        onFreeze={handleFreeze}
        onHelp={handleHelp}
        onDeath={handleDeath}
        renderOrder={renderOrder}
        collider={
          <CuboidCollider
            args={[WIDTH / 4, HEIGHT / 4 - 1, 0.25]}
            sensor
            position={[0, -HEIGHT / 4, 0]}
          />
        }
        deathCollider={
          <CuboidCollider
            args={[DEATH_SENSOR_WIDTH / 2, DEATH_SENSOR_HEIGHT / 2, 0.25]}
            position={[0.2, HEIGHT / 2 - 2 + DEATH_SENSOR_HEIGHT / 2, 0]}
            sensor
          />
        }
      >
        {(state) => (
          <>
            <ElderSprite state={state} gender={gender} />
            <Points
              ref={pointsRef}
              points={200}
              position={[0, HEIGHT / 2, 0]}
            />
          </>
        )}
      </HelpableEntity>
    );
  },
);
