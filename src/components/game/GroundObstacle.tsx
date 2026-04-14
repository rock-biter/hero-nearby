import { useFrame } from "@react-three/fiber";
import { type RapierRigidBody, RigidBody } from "@react-three/rapier";
import { forwardRef, type ReactNode, useImperativeHandle, useRef } from "react";
import type { Group } from "three";
import {
  GROUND_Y,
  gameSpeed,
  OBSTACLE_FREEZE_X,
  Z_OBSTACLE,
} from "./constants";
import type { ObstacleHandle } from "./Obstacle";

interface GroundObstacleProps {
  id: number;
  height?: number;
  speedFactor?: number;
  playing: boolean;
  onFreeze: (id: number) => void;
  onHit?: () => void;
  onWalkOn?: () => void;
  renderOrder?: number;
  colliders: ReactNode;
  children?: ReactNode;
}

export const GroundObstacle = forwardRef<ObstacleHandle, GroundObstacleProps>(
  function GroundObstacle(
    {
      id,
      height = 1.5,
      speedFactor = 1,
      playing,
      onFreeze,
      onHit,
      onWalkOn,
      renderOrder = 0,
      colliders,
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
        if (rigidBodyRef.current) {
          rigidBodyRef.current.userData = {
            type: "deadly",
            onHit,
            onWalkOn,
          };
        }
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
        userData={{ type: "deadly", onHit, onWalkOn }}
      >
        {colliders}
        <group
          ref={groupRef}
          visible={false}
          renderOrder={renderOrder}
          position={[0, 0, Z_OBSTACLE]}
        >
          {children}
        </group>
      </RigidBody>
    );
  },
);
