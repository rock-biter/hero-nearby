import type { GameStats } from "./useGameStats";

interface SpriteIconProps {
  src: string;
  columns: number;
  rows: number;
  col: number;
  row: number;
  width: number;
  height: number;
}

function SpriteIcon({
  src,
  columns,
  rows,
  col,
  row,
  width,
  height,
}: SpriteIconProps) {
  return (
    <div
      className="shrink-0"
      style={{
        width,
        height,
        backgroundImage: `url('${src}')`,
        backgroundSize: `${columns * 100}% ${rows * 100}%`,
        backgroundPosition: `${columns > 1 ? (col / (columns - 1)) * 100 : 0}% ${rows > 1 ? (row / (rows - 1)) * 100 : 0}%`,
        backgroundRepeat: "no-repeat",
        imageRendering: "pixelated",
      }}
    />
  );
}

function ImageIcon({
  src,
  width,
  height,
}: {
  src: string;
  width: number;
  height: number;
}) {
  return (
    <div
      className="shrink-0"
      style={{
        width,
        height,
        backgroundImage: `url('${src}')`,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        imageRendering: "pixelated",
      }}
    />
  );
}

const ICON_HEIGHT = 48;

const INDICATORS: {
  key: keyof GameStats;
  icon: React.ReactNode;
}[] = [
  {
    key: "printerFixed",
    icon: (
      <SpriteIcon
        src="/game/sprite/print.png"
        columns={2}
        rows={1}
        col={1}
        row={0}
        width={ICON_HEIGHT}
        height={ICON_HEIGHT}
      />
    ),
  },
  {
    key: "elderHelped",
    icon: (
      <ImageIcon
        src="/game/sprite/boy.png"
        width={Math.round(ICON_HEIGHT * (3 / 3.5))}
        height={ICON_HEIGHT}
      />
    ),
  },
  {
    key: "camperJumped",
    icon: (
      <SpriteIcon
        src="/game/sprite/giuppi-camper.png"
        columns={3}
        rows={1}
        col={0}
        row={0}
        width={Math.round(ICON_HEIGHT * (8 / 4.5))}
        height={ICON_HEIGHT}
      />
    ),
  },
  {
    key: "cablesSlid",
    icon: (
      <SpriteIcon
        src="/game/sprite/cables.png"
        columns={3}
        rows={1}
        col={0}
        row={0}
        width={ICON_HEIGHT}
        height={ICON_HEIGHT}
      />
    ),
  },
  {
    key: "elderCrushed",
    icon: (
      <SpriteIcon
        src="/game/sprite/elder-female.png"
        columns={2}
        rows={2}
        col={0}
        row={1}
        width={Math.round(ICON_HEIGHT * (3 / 3.5))}
        height={ICON_HEIGHT}
      />
    ),
  },
  {
    key: "camperDestroyed",
    icon: (
      <SpriteIcon
        src="/game/sprite/giuppi-camper.png"
        columns={3}
        rows={1}
        col={2}
        row={0}
        width={Math.round(ICON_HEIGHT * (8 / 4.5))}
        height={ICON_HEIGHT}
      />
    ),
  },
  {
    key: "playerDeaths",
    icon: (
      <SpriteIcon
        src="/game/sprite/main.png"
        columns={6}
        rows={4}
        col={1}
        row={3}
        width={ICON_HEIGHT}
        height={ICON_HEIGHT}
      />
    ),
  },
];

export function StatsIndicators({ stats }: { stats: GameStats }) {
  return (
    <div
      className="absolute top-14 left-2 md:top-4 md:left-4 z-10 flex flex-col md:flex-row gap-1 md:gap-3 font-['Press_Start_2P'] origin-top-left scale-90 md:scale-100"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      {INDICATORS.map(({ key, icon }) => {
        const count = stats[key];
        return (
          <div key={key} className="flex items-center gap-2">
            {icon}
            <span
              className="text-lg text-white"
              style={{
                textShadow:
                  "2px 0px 0 black, -2px 0px 0 black, 0px -2px 0 black, 0px 2px 0 black",
              }}
            >
              x{count}
            </span>
          </div>
        );
      })}
    </div>
  );
}
