import { useFrame } from '@react-three/fiber'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { useRef } from 'react'
import type { Group } from 'three'
import { GAME_SPEED, GROUND_Y, OBSTACLE_FREEZE_X } from './constants'

interface ObstacleProps {
	width?: number
	height?: number
	x: number
	speedFactor?: number
	playing: boolean
	active: boolean
	onFreeze?: () => void
}

export function Obstacle({
	width = 2,
	height = 2,
	x,
	speedFactor = 1,
	playing,
	active,
	onFreeze,
}: ObstacleProps) {
	const meshRef = useRef<Group>(null)
	const posRef = useRef(x)
	const frozenRef = useRef(false)

	useFrame((_, delta) => {
		if (!meshRef.current || !playing || !active || frozenRef.current) return

		posRef.current -= GAME_SPEED * speedFactor * delta

		if (posRef.current < OBSTACLE_FREEZE_X) {
			frozenRef.current = true
			onFreeze?.()
			return
		}

		meshRef.current.position.x = posRef.current
	})

	return (
		<group
			ref={meshRef}
			position={[posRef.current, GROUND_Y + height / 2, 0]}
		>
			<RigidBody type='fixed' colliders={false}>
				<CuboidCollider args={[width / 2, height / 2, 0.25]} />
				<mesh>
					<boxGeometry args={[width, height, 0.5]} />
					<meshBasicMaterial color='#666' />
				</mesh>
			</RigidBody>
		</group>
	)
}
