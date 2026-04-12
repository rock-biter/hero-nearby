import { useFrame } from '@react-three/fiber'
import { useCallback, useEffect, useRef } from 'react'
import { Cables } from './Cables'
import type { GameState } from './DinoGame'
import { GiuppiCamper } from './GiuppiCamper'
import type { ObstacleHandle } from './Obstacle'
import { Printer } from './Printer'
import {
	GAME_SPEED,
	OBSTACLE_SPAWN_X,
	SPAWN_DISTANCE_INTERVAL,
} from './constants'

interface EntityManagerProps {
	gameState: GameState
	addDistance: (meters: number) => void
	addBonus: (points: number) => void
}

const OBSTACLE_POOL_SIZE = 2
const PRINTER_POOL_SIZE = 2

const CAMPER_MILESTONES = [150, 250, 500, 1000, 2500]
const CAMPER_RECURRING_INTERVAL = 2500
const CAMPER_SAFE_GAP = 20

function shuffle(arr: number[]) {
	for (let i = arr.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[arr[i], arr[j]] = [arr[j], arr[i]]
	}
	return arr
}

function getNextCamperMilestone(distance: number): number {
	for (const m of CAMPER_MILESTONES) {
		if (distance < m) return m
	}
	const last = CAMPER_MILESTONES[CAMPER_MILESTONES.length - 1]
	const past = distance - last
	return (
		last +
		(Math.floor(past / CAMPER_RECURRING_INTERVAL) + 1) *
			CAMPER_RECURRING_INTERVAL
	)
}

export function EntityManager({
	gameState,
	addDistance,
	addBonus,
}: EntityManagerProps) {
	const obstacleRefs = useRef<(ObstacleHandle | null)[]>([])
	const camperRef = useRef<ObstacleHandle | null>(null)
	const totalPool = OBSTACLE_POOL_SIZE + PRINTER_POOL_SIZE
	const queueRef = useRef<number[]>(shuffle([...Array(totalPool).keys()]))
	const distanceRef = useRef(0)
	const nextSpawnDistanceRef = useRef(SPAWN_DISTANCE_INTERVAL)
	const nextCamperDistanceRef = useRef(CAMPER_MILESTONES[0])

	const running = gameState === 'running'

	// Reset only when returning to idle (not during dying)
	useEffect(() => {
		if (gameState === 'idle') {
			distanceRef.current = 0
			nextSpawnDistanceRef.current = SPAWN_DISTANCE_INTERVAL
			nextCamperDistanceRef.current = CAMPER_MILESTONES[0]
			for (const handle of obstacleRefs.current) {
				handle?.freeze()
			}
			camperRef.current?.freeze()
			queueRef.current = shuffle([...Array(totalPool).keys()])
		}
	}, [gameState, totalPool])

	const handleFreeze = useCallback((id: number) => {
		queueRef.current.push(id)
	}, [])

	useFrame((_, delta) => {
		if (!running) return

		const distance = GAME_SPEED * delta
		distanceRef.current += distance
		addDistance(distance)

		// Spawn regular obstacles (skip if too close to camper milestone)
		if (
			distanceRef.current >= nextSpawnDistanceRef.current &&
			queueRef.current.length > 0
		) {
			const distToCamper = nextCamperDistanceRef.current - distanceRef.current
			if (distToCamper >= 0 && distToCamper < CAMPER_SAFE_GAP) {
				// Too close to an upcoming camper, delay this obstacle
				nextSpawnDistanceRef.current =
					nextCamperDistanceRef.current + CAMPER_SAFE_GAP
			} else {
				const id = queueRef.current.shift()!
				obstacleRefs.current[id]?.activate(OBSTACLE_SPAWN_X)
				nextSpawnDistanceRef.current += SPAWN_DISTANCE_INTERVAL
			}
		}

		// Spawn camper at milestones
		if (distanceRef.current >= nextCamperDistanceRef.current) {
			camperRef.current?.activate(OBSTACLE_SPAWN_X)
			nextCamperDistanceRef.current = getNextCamperMilestone(
				distanceRef.current,
			)
			// Push next obstacle spawn after the camper
			const minNext = distanceRef.current + CAMPER_SAFE_GAP
			if (nextSpawnDistanceRef.current < minNext) {
				nextSpawnDistanceRef.current = minNext
			}
		}
	}, -1)

	return (
		<>
			{Array.from({ length: OBSTACLE_POOL_SIZE }, (_, i) => (
				<Cables
					key={i}
					id={i}
					ref={(el) => {
						obstacleRefs.current[i] = el
					}}
					playing={running}
					onFreeze={handleFreeze}
				/>
			))}
			{Array.from({ length: PRINTER_POOL_SIZE }, (_, i) => (
				<Printer
					key={`printer-${i}`}
					id={OBSTACLE_POOL_SIZE + i}
					ref={(el) => {
						obstacleRefs.current[OBSTACLE_POOL_SIZE + i] = el
					}}
					playing={running}
					onFreeze={handleFreeze}
					addBonus={addBonus}
				/>
			))}
			<GiuppiCamper
				ref={(el) => {
					camperRef.current = el
				}}
				id={totalPool}
				playing={running}
				onFreeze={() => {}}
				addBonus={addBonus}
			/>
		</>
	)
}
