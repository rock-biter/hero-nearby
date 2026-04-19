import { useFrame } from "@react-three/fiber";
import {
  CuboidCollider,
  type RapierRigidBody,
  RigidBody,
} from "@react-three/rapier";
import { forwardRef, type ReactNode, useImperativeHandle, useRef } from "react";
import type { Group } from "three";
import {
  GROUND_Y,
  gameSpeed,
  OBSTACLE_FREEZE_X,
  Z_OBSTACLE,
} from "./constants";

export interface ObstacleHandle {
  activate(x: number): void;
  freeze(): void;
}

interface ObstacleProps {
  id: number;
  width?: number;
  height?: number;
  speedFactor?: number;
  playing: boolean;
  onFreeze: (id: number) => void;
  onActivate?: () => void;
  onHit?: () => void;
  renderOrder?: number;
  children?: ReactNode;
}

export const Obstacle = forwardRef<ObstacleHandle, ObstacleProps>(
  function Obstacle(
    {
      id,
      width = 2,
      height = 1,
      speedFactor = 1,
      playing,
      onFreeze,
      onActivate,
      onHit,
      renderOrder = 0,
      children,
    },
    ref,
  ) {
    const rigidBodyRef = useRef<RapierRigidBody>(null);
    const groupRef = useRef<Group>(null);
    const activeRef = useRef(false);
    const posXRef = useRef(OBSTACLE_FREEZE_X);
    const showCountdownRef = useRef(0);
    const yPos = GROUND_Y + height / 2;

    useImperativeHandle(ref, () => ({
      activate(x: number) {
        posXRef.current = x;
        activeRef.current = true;
        showCountdownRef.current = 2;
        rigidBodyRef.current?.setTranslation({ x, y: yPos, z: 0 }, true);
        onActivate?.();
      },
      freeze() {
        activeRef.current = false;
        showCountdownRef.current = 0;
        posXRef.current = OBSTACLE_FREEZE_X;
        if (groupRef.current) groupRef.current.visible = false;
        rigidBodyRef.current?.setTranslation(
          { x: OBSTACLE_FREEZE_X, y: yPos, z: 0 },
          true,
        );
      },
    }));

    useFrame((_, delta) => {
      if (showCountdownRef.current > 0) {
        showCountdownRef.current--;
        if (showCountdownRef.current === 0 && groupRef.current) {
          groupRef.current.visible = true;
        }
      }
      if (!rigidBodyRef.current || !playing || !activeRef.current) return;

      posXRef.current -= gameSpeed.current * speedFactor * delta;

      if (posXRef.current < OBSTACLE_FREEZE_X) {
        activeRef.current = false;
        if (groupRef.current) groupRef.current.visible = false;
        rigidBodyRef.current.setTranslation(
          { x: OBSTACLE_FREEZE_X, y: yPos, z: 0 },
          true,
        );
        onFreeze(id);
        return;
      }

      rigidBodyRef.current.setTranslation(
        { x: posXRef.current, y: yPos, z: 0 },
        true,
      );
    }, -1);

    return (
      <RigidBody
        ref={rigidBodyRef}
        type="kinematicPosition"
        position={[OBSTACLE_FREEZE_X, yPos, 0]}
        colliders={false}
        userData={{ type: "deadly", onHit }}
      >
        <CuboidCollider args={[width / 2, height / 2, 0.25]} sensor />
        <group
          ref={groupRef}
          visible={false}
          renderOrder={renderOrder}
          position={[0, 0, Z_OBSTACLE]}
        >
          {children ?? (
            <mesh>
              <boxGeometry args={[width, height, 0.5]} />
              <meshBasicMaterial color="#666" depthTest={false} />
            </mesh>
          )}
        </group>
      </RigidBody>
    );
  },
);
