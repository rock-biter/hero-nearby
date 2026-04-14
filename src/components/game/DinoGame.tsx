import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/translations";
import { translations } from "@/i18n/translations";
import { audioManager } from "./AudioManager";
import { Scene } from "./Scene";
import { StatsIndicators } from "./StatsIndicators";
import { useGameStats } from "./useGameStats";
import { useScore } from "./useScore";

export type GameState = "idle" | "running" | "dying";

function AdaptiveCamera({ zoom, offsetY }: { zoom: number; offsetY: number }) {
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    camera.zoom = zoom;
    camera.position.y = offsetY;
    camera.updateProjectionMatrix();
  }, [camera, zoom, offsetY]);
  return null;
}

export function DinoGame({
  fullscreen,
  locale = "it",
}: {
  fullscreen?: boolean;
  locale?: Locale;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [isMobile, setIsMobile] = useState(false);
  const t = translations[locale];
  const {
    score,
    distance,
    addDistance,
    addBonus,
    reset: resetScore,
  } = useScore();
  const { stats, increment: incrementStat, reset: resetStats } = useGameStats();

  useEffect(() => {
    audioManager.preload();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleClick = useCallback(() => {
    if (gameState !== "running") return;
    window.dispatchEvent(new KeyboardEvent("keydown", { code: "Space" }));
  }, [gameState]);

  const handlePlay = useCallback(() => {
    resetScore();
    resetStats();
    setGameState("running");
    audioManager.playMusic();
  }, [resetScore, resetStats]);

  const handleHit = useCallback(() => {
    setGameState("dying");
    audioManager.stopMusic();
    audioManager.playSfx("playerDie");
    incrementStat("playerDeaths");
  }, [incrementStat]);

  const handleDeathComplete = useCallback(() => {
    setGameState("idle");
    audioManager.stopSfx("playerDie");
  }, []);

  return (
    // biome-ignore lint/a11y/useSemanticElements: game container requires div for Canvas layout
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.code === "Space") {
          e.preventDefault();
          if (gameState === "idle") {
            handlePlay();
          } else if (gameState === "running") {
            handleClick();
          }
        }
      }}
      className={`relative w-full cursor-pointer select-none overflow-hidden outline-0 ${fullscreen ? "h-screen" : "h-full"}`}
      style={{ background: "#A1DCFA" }}
    >
      <Canvas
        orthographic
        camera={{
          zoom: isMobile ? 25 : 50,
          position: [0, 0, 50],
          near: 0.1,
          far: 100,
        }}
        dpr={1}
        gl={{
          antialias: false,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
          canvas.addEventListener("webglcontextrestored", () => {
            gl.forceContextRestore?.();
          });
        }}
      >
        <AdaptiveCamera zoom={isMobile ? 25 : 50} offsetY={isMobile ? 4 : 0} />
        <Suspense fallback={null}>
          <Scene
            gameState={gameState}
            onHit={handleHit}
            onDeathComplete={handleDeathComplete}
            addDistance={addDistance}
            addBonus={addBonus}
            onStat={incrementStat}
          />
        </Suspense>
      </Canvas>

      <StatsIndicators stats={stats} />

      <div
        className="absolute font-['Press_Start_2P'] top-14 right-2 md:top-4 md:right-4 z-10 text-right drop-shadow-md"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div
          className="text-3xl md:text-5xl font-bold text-yellow-300"
          style={{
            textShadow:
              "5px 0px 0 black, -5px 0px 0 black, 0px -5px 0 black, 0px 5px 0 black",
          }}
        >
          {score}
          <span className="text-xl md:text-3xl">pti</span>
        </div>
        <div
          className="text-xl md:text-3xl mt-3 text-white"
          style={{
            textShadow:
              "4px 0px 0 black, -4px 0px 0 black, 0px -4px 0 black, 0px 4px 0 black",
          }}
        >
          {distance}m
        </div>
      </div>

      {gameState === "idle" && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePlay();
          }}
          className="absolute font-['Press_Start_2P'] z-10 top-2/3 md:top-3/4 left-1/2 md:left-3/5 -translate-x-1/2 -translate-y-full m-auto w-44 aspect-769/324 bg-contain bg-center bg-no-repeat cursor-pointer border-none outline-none p-0"
          style={{ backgroundImage: "url('/game/ui/play.png')" }}
          aria-label="Avvia il gioco"
        />
      )}

      {isMobile && gameState === "running" && (
        <button
          type="button"
          onPointerDown={(e) => {
            e.stopPropagation();
            window.dispatchEvent(
              new KeyboardEvent("keydown", { code: "Space" }),
            );
          }}
          className="absolute font-['Press_Start_2P'] z-10 bottom-0 left-0 w-full h-20 text-2xl text-white cursor-pointer border-none outline-none select-none active:opacity-80"
          style={{
            background: "rgba(0,0,0,0.35)",
            textShadow:
              "3px 0px 0 black, -3px 0px 0 black, 0px -3px 0 black, 0px 3px 0 black",
          }}
        >
          {t.game.jump}
        </button>
      )}
    </div>
  );
}
