import { useFrame } from "@react-three/fiber";
import {
  CuboidCollider,
  type RapierRigidBody,
  RigidBody,
} from "@react-three/rapier";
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

interface BouncyObstacleProps {
  id: number;
  width?: number;
  height?: number;
  speedFactor?: number;
  playing: boolean;
  onFreeze: (id: number) => void;
  onStomp?: () => void;
  onHit?: () => void;
  onReset?: () => void;
  renderOrder?: number;
  children: (stomped: boolean) => ReactNode;
}

export const BouncyObstacle = forwardRef<ObstacleHandle, BouncyObstacleProps>(
  function BouncyObstacle(
    {
      id,
      width = 2,
      height = 1.5,
      speedFactor = 1,
      playing,
      onFreeze,
      onStomp,
      onHit,
      onReset,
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
    const stompedRef = useRef(false);
    const [stomped, setStomped] = useState(false);
    const yPos = GROUND_Y + height / 2;

    const handleStomp = useCallback(() => {
      if (stompedRef.current) return;
      stompedRef.current = true;
      setStomped(true);
      onStomp?.();
      if (rigidBodyRef.current) {
        rigidBodyRef.current.userData = { type: "stomped" };
      }
    }, [onStomp]);

    useImperativeHandle(ref, () => ({
      activate(x: number) {
        posXRef.current = x;
        activeRef.current = true;
        showCountdownRef.current = 2;
        stompedRef.current = false;
        setStomped(false);
        onReset?.();
        rigidBodyRef.current?.setTranslation({ x, y: yPos, z: 0 }, true);
        if (rigidBodyRef.current) {
          rigidBodyRef.current.userData = {
            type: "bouncy",
            onStomp: handleStomp,
            onHit,
          };
        }
      },
      freeze() {
        activeRef.current = false;
        showCountdownRef.current = 0;
        stompedRef.current = false;
        setStomped(false);
        if (groupRef.current) groupRef.current.visible = false;
        posXRef.current = OBSTACLE_FREEZE_X;
        onReset?.();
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
        userData={
          stomped
            ? { type: "stomped" }
            : { type: "bouncy", onStomp: handleStomp, onHit }
        }
      >
        <CuboidCollider args={[width / 2, height / 2, 0.25]} sensor />
        <group
          ref={groupRef}
          visible={false}
          renderOrder={renderOrder}
          position={[0, 0, Z_OBSTACLE]}
        >
          {children(stomped)}
        </group>
      </RigidBody>
    );
  },
);
