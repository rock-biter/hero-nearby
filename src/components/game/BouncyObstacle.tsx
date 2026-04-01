import { useFrame } from '@react-three/fiber'
import {
	CuboidCollider,
	RigidBody,
	type RapierRigidBody,
} from '@react-three/rapier'
import {
	forwardRef,
	useCallback,
	useImperativeHandle,
	useRef,
	useState,
} from 'react'
import type { Mesh } from 'three'
import { GAME_SPEED, GROUND_Y, OBSTACLE_FREEZE_X } from './constants'
import type { ObstacleHandle } from './Obstacle'

interface BouncyObstacleProps {
	id: number
	width?: number
	height?: number
	speedFactor?: number
	playing: boolean
	onFreeze: (id: number) => void
}

export const BouncyObstacle = forwardRef<ObstacleHandle, BouncyObstacleProps>(
	function BouncyObstacle(
		{ id, width = 2, height = 1.5, speedFactor = 1, playing, onFreeze },
		ref,
	) {
		const rigidBodyRef = useRef<RapierRigidBody>(null)
		const meshRef = useRef<Mesh>(null)
		const activeRef = useRef(false)
		const posXRef = useRef(OBSTACLE_FREEZE_X)
		const stompedRef = useRef(false)
		const [stomped, setStomped] = useState(false)
		const showDelayRef = useRef(-1)
		const yPos = GROUND_Y + height / 2

		const handleStomp = useCallback(() => {
			if (stompedRef.current) return
			stompedRef.current = true
			setStomped(true)
			if (rigidBodyRef.current) {
				rigidBodyRef.current.userData = { type: 'stomped' }
			}
		}, [])

		useImperativeHandle(ref, () => ({
			activate(x: number) {
				posXRef.current = x
				activeRef.current = true
				stompedRef.current = false
				setStomped(false)
				showDelayRef.current = 2
				rigidBodyRef.current?.setNextKinematicTranslation({
					x,
					y: yPos,
					z: 0,
				})
				if (rigidBodyRef.current) {
					rigidBodyRef.current.userData = {
						type: 'bouncy',
						onStomp: handleStomp,
					}
				}
			},
			freeze() {
				activeRef.current = false
				stompedRef.current = false
				setStomped(false)
				posXRef.current = OBSTACLE_FREEZE_X
				if (meshRef.current) meshRef.current.visible = false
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
				userData={{ type: 'bouncy', onStomp: handleStomp }}
			>
				<CuboidCollider args={[width / 2, height / 2, 0.25]} sensor />
				<mesh ref={meshRef} visible={false}>
					<boxGeometry args={[width, height, 0.5]} />
					<meshBasicMaterial color={stomped ? '#aaa' : '#4ade80'} />
				</mesh>
			</RigidBody>
		)
	},
)
