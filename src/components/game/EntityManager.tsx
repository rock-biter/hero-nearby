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
const GIUPPI_CAMPER_POOL_SIZE = 1

function shuffle(arr: number[]) {
	for (let i = arr.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[arr[i], arr[j]] = [arr[j], arr[i]]
	}
	return arr
}

export function EntityManager({
	gameState,
	addDistance,
	addBonus,
}: EntityManagerProps) {
	const obstacleRefs = useRef<(ObstacleHandle | null)[]>([])
	const totalPool =
		OBSTACLE_POOL_SIZE + PRINTER_POOL_SIZE + GIUPPI_CAMPER_POOL_SIZE
	const queueRef = useRef<number[]>(shuffle([...Array(totalPool).keys()]))
	const distanceRef = useRef(0)
	const nextSpawnDistanceRef = useRef(SPAWN_DISTANCE_INTERVAL)

	const running = gameState === 'running'

	// Reset only when returning to idle (not during dying)
	useEffect(() => {
		if (gameState === 'idle') {
			distanceRef.current = 0
			nextSpawnDistanceRef.current = SPAWN_DISTANCE_INTERVAL
			for (const handle of obstacleRefs.current) {
				handle?.freeze()
			}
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

		if (
			distanceRef.current >= nextSpawnDistanceRef.current &&
			queueRef.current.length > 0
		) {
			const id = queueRef.current.shift()!
			obstacleRefs.current[id]?.activate(OBSTACLE_SPAWN_X)
			nextSpawnDistanceRef.current += SPAWN_DISTANCE_INTERVAL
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
			{Array.from({ length: GIUPPI_CAMPER_POOL_SIZE }, (_, i) => (
				<GiuppiCamper
					key={`giuppi-camper-${i}`}
					id={OBSTACLE_POOL_SIZE + PRINTER_POOL_SIZE + i}
					ref={(el) => {
						obstacleRefs.current[OBSTACLE_POOL_SIZE + PRINTER_POOL_SIZE + i] =
							el
					}}
					playing={running}
					onFreeze={handleFreeze}
				/>
			))}

			<GiuppiCamper
				id={100}
				key={`giuppi-camper-100`}
				playing={true}
				onFreeze={() => {}}
			/>
		</>
	)
}
