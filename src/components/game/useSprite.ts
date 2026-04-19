import { useFrame, useLoader } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { NearestFilter, TextureLoader } from "three";
import type { SpritesheetConfig } from "./constants";

export function useSprite(
  config: SpritesheetConfig,
  animation: string,
  fps = 10,
  manualFrame?: number,
  paused = false,
) {
  const baseTexture = useLoader(TextureLoader, config.url);

  const texture = useMemo(() => {
    const clone = baseTexture.clone();
    clone.magFilter = NearestFilter;
    clone.minFilter = NearestFilter;
    clone.repeat.set(1 / config.columns, 1 / config.rows);
    return clone;
  }, [baseTexture, config]);

  const frameRef = useRef(0);
  const elapsedRef = useRef(0);

  const anim = useMemo(() => config.animations[animation], [config, animation]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: animation drives the reset even though only refs are mutated
  useEffect(() => {
    frameRef.current = 0;
    elapsedRef.current = 0;
  }, [animation]);

  useFrame((_, delta) => {
    if (!texture || !anim || paused) return;

    const frame =
      manualFrame !== undefined
        ? manualFrame
        : (() => {
            elapsedRef.current += delta;
            const frameDuration = 1 / fps;
            if (elapsedRef.current >= frameDuration) {
              elapsedRef.current -= frameDuration;
              frameRef.current = (frameRef.current + 1) % anim.frames;
            }
            return frameRef.current;
          })();

    const col = anim.startCol + frame;
    const row = anim.row;

    // UV offset: X goes left-to-right, Y is flipped (bottom = 0)
    texture.offset.set(
      col / config.columns,
      (config.rows - 1 - row) / config.rows,
    );
  });

  return texture;
}
