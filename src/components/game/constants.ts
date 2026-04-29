export const GROUND_Y = -6.5;
export const GROUND_HEIGHT = 7;
export const PLAYER_SIZE = 3.5;
export const JUMP_FORCE = 30;
export const BOUNCE_FORCE = 20;
export const DEATH_LAUNCH_FORCE = 15;
export const BASE_GAME_SPEED = 10;
export const GAME_SPEED = 10;
/** Mutable game speed — updated each frame by EntityManager */
export const gameSpeed = { current: BASE_GAME_SPEED };
export const OBSTACLE_FREEZE_X = -25;
export const OBSTACLE_SPAWN_X = 25;
export const OBSTACLE_POOL_SIZE = 3;
export const SPAWN_DISTANCE_INTERVAL = 30;
// Z-depth layers (each plane is separated by 5)
export const Z_BACKGROUND = -5;
export const Z_GROUND = 0;
export const Z_OBSTACLE = 5;
export const Z_PLAYER = 10;
export const Z_FOREGROUND = 15;
export interface SpriteAnimation {
  row: number;
  startCol: number;
  frames: number;
}

export interface SpritesheetConfig {
  url: string;
  columns: number;
  rows: number;
  animations: Record<string, SpriteAnimation>;
}

export const PLAYER_SPRITE: SpritesheetConfig = {
  url: "/game/sprite/main.avif",
  columns: 6,
  rows: 4,
  animations: {
    run: { row: 0, startCol: 0, frames: 6 },
    jump: { row: 1, startCol: 0, frames: 4 },
    idle: { row: 2, startCol: 1, frames: 1 },
    death: { row: 3, startCol: 0, frames: 3 },
  },
};

export const PRINTER_SPRITE: SpritesheetConfig = {
  url: "/game/sprite/print.avif",
  columns: 2,
  rows: 1,
  animations: {
    idle: { row: 0, startCol: 0, frames: 1 },
    stomped: { row: 0, startCol: 1, frames: 1 },
  },
};

export const CABLES_SPRITE: SpritesheetConfig = {
  url: "/game/sprite/cables.avif",
  columns: 3,
  rows: 1,
  animations: {
    idle: { row: 0, startCol: 0, frames: 3 },
    frozen: { row: 0, startCol: 0, frames: 1 },
  },
};

export const BOSS_SPRITE: SpritesheetConfig = {
  url: "/game/sprite/boss.avif",
  columns: 2,
  rows: 1,
  animations: {
    idle: { row: 0, startCol: 0, frames: 1 },
    stomped: { row: 0, startCol: 1, frames: 1 },
  },
};

export const ELDER_SPRITE: SpritesheetConfig = {
  url: "/game/sprite/elder.avif",
  columns: 2,
  rows: 2,
  animations: {
    walk: { row: 0, startCol: 0, frames: 2 },
    death: { row: 1, startCol: 0, frames: 1 },
  },
};

export const ELDER_FEMALE_SPRITE: SpritesheetConfig = {
  url: "/game/sprite/elder-female.avif",
  columns: 2,
  rows: 2,
  animations: {
    walk: { row: 0, startCol: 0, frames: 2 },
    death: { row: 1, startCol: 0, frames: 1 },
  },
};
