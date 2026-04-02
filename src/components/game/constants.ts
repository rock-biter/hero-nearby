export const GROUND_Y = -2
export const GROUND_HEIGHT = 10
export const PLAYER_SIZE = 3.5
export const JUMP_FORCE = 20
export const BOUNCE_FORCE = 15
export const DEATH_LAUNCH_FORCE = 15
export const GAME_SPEED = 14
export const OBSTACLE_FREEZE_X = -25
export const OBSTACLE_SPAWN_X = 25
export const OBSTACLE_POOL_SIZE = 3
export const SPAWN_DISTANCE_INTERVAL = 30

export interface SpriteAnimation {
	row: number
	startCol: number
	frames: number
}

export interface SpritesheetConfig {
	url: string
	columns: number
	rows: number
	animations: Record<string, SpriteAnimation>
}

export const PLAYER_SPRITE: SpritesheetConfig = {
	url: '/game/sprite/main.png',
	columns: 6,
	rows: 4,
	animations: {
		run: { row: 0, startCol: 0, frames: 6 },
		jump: { row: 1, startCol: 0, frames: 4 },
		idle: { row: 2, startCol: 1, frames: 1 },
		death: { row: 3, startCol: 0, frames: 3 },
	},
}

export const PRINTER_SPRITE: SpritesheetConfig = {
	url: '/game/sprite/print.png',
	columns: 2,
	rows: 1,
	animations: {
		idle: { row: 0, startCol: 0, frames: 1 },
		stomped: { row: 0, startCol: 1, frames: 1 },
	},
}

export const CABLES_SPRITE: SpritesheetConfig = {
	url: '/game/sprite/cables.png',
	columns: 3,
	rows: 1,
	animations: {
		idle: { row: 0, startCol: 0, frames: 3 },
		frozen: { row: 0, startCol: 0, frames: 1 },
	},
}
