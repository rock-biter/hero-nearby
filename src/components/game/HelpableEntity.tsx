import { useFrame } from "@react-three/fiber";
import { type RapierRigidBody, RigidBody } from "@react-three/rapier";
import {
  forwardRef,
  type ReactNode,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import type { Group } from "three";
import {
  GROUND_Y,
  gameSpeed,
  OBSTACLE_FREEZE_X,
  Z_OBSTACLE,
} from "./constants";
import type { ObstacleHandle } from "./Obstacle";

export type HelpableState = "walking" | "helped" | "dead";

interface HelpableEntityProps {
  id: number;
  height?: number;
  /** Speed factor relative to ground scroll (default 1) */
  speedFactor?: number;
  /** Extra horizontal speed in world units/s (positive = rightward drift) */
  walkSpeed?: number;
  playing: boolean;
  onFreeze: (id: number) => void;
  onHelp?: () => void;
  onDeath?: () => void;
  onReset?: () => void;
  renderOrder?: number;
  collider: ReactNode;
  /** Optional deadly sensor rendered in a separate RigidBody on top */
  deathCollider?: ReactNode;
  children: (state: HelpableState) => ReactNode;
}

export const HelpableEntity = forwardRef<ObstacleHandle, HelpableEntityProps>(
  function HelpableEntity(
    {
      id,
      height = 3,
      speedFactor = 1,
      walkSpeed = 0,
      playing,
      onFreeze,
      onHelp,
      onDeath,
      onReset,
      renderOrder = 0,
      collider,
      deathCollider,
      children,
    },
    ref,
  ) {
    const rigidBodyRef = useRef<RapierRigidBody>(null);
    const deathRigidBodyRef = useRef<RapierRigidBody>(null);
    const groupRef = useRef<Group>(null);
    const activeRef = useRef(false);
    const posXRef = useRef(OBSTACLE_FREEZE_X);
    const showCountdownRef = useRef(0);
    const stateRef = useRef<HelpableState>("walking");
    const [state, setState] = useState<HelpableState>("walking");
    const pendingFreezeDeathRef = useRef(false);
    const yPos = GROUND_Y + height / 2;

    const freezeDeathBody = useCallback(() => {
      deathRigidBodyRef.current?.setTranslation(
        { x: OBSTACLE_FREEZE_X, y: yPos, z: 0 },
        true,
      );
    }, [yPos]);

    const handleHelp = useCallback(() => {
      if (stateRef.current !== "walking") return;
      stateRef.current = "helped";
      setState("helped");
      if (deathRigidBodyRef.current) {
        deathRigidBodyRef.current.userData = { type: "stomped" };
      }
      if (rigidBodyRef.current) {
        rigidBodyRef.current.userData = { type: "stomped" };
      }
      pendingFreezeDeathRef.current = true;
      onHelp?.();
    }, [onHelp]);

    const handleDeath = useCallback(() => {
      if (stateRef.current === "dead") return;
      stateRef.current = "dead";
      setState("dead");
      if (rigidBodyRef.current) {
        rigidBodyRef.current.userData = { type: "stomped" };
      }
      if (deathRigidBodyRef.current) {
        deathRigidBodyRef.current.userData = { type: "stomped" };
      }
      pendingFreezeDeathRef.current = true;
      onDeath?.();
    }, [onDeath]);

    useImperativeHandle(ref, () => ({
      activate(x: number) {
        posXRef.current = x;
        activeRef.current = true;
        showCountdownRef.current = 2;
        stateRef.current = "walking";
        setState("walking");
        pendingFreezeDeathRef.current = false;
        onReset?.();
        rigidBodyRef.current?.setTranslation({ x, y: yPos, z: 0 }, true);
        deathRigidBodyRef.current?.setTranslation({ x, y: yPos, z: 0 }, true);
        if (rigidBodyRef.current) {
          rigidBodyRef.current.userData = {
            type: "helpable",
            onHelp: handleHelp,
          };
        }
        if (deathRigidBodyRef.current) {
          deathRigidBodyRef.current.userData = {
            type: "crushable",
            onHit: handleDeath,
          };
        }
      },
      freeze() {
        activeRef.current = false;
        showCountdownRef.current = 0;
        stateRef.current = "walking";
        setState("walking");
        pendingFreezeDeathRef.current = false;
        if (groupRef.current) groupRef.current.visible = false;
        posXRef.current = OBSTACLE_FREEZE_X;
        onReset?.();
        if (rigidBodyRef.current) {
          rigidBodyRef.current.userData = { type: "stomped" };
          rigidBodyRef.current.setTranslation(
            { x: OBSTACLE_FREEZE_X, y: yPos, z: 0 },
            true,
          );
        }
        if (deathRigidBodyRef.current) {
          deathRigidBodyRef.current.userData = { type: "stomped" };
        }
        freezeDeathBody();
      },
    }));

    useFrame((_, delta) => {
      if (showCountdownRef.current > 0) {
        showCountdownRef.current--;
        if (showCountdownRef.current === 0 && groupRef.current) {
          groupRef.current.visible = true;
        }
      }
      if (!rigidBodyRef.current) return;

      if (pendingFreezeDeathRef.current) {
        pendingFreezeDeathRef.current = false;
        freezeDeathBody();
      }

      if (!playing || !activeRef.current) return;

      posXRef.current -= gameSpeed.current * speedFactor * delta;
      if (stateRef.current === "walking") {
        posXRef.current += walkSpeed * delta;
      }

      if (posXRef.current < OBSTACLE_FREEZE_X) {
        activeRef.current = false;
        if (groupRef.current) groupRef.current.visible = false;
        rigidBodyRef.current.setTranslation(
          { x: OBSTACLE_FREEZE_X, y: yPos, z: 0 },
          true,
        );
        freezeDeathBody();
        onFreeze(id);
        return;
      }

      rigidBodyRef.current.setTranslation(
        { x: posXRef.current, y: yPos, z: 0 },
        true,
      );
      if (stateRef.current === "walking") {
        deathRigidBodyRef.current?.setTranslation(
          { x: posXRef.current, y: yPos, z: 0 },
          true,
        );
      }
    }, -1);

    return (
      <>
        <RigidBody
          ref={rigidBodyRef}
          type="kinematicPosition"
          position={[OBSTACLE_FREEZE_X, yPos, 0]}
          colliders={false}
          userData={{ type: "helpable", onHelp: handleHelp }}
        >
          {collider}
          <group
            ref={groupRef}
            visible={false}
            renderOrder={renderOrder}
            position={[0, 0, Z_OBSTACLE]}
          >
            {children(state)}
          </group>
        </RigidBody>
        {deathCollider && (
          <RigidBody
            ref={deathRigidBodyRef}
            type="kinematicPosition"
            position={[OBSTACLE_FREEZE_X, yPos, 0]}
            colliders={false}
            userData={{ type: "deadly", onHit: handleDeath }}
          >
            {deathCollider}
          </RigidBody>
        )}
      </>
    );
  },
);
