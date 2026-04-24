import type { CSSProperties, ReactNode } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { MapView } from "@/components/Map";
import { useTranslation } from "@/i18n/context";

const NES = {
  black: "#0c0c0c",
  nightBlue: "#0e1a3a",
  darkBlue: "#1a2b6b",
  blue: "#2e5bff",
  sky: "#5fc8ff",
  paleSky: "#aee7ff",
  cream: "#fff2cc",
  paper: "#fff",
  stone: "#c0c8d0",
  darkStone: "#6b7280",
  red: "#e8383d",
  orange: "#ff8a2a",
  yellow: "#ffd23f",
  green: "#3ac04a",
  darkGreen: "#16803c",
  purple: "#a24bd6",
  pink: "#ff77c9",
  softPanel: "#fcfcfa",
  softCard: "#ffffff",
} as const;

type AreaId = "ente" | "workshop" | "social" | "bandi" | "tool" | "consulenze";

type QuestStatus =
  | "in-corso"
  | "in-attesa"
  | "non-iniziata"
  | "completata"
  | "completata-ko";

const AREA_ORDER: AreaId[] = [
  "ente",
  "workshop",
  "social",
  "bandi",
  "tool",
  "consulenze",
];

const AREA_THEME: Record<
  AreaId,
  {
    color: string;
    dark: string;
  }
> = {
  ente: { color: NES.yellow, dark: "#b38a00" },
  workshop: { color: NES.green, dark: NES.darkGreen },
  social: { color: NES.pink, dark: "#b03c8a" },
  bandi: { color: NES.red, dark: "#8a1f22" },
  tool: { color: NES.purple, dark: "#6a2a8f" },
  consulenze: { color: NES.sky, dark: "#2a7bb3" },
};

const STATUS_THEME: Record<
  QuestStatus,
  {
    bg: string;
    fg: string;
  }
> = {
  "in-corso": { bg: NES.yellow, fg: NES.black },
  "in-attesa": { bg: NES.stone, fg: NES.black },
  "non-iniziata": { bg: NES.darkStone, fg: NES.cream },
  completata: { bg: NES.green, fg: NES.black },
  "completata-ko": { bg: NES.red, fg: NES.cream },
};

const HERO_SPRITE = `
....0000....
...0hhhh0...
..0hshshh0..
..0hhmmhh0..
...0hhhh0...
..00kkkk00..
.0kttkkttk0.
.0kbbbbbbk0.
.0kbLLLLbk0.
..0k00000k0.
...0k..k0...
...00..00...
`;

const HERO_PALETTE = {
  "0": NES.black,
  h: "#f2c48a",
  s: NES.black,
  m: NES.red,
  k: NES.darkBlue,
  t: NES.blue,
  b: NES.stone,
  L: NES.sky,
} as const;

const STAR_SPRITE = `
...0...
..0y0..
..0y0..
0000000
0yyyyy0
.0yyy0.
.0y0y0.
0.0.0.0
`;

const STAR_PALETTE = {
  "0": NES.black,
  y: NES.yellow,
} as const;

function shade(hex: string, amount: number) {
  const c = hex.replace("#", "");
  const n = Number.parseInt(c, 16);
  let r = (n >> 16) & 255;
  let g = (n >> 8) & 255;
  let b = n & 255;
  r = Math.max(0, Math.min(255, Math.round(r + r * amount)));
  g = Math.max(0, Math.min(255, Math.round(g + g * amount)));
  b = Math.max(0, Math.min(255, Math.round(b + b * amount)));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

function PixelFrame({
  children,
  bg = NES.cream,
  border = NES.black,
  shadow = true,
  thickness = 4,
  className = "",
  style,
}: Readonly<{
  children: ReactNode;
  bg?: string;
  border?: string;
  shadow?: boolean;
  thickness?: number;
  className?: string;
  style?: CSSProperties;
}>) {
  const b = thickness;
  const shadowStr = shadow
    ? `${b}px 0 0 ${border}, -${b}px 0 0 ${border}, 0 ${b}px 0 ${border}, 0 -${b}px 0 ${border}, ${b * 2}px ${b * 2}px 0 rgba(0,0,0,0.25)`
    : `${b}px 0 0 ${border}, -${b}px 0 0 ${border}, 0 ${b}px 0 ${border}, 0 -${b}px 0 ${border}`;

  return (
    <div
      className={className}
      style={{
        background: bg,
        boxShadow: shadowStr,
        padding: 14,
        imageRendering: "pixelated",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function ChunkBar({
  value,
  max = 100,
  color,
  bg,
  segments = 16,
  height = 14,
  variant = "hp",
}: Readonly<{
  value: number;
  max?: number;
  color: string;
  bg: string;
  segments?: number;
  height?: number;
  variant?: "hp" | "xp";
}>) {
  const filled = Math.max(
    0,
    Math.min(segments, Math.round((Math.max(0, value) / max) * segments)),
  );
  const fillBackground =
    variant === "xp"
      ? `repeating-linear-gradient(90deg, ${color} 0 8px, ${shade(color, -0.2)} 8px 10px)`
      : color;

  return (
    <div
      style={{
        display: "flex",
        gap: 2,
        padding: 3,
        background: bg,
        boxShadow: `inset 0 0 0 2px ${NES.black}, 2px 2px 0 ${NES.black}`,
        height,
        boxSizing: "border-box",
      }}
    >
      {Array.from({ length: segments }).map((_, index) => (
        <div
          key={`${segments}-${index}`}
          style={{
            flex: 1,
            background: index < filled ? fillBackground : "transparent",
            boxShadow:
              index < filled
                ? "inset 0 2px 0 rgba(255,255,255,0.35), inset 0 -2px 0 rgba(0,0,0,0.35)"
                : "none",
          }}
        />
      ))}
    </div>
  );
}

function HPBar(
  props: Readonly<Omit<Parameters<typeof ChunkBar>[0], "variant">>,
) {
  return <ChunkBar {...props} variant="hp" />;
}

function XPBar(
  props: Readonly<Omit<Parameters<typeof ChunkBar>[0], "variant">>,
) {
  return <ChunkBar {...props} variant="xp" />;
}

function PixelSprite({
  matrix,
  palette,
  scale = 4,
  style,
}: Readonly<{
  matrix: string;
  palette: Record<string, string>;
  scale?: number;
  style?: CSSProperties;
}>) {
  const rows = matrix.trim().split("\n");
  const shadows: string[] = [];

  for (let y = 0; y < rows.length; y += 1) {
    for (let x = 0; x < rows[y].length; x += 1) {
      const ch = rows[y][x];
      if (ch === "." || ch === " ") continue;
      const color = palette[ch];
      if (!color) continue;
      shadows.push(`${x * scale}px ${y * scale}px 0 ${color}`);
    }
  }

  return (
    <div
      aria-hidden="true"
      style={{
        width: scale,
        height: scale,
        boxShadow: shadows.join(", "),
        imageRendering: "pixelated",
        ...style,
      }}
    />
  );
}

function PixelLink({
  href,
  children,
  color = NES.red,
}: Readonly<{
  href: string;
  children: ReactNode;
  color?: string;
}>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        fontFamily: '"Press Start 2P", monospace',
        fontSize: 11,
        background: color,
        color: NES.cream,
        textShadow: `2px 2px 0 ${NES.black}`,
        padding: "12px 16px",
        border: "none",
        boxShadow:
          "inset 0 3px 0 rgba(255,255,255,0.4), inset 0 -3px 0 rgba(0,0,0,0.35), 4px 4px 0 #0c0c0c",
        cursor: "pointer",
        letterSpacing: 1,
        imageRendering: "pixelated",
        textTransform: "uppercase",
        textAlign: "center",
      }}
    >
      {children}
    </a>
  );
}

function StatBadge({
  label,
  value,
}: Readonly<{
  label: string;
  value: number;
}>) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: NES.black,
        color: NES.cream,
        padding: "6px 10px",
        boxShadow: `inset 0 0 0 2px ${NES.yellow}, 3px 3px 0 ${NES.black}`,
        minWidth: 152,
      }}
    >
      <PixelSprite
        matrix={STAR_SPRITE}
        palette={STAR_PALETTE}
        scale={2}
        style={{ marginLeft: 2, marginTop: 2 }}
      />
      <div>
        <div
          style={{
            fontFamily: '"Press Start 2P", monospace',
            fontSize: 7,
            color: NES.yellow,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: '"Press Start 2P", monospace',
            fontSize: 12,
            color: NES.cream,
            marginTop: 2,
          }}
        >
          {value}
        </div>
      </div>
    </div>
  );
}

function StatusChip({
  label,
  status,
}: Readonly<{
  label: string;
  status: QuestStatus;
}>) {
  const theme = STATUS_THEME[status];

  return (
    <span
      style={{
        fontFamily: '"Press Start 2P", monospace',
        fontSize: 8,
        background: theme.bg,
        color: theme.fg,
        padding: "4px 6px",
        boxShadow: `2px 2px 0 ${NES.black}`,
        letterSpacing: 1,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

export function ProgressBoard() {
  const { t } = useTranslation();
  const progress = t.progress;
  const quests = progress.quests;

  const areaStats = AREA_ORDER.map((areaId) => {
    const area = progress.areas[areaId];
    const theme = AREA_THEME[areaId];
    const areaQuests = quests.filter((quest) => quest.area === areaId);
    const average = areaQuests.length
      ? Math.round(
          areaQuests.reduce((sum, quest) => sum + quest.progress, 0) /
            areaQuests.length,
        )
      : 0;
    const totalXp = areaQuests.reduce((sum, quest) => sum + quest.xp, 0);

    return {
      ...area,
      id: areaId,
      color: theme.color,
      dark: theme.dark,
      quests: areaQuests,
      average,
    };
  });

  const inProgressCount = quests.filter(
    (quest) => quest.status === "in-corso",
  ).length;

  return (
    <main
      id="main-content"
      className="min-h-screen bg-muted"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(12,12,12,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(12,12,12,0.08) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <section className="relative min-h-[50vh] overflow-hidden border-b-4 border-black bg-[#cfebfb] px-4 pb-16 pt-28 md:min-h-[60vh] md:px-6 md:pb-24 md:pt-32">
        <Navigation />
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center overflow-hidden opacity-100 pointer-events-none">
          <MapView />
        </div>

        <div className="container relative z-10 mx-auto max-w-5xl">
          <div className="text-center">
            <h1
              className="text-4xl leading-none md:text-6xl "
              style={{
                fontFamily: '"Press Start 2P", monospace',
                color: NES.black,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {progress.hero.title}
            </h1>
            <p
              className="mx-auto mt-5 max-w-3xl text-lg md:text-2xl"
              style={{
                fontFamily: '"DM Sans", sans-serif',
                color: NES.black,
                lineHeight: 1.2,
              }}
            >
              {progress.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 md:px-6 md:py-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mt-10">
            <PixelFrame bg={NES.softPanel} border={NES.black} thickness={4}>
              <div
                className="mb-6 text-base md:text-lg"
                style={{
                  fontFamily: '"Press Start 2P", monospace',
                  color: NES.black,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                {progress.stats.skillTree}
              </div>

              <div className="flex flex-col gap-4">
                {areaStats.map((area) => (
                  <div
                    key={area.id}
                    className="space-y-3 md:grid md:grid-cols-[220px_1fr_96px] md:items-center md:gap-3 md:space-y-0"
                  >
                    <div>
                      <div
                        className="text-sm md:text-base"
                        style={{
                          fontFamily: '"Press Start 2P", monospace',
                          color: NES.black,
                          letterSpacing: 1,
                          textTransform: "uppercase",
                        }}
                      >
                        {area.label}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 md:contents">
                      <div className="flex-1">
                        <XPBar
                          value={area.average}
                          max={100}
                          color={area.color}
                          bg={NES.nightBlue}
                          height={16}
                          segments={18}
                        />
                      </div>
                      <a
                        href={`#progress-area-${area.id}`}
                        className="shrink-0"
                        style={{
                          fontFamily: '"Press Start 2P", monospace',
                          fontSize: 10,
                          background: NES.yellow,
                          color: NES.black,
                          padding: "8px 12px",
                          textAlign: "center",
                          boxShadow: `2px 2px 0 ${NES.black}`,
                          textDecoration: "none",
                          textTransform: "uppercase",
                          minWidth: 72,
                        }}
                      >
                        {progress.stats.jumpToArea}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </PixelFrame>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10 md:px-6 md:pb-14">
        <div className="container mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {areaStats.map((area) => (
            <div
              id={`progress-area-${area.id}`}
              key={area.id}
              className="relative scroll-mt-28"
            >
              <div
                style={{
                  position: "absolute",
                  left: 10,
                  top: -6,
                  width: 8,
                  height: 8,
                  background: NES.darkStone,
                  boxShadow: `1px 0 0 ${NES.black}, -1px 0 0 ${NES.black}, 0 1px 0 ${NES.black}, 0 -1px 0 ${NES.black}, inset 1px 1px 0 ${NES.cream}`,
                  zIndex: 4,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  right: 10,
                  top: -6,
                  width: 8,
                  height: 8,
                  background: NES.darkStone,
                  boxShadow: `1px 0 0 ${NES.black}, -1px 0 0 ${NES.black}, 0 1px 0 ${NES.black}, 0 -1px 0 ${NES.black}, inset 1px 1px 0 ${NES.cream}`,
                  zIndex: 4,
                }}
              />

              <PixelFrame bg={NES.paper} border={NES.black} thickness={4}>
                <div className="mb-6">
                  <div className="inline-flex items-center gap-4 mb-3">
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        background: area.color,
                        border: `4px solid ${NES.black}`,
                        imageRendering: "pixelated",
                      }}
                    />
                    <h2
                      className="font-pixel text-2xl md:text-4xl text-foreground uppercase tracking-tight font-black"
                      style={{
                        color: NES.black,
                        textShadow: "4px 4px 0px rgba(0,0,0,0.1)",
                      }}
                    >
                      {area.label}
                    </h2>
                  </div>
                  <div
                    className="h-2 w-32 border-2"
                    style={{
                      background: area.color,
                      borderColor: NES.black,
                    }}
                  />
                  <div className="flex-1">
                    <div
                      className="mt-4 text-base md:text-lg"
                      style={{
                        fontFamily: '"DM Sans", sans-serif',
                        color: NES.black,
                        opacity: 0.75,
                      }}
                    >
                      {area.desc}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {area.quests.map((quest) => {
                    const isBandi = quest.deadline != null;
                    const isXpStyle =
                      quest.area === "workshop" || quest.area === "tool";

                    return (
                      <div
                        key={`${quest.area}-${quest.title}`}
                        style={{
                          background: NES.softCard,
                          padding: 12,
                          boxShadow:
                            "inset 0 0 0 2px #0c0c0c, 3px 3px 0 rgba(0,0,0,0.12)",
                          borderLeft: `6px solid ${area.color}`,
                        }}
                      >
                        <div className="mb-3">
                          <div
                            className="mb-2 text-sm md:text-base"
                            style={{
                              fontFamily: '"Press Start 2P", monospace',
                              color: NES.black,
                              lineHeight: 1.5,
                            }}
                          >
                            {quest.title}
                          </div>
                          <div
                            className="text-base md:text-lg"
                            style={{
                              fontFamily: '"DM Sans", sans-serif',
                              color: NES.black,
                              opacity: 0.86,
                              lineHeight: 1.25,
                            }}
                          >
                            {quest.desc}
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex-1">
                            {isXpStyle ? (
                              <XPBar
                                value={quest.progress}
                                max={100}
                                color={area.color}
                                bg={NES.nightBlue}
                                height={12}
                                segments={16}
                              />
                            ) : (
                              <HPBar
                                value={quest.progress}
                                max={100}
                                color={area.color}
                                bg={isBandi ? "#2a0a0a" : "#1f1408"}
                                height={12}
                                segments={isBandi ? 15 : 12}
                              />
                            )}
                          </div>
                          <div className="shrink-0">
                            <StatusChip
                              label={progress.statuses[quest.status]}
                              status={quest.status}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </PixelFrame>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-14 md:px-6 md:pb-20">
        <div className="container mx-auto max-w-6xl">
          <PixelFrame bg={NES.cream} border={NES.black} thickness={4}>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="flex justify-center md:w-40">
                  <PixelSprite
                    matrix={HERO_SPRITE}
                    palette={HERO_PALETTE}
                    scale={6}
                    style={{ marginRight: 60, marginBottom: 60 }}
                  />
                </div>

                <PixelFrame
                  bg={NES.paleSky}
                  border={NES.black}
                  thickness={3}
                  shadow={false}
                  className="max-w-xl"
                >
                  <div
                    className="text-base md:text-xl"
                    style={{
                      fontFamily: '"DM Sans", sans-serif',
                      color: NES.black,
                      lineHeight: 1.25,
                    }}
                  >
                    <div
                      className="mb-2"
                      style={{
                        fontFamily: '"Press Start 2P", monospace',
                        fontSize: 10,
                        textTransform: "uppercase",
                      }}
                    >
                      {progress.cta.title}
                    </div>
                    {progress.cta.body}
                  </div>
                </PixelFrame>
              </div>

              <div className="flex flex-col gap-3">
                <PixelLink href="https://t.me/informaticidiquartiere">
                  {progress.cta.primary}
                </PixelLink>
                <PixelLink
                  href="https://informaticidiquartiere.substack.com/"
                  color={NES.blue}
                >
                  {progress.cta.secondary}
                </PixelLink>
              </div>
            </div>
          </PixelFrame>
        </div>
      </section>

      <Footer />
    </main>
  );
}
