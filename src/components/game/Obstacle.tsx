import { useFrame } from '@react-three/fiber'
import {
	CuboidCollider,
	RigidBody,
	type RapierRigidBody,
} from '@react-three/rapier'
import { forwardRef, useImperativeHandle, useRef } from 'react'
import type { Mesh } from 'three'
import { GAME_SPEED, GROUND_Y, OBSTACLE_FREEZE_X } from './constants'

export interface ObstacleHandle {
	activate(x: number): void
	freeze(): void
}

interface ObstacleProps {
	id: number
	width?: number
	height?: number
	speedFactor?: number
	playing: boolean
	onFreeze: (id: number) => void
}

export const Obstacle = forwardRef<ObstacleHandle, ObstacleProps>(
	function Obstacle(
		{ id, width = 2, height = 1, speedFactor = 1, playing, onFreeze },
		ref,
	) {
		const rigidBodyRef = useRef<RapierRigidBody>(null)
		const meshRef = useRef<Mesh>(null)
		const activeRef = useRef(false)
		const posXRef = useRef(OBSTACLE_FREEZE_X)
		const showDelayRef = useRef(-1)
		const yPos = GROUND_Y + height / 2

		useImperativeHandle(ref, () => ({
			activate(x: number) {
				posXRef.current = x
				activeRef.current = true
				showDelayRef.current = 1
				rigidBodyRef.current?.setTranslation({ x, y: yPos, z: 0 }, true)
				rigidBodyRef.current?.setNextKinematicTranslation({
					x,
					y: yPos,
					z: 0,
				})
			},
			freeze() {
				activeRef.current = false
				posXRef.current = OBSTACLE_FREEZE_X
				if (meshRef.current) meshRef.current.visible = false
				rigidBodyRef.current?.setTranslation(
					{ x: OBSTACLE_FREEZE_X, y: yPos, z: 0 },
					true,
				)
				rigidBodyRef.current?.setNextKinematicTranslation({
					x: OBSTACLE_FREEZE_X,
					y: yPos,
					z: 0,
				})
			},
		}))

		useFrame((_, delta) => {
			if (!rigidBodyRef.current || !playing || !activeRef.current) return

			if (showDelayRef.current > 0) {
				showDelayRef.current--
				return
			}
			if (showDelayRef.current === 0) {
				if (meshRef.current) meshRef.current.visible = true
				showDelayRef.current = -1
			}

			posXRef.current -= GAME_SPEED * speedFactor * delta

			if (posXRef.current < OBSTACLE_FREEZE_X) {
				activeRef.current = false
				if (meshRef.current) meshRef.current.visible = false
				rigidBodyRef.current.setNextKinematicTranslation({
					x: OBSTACLE_FREEZE_X,
					y: yPos,
					z: 0,
				})
				onFreeze(id)
				return
			}

			rigidBodyRef.current.setNextKinematicTranslation({
				x: posXRef.current,
				y: yPos,
				z: 0,
			})
		})

		return (
			<RigidBody
				ref={rigidBodyRef}
				type='kinematicPosition'
				position={[OBSTACLE_FREEZE_X, yPos, 0]}
				colliders={false}
				userData={{ type: 'deadly' }}
			>
				<CuboidCollider args={[width / 2, height / 2, 0.25]} sensor />
				<mesh ref={meshRef} visible={false}>
					<boxGeometry args={[width, height, 0.5]} />
					<meshBasicMaterial color='#666' />
				</mesh>
			</RigidBody>
		)
	},
)
