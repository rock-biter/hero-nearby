import { useFrame } from '@react-three/fiber'
import { useCallback, useEffect, useRef } from 'react'
import { BouncyObstacle } from './BouncyObstacle'
import { Obstacle, type ObstacleHandle } from './Obstacle'
import {
	GAME_SPEED,
	OBSTACLE_POOL_SIZE,
	OBSTACLE_SPAWN_X,
	SPAWN_DISTANCE_INTERVAL,
} from './constants'

interface EntityManagerProps {
	playing: boolean
}

const BOUNCY_POOL_SIZE = 3

export function EntityManager({ playing }: EntityManagerProps) {
	const obstacleRefs = useRef<(ObstacleHandle | null)[]>([])
	const totalPool = OBSTACLE_POOL_SIZE + BOUNCY_POOL_SIZE
	const queueRef = useRef<number[]>([...Array(totalPool).keys()])
	const distanceRef = useRef(0)
	const nextSpawnDistanceRef = useRef(SPAWN_DISTANCE_INTERVAL)

	// Reset when game stops
	useEffect(() => {
		if (!playing) {
			distanceRef.current = 0
			nextSpawnDistanceRef.current = SPAWN_DISTANCE_INTERVAL
			for (const handle of obstacleRefs.current) {
				handle?.freeze()
			}
			queueRef.current = [...Array(totalPool).keys()]
		}
	}, [playing, totalPool])

	const handleFreeze = useCallback((id: number) => {
		queueRef.current.push(id)
	}, [])

	useFrame((_, delta) => {
		if (!playing) return

		distanceRef.current += GAME_SPEED * delta

		if (
			distanceRef.current >= nextSpawnDistanceRef.current &&
			queueRef.current.length > 0
		) {
			const id = queueRef.current.shift()!
			obstacleRefs.current[id]?.activate(OBSTACLE_SPAWN_X)
			nextSpawnDistanceRef.current += SPAWN_DISTANCE_INTERVAL
		}
	})

	return (
		<>
			{Array.from({ length: OBSTACLE_POOL_SIZE }, (_, i) => (
				<Obstacle
					key={i}
					id={i}
					ref={(el) => {
						obstacleRefs.current[i] = el
					}}
					playing={playing}
					onFreeze={handleFreeze}
				/>
			))}
			{Array.from({ length: BOUNCY_POOL_SIZE }, (_, i) => (
				<BouncyObstacle
					key={`bouncy-${i}`}
					id={OBSTACLE_POOL_SIZE + i}
					ref={(el) => {
						obstacleRefs.current[OBSTACLE_POOL_SIZE + i] = el
					}}
					playing={playing}
					onFreeze={handleFreeze}
				/>
			))}
		</>
	)
}
