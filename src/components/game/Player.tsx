import { useFrame } from "@react-three/fiber";
import {
  CuboidCollider,
  type RapierRigidBody,
  RigidBody,
} from "@react-three/rapier";
import { useCallback, useEffect, useRef, useState } from "react";
import { audioManager } from "./AudioManager";
import {
  BOUNCE_FORCE,
  DEATH_LAUNCH_FORCE,
  GROUND_Y,
  JUMP_FORCE,
  PLAYER_SIZE,
  PLAYER_SPRITE,
  Z_PLAYER,
} from "./constants";
import type { GameState } from "./DinoGame";
import { useSprite } from "./useSprite";

type JumpPhase = "none" | "launch" | "rising" | "falling" | "landing";
type DeathPhase = "none" | "launching" | "falling" | "landed";

const JUMP_FRAME_MAP: Record<Exclude<JumpPhase, "none">, number> = {
  launch: 0,
  rising: 1,
  falling: 2,
  landing: 3,
};

function PlayerSprite({
  jumpPhase,
  gameState,
  deathPhase,
  renderOrder,
}: {
  jumpPhase: JumpPhase;
  gameState: GameState;
  deathPhase: DeathPhase;
  renderOrder: number;
}) {
  const dying = gameState === "dying";
  const running = gameState === "running";

  let animation: string;
  let manualFrame: number | undefined;

  if (dying) {
    animation = "death";
    manualFrame = deathPhase === "landed" ? 1 : 0;
  } else if (!running) {
    animation = "idle";
    manualFrame = 0;
  } else if (jumpPhase !== "none") {
    animation = "jump";
    manualFrame = JUMP_FRAME_MAP[jumpPhase];
  } else {
    animation = "run";
    manualFrame = undefined;
  }

  const texture = useSprite(PLAYER_SPRITE, animation, 16, manualFrame);
  const ghostTexture = useSprite(PLAYER_SPRITE, "death", 1, 2);

  const yOffset = deathPhase === "landed" ? -0.5 : 0;

  return (
    <mesh renderOrder={renderOrder} position={[0, yOffset, Z_PLAYER]}>
      <planeGeometry args={[PLAYER_SIZE, PLAYER_SIZE]} />
      <meshBasicMaterial
        map={texture}
        transparent
        alphaTest={0.5}
        depthTest={false}
      />
      {deathPhase === "landed" && (
        <mesh position={[2, -0.5, 0]} renderOrder={renderOrder}>
          <planeGeometry args={[PLAYER_SIZE, PLAYER_SIZE]} />
          <meshBasicMaterial
            map={ghostTexture}
            transparent
            alphaTest={0.5}
            depthTest={false}
          />
        </mesh>
      )}
    </mesh>
  );
}

const DEATH_COMPLETE_DELAY = 3;

export function Player({
  gameState,
  onHit,
  onDeathComplete,
  onLanded,
  renderOrder = 0,
}: {
  gameState: GameState;
  onHit?: () => void;
  onDeathComplete?: () => void;
  onLanded?: () => void;
  renderOrder?: number;
}) {
  const rigidBodyRef = useRef<RapierRigidBody>(null);
  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;
  const [canJump, setCanJump] = useState(true);
  const [jumpPhase, setJumpPhase] = useState<JumpPhase>("none");
  const [deathPhase, setDeathPhase] = useState<DeathPhase>("none");
  const jumpPhaseRef = useRef<JumpPhase>("none");
  jumpPhaseRef.current = jumpPhase;
  const launchTimerRef = useRef(0);
  const deathTimerRef = useRef(0);
  const solidContactsRef = useRef(0);

  useEffect(() => {
    if (gameState === "idle" && rigidBodyRef.current) {
      rigidBodyRef.current.setTranslation(
        { x: -4, y: GROUND_Y + PLAYER_SIZE / 2 + 0.51, z: 0 },
        true,
      );
      rigidBodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
      setJumpPhase("none");
      setDeathPhase("none");
      setCanJump(true);
      solidContactsRef.current = 0;
    }
    if (gameState === "dying" && rigidBodyRef.current) {
      rigidBodyRef.current.setLinvel(
        { x: 0, y: DEATH_LAUNCH_FORCE, z: 0 },
        true,
      );
      setDeathPhase("launching");
      setJumpPhase("none");
      setCanJump(false);
    }
  }, [gameState]);

  const jump = useCallback(() => {
    if (!rigidBodyRef.current || !canJump || gameState !== "running") return;

    const velocity = rigidBodyRef.current.linvel();
    if (Math.abs(velocity.y) < 0.1) {
      rigidBodyRef.current.setLinvel({ x: 0, y: JUMP_FORCE, z: 0 }, true);
      setCanJump(false);
      setJumpPhase("launch");
      launchTimerRef.current = 0;
      audioManager.playSfx("jump");
    }
  }, [canJump, gameState]);

  useFrame((_, delta) => {
    if (!rigidBodyRef.current) return;
    const velocity = rigidBodyRef.current.linvel();
    const onGround = Math.abs(velocity.y) < 0.1 && solidContactsRef.current > 0;

    if (gameStateRef.current === "dying") {
      switch (deathPhase) {
        case "launching":
          if (velocity.y <= 0) setDeathPhase("falling");
          break;
        case "falling": {
          const pos = rigidBodyRef.current.translation();
          const deathOnGround =
            Math.abs(velocity.y) < 0.1 &&
            pos.y < GROUND_Y + PLAYER_SIZE / 2 + 1;
          if (deathOnGround) {
            setDeathPhase("landed");
            deathTimerRef.current = 0;
            onLanded?.();
          }
          break;
        }
        case "landed":
          deathTimerRef.current += delta;
          if (deathTimerRef.current >= DEATH_COMPLETE_DELAY) {
            onDeathComplete?.();
          }
          break;
      }
      return;
    }

    if (gameStateRef.current !== "running") return;

    switch (jumpPhase) {
      case "launch":
        launchTimerRef.current += delta;
        if (launchTimerRef.current > 0.1) {
          setJumpPhase("rising");
        }
        break;
      case "rising":
        if (velocity.y <= 0) {
          setJumpPhase("falling");
        }
        break;
      case "falling":
        if (onGround) {
          setJumpPhase("landing");
          launchTimerRef.current = 0;
        }
        break;
      case "landing":
        launchTimerRef.current += delta;
        if (launchTimerRef.current > 0.1) {
          setJumpPhase("none");
          setCanJump(true);
        }
        break;
      default:
        if (!canJump && onGround) {
          setCanJump(true);
        }
        if (canJump && solidContactsRef.current === 0 && velocity.y < -1) {
          setJumpPhase("falling");
          setCanJump(false);
        }
        break;
    }
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        jump();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [jump]);

  return (
    <RigidBody
      ref={rigidBodyRef}
      position={[-4, GROUND_Y + PLAYER_SIZE / 2 + 0.51, 0]}
      lockRotations
      lockTranslations={false}
      enabledTranslations={[false, true, false]}
      mass={1}
      gravityScale={2.5}
      colliders={false}
      onIntersectionEnter={({ other }) => {
        if (gameStateRef.current !== "running" || !rigidBodyRef.current) return;
        const data = other.rigidBody?.userData as
          | {
              type?: string;
              onStomp?: () => void;
              onHit?: () => void;
              onHelp?: () => void;
            }
          | undefined;
        if (data?.type === "stomped") return;
        if (data?.type === "helpable") {
          data.onHelp?.();
          return;
        }
        if (data?.type === "crushable") {
          const vel = rigidBodyRef.current.linvel();
          if (vel.y < 0) {
            data.onHit?.();
            onHit?.();
          }
          return;
        }
        if (data?.type === "bouncy") {
          const vel = rigidBodyRef.current.linvel();
          if (vel.y < 0) {
            rigidBodyRef.current.setLinvel(
              { x: 0, y: BOUNCE_FORCE, z: 0 },
              true,
            );
            setCanJump(false);
            setJumpPhase("rising");
            data.onStomp?.();
            return;
          }
        }
        data?.onHit?.();
        onHit?.();
      }}
      onCollisionEnter={({ other }) => {
        solidContactsRef.current++;
        if (gameStateRef.current !== "running") return;
        const data = other.rigidBody?.userData as
          | { onWalkOn?: () => void }
          | undefined;
        data?.onWalkOn?.();
        if (jumpPhaseRef.current !== "none") {
          setCanJump(true);
          setJumpPhase("none");
        }
      }}
      onCollisionExit={() => {
        solidContactsRef.current = Math.max(0, solidContactsRef.current - 1);
      }}
    >
      <CuboidCollider
        args={[PLAYER_SIZE / 8, (PLAYER_SIZE * 3) / 8, 0.25]}
        position={[0, +(PLAYER_SIZE * 3) / 8 - PLAYER_SIZE / 2, 0]}
      />
      <PlayerSprite
        jumpPhase={jumpPhase}
        gameState={gameState}
        deathPhase={deathPhase}
        renderOrder={renderOrder}
      />
    </RigidBody>
  );
}
