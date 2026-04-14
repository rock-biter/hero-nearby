import { useLoader } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { Suspense, useEffect, useMemo, useState } from "react";
import { NearestFilter, TextureLoader } from "three";
import { audioManager } from "./AudioManager";
import { Avenue } from "./Avenue";
import { Buildings } from "./Buildings";
import { Clouds } from "./Clouds";
import {
  CABLES_SPRITE,
  ELDER_FEMALE_SPRITE,
  ELDER_SPRITE,
  PLAYER_SPRITE,
  PRINTER_SPRITE,
  Z_FOREGROUND,
} from "./constants";
import type { GameState } from "./DinoGame";
import { EntityManager } from "./EntityManager";
import { Ground } from "./Ground";
import { Player } from "./Player";
import { Signal } from "./Signal";
import type { GameStats } from "./useGameStats";

// Preload ALL textures at module level so useLoader never suspends
useLoader.preload(TextureLoader, PLAYER_SPRITE.url);
useLoader.preload(TextureLoader, CABLES_SPRITE.url);
useLoader.preload(TextureLoader, PRINTER_SPRITE.url);
useLoader.preload(TextureLoader, ELDER_SPRITE.url);
useLoader.preload(TextureLoader, ELDER_FEMALE_SPRITE.url);
useLoader.preload(TextureLoader, "/game/sprite/boy.png");
useLoader.preload(TextureLoader, "/game/sprite/girl.png");
useLoader.preload(TextureLoader, "/game/sprite/ground-03.png");
useLoader.preload(TextureLoader, "/game/ui/game-over.png");
useLoader.preload(TextureLoader, "/game/points/100pti.png");
useLoader.preload(TextureLoader, "/game/points/200pti.png");
useLoader.preload(TextureLoader, "/game/points/500pti.png");
useLoader.preload(TextureLoader, "/game/sprite/buildings.png");
useLoader.preload(TextureLoader, "/game/sprite/avenue.png");
useLoader.preload(TextureLoader, "/game/sprite/signal.png");
useLoader.preload(TextureLoader, "/game/sprite/cloud-01.png");
useLoader.preload(TextureLoader, "/game/sprite/cloud-02.png");
useLoader.preload(TextureLoader, "/game/sprite/giuppi-camper.png");

const debug =
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("debug") === "true";

function GameOver() {
  const texture = useLoader(TextureLoader, "/game/ui/game-over.png");

  useEffect(() => {
    texture.magFilter = NearestFilter;
    texture.minFilter = NearestFilter;
    texture.needsUpdate = true;
  }, [texture]);

  const { width, height } = useMemo(() => {
    const aspect = texture.image.width / texture.image.height;
    const h = 3;
    return { width: h * aspect, height: h };
  }, [texture]);

  return (
    <mesh position={[0, 2, Z_FOREGROUND]} renderOrder={20}>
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

export function Scene({
  gameState,
  onHit,
  onDeathComplete,
  addDistance,
  addBonus,
  onStat,
}: {
  gameState: GameState;
  onHit: () => void;
  onDeathComplete: () => void;
  addDistance: (meters: number) => void;
  addBonus: (points: number) => void;
  onStat: (key: keyof GameStats) => void;
}) {
  const running = gameState === "running";
  const [showGameOver, setShowGameOver] = useState(false);

  const handleLanded = () => {
    setShowGameOver(true);
    audioManager.playSfx("punch");
  };

  // Reset when going back to idle
  useEffect(() => {
    if (gameState === "idle" && showGameOver) {
      setShowGameOver(false);
    }
  }, [gameState, showGameOver]);

  return (
    <Physics gravity={[0, -30, 0]} debug={debug}>
      <Player
        gameState={gameState}
        onHit={onHit}
        onDeathComplete={onDeathComplete}
        onLanded={handleLanded}
        renderOrder={10}
      />
      <Ground playing={running} />
      <Signal playing={running} />
      <Avenue playing={running} />
      <Buildings playing={running} />
      <Clouds playing={running} />
      <EntityManager
        gameState={gameState}
        addDistance={addDistance}
        addBonus={addBonus}
        onStat={onStat}
      />
      {showGameOver && (
        <Suspense fallback={null}>
          <GameOver />
        </Suspense>
      )}
    </Physics>
  );
}
