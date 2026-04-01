import tuttiSprite from "@/assets/characters/tutti.webp";

export const SPRITE_URL = tuttiSprite;
export const SPRITE_WIDTH = 1387;
export const SPRITE_HEIGHT = 768;

export interface SpriteCoordinate {
  x: number;
  y: number;
  width: number;
  height: number;
  /** 0-1: percentage from top where the character "sits" on the divider line */
  seatLine: number;
}

export const characters = {
  sittingA: {
    x: 15,
    y: 8,
    width: 165,
    height: 185,
    seatLine: 0.75,
  },
  sittingB: {
    x: 240,
    y: 8,
    width: 170,
    height: 185,
    seatLine: 0.75,
  },
  sittingC: {
    x: 700,
    y: 8,
    width: 170,
    height: 185,
    seatLine: 0.75,
  },
  redHairLaptop: {
    x: 1200,
    y: 195,
    width: 150,
    height: 185,
    seatLine: 0.75,
  },
  redHoodieLaptop: {
    x: 30,
    y: 385,
    width: 155,
    height: 185,
    seatLine: 0.75,
  },
  blondeLaptop: {
    x: 1200,
    y: 8,
    width: 155,
    height: 185,
    seatLine: 0.75,
  },
  standingA: {
    x: 30,
    y: 575,
    width: 140,
    height: 185,
    seatLine: 0.95,
  },
  standingB: {
    x: 200,
    y: 575,
    width: 140,
    height: 185,
    seatLine: 0.95,
  },
} as const satisfies Record<string, SpriteCoordinate>;

export type CharacterId = keyof typeof characters;
