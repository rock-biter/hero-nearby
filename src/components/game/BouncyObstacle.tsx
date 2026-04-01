import { useFrame } from '@react-three/fiber'
import {
	CuboidCollider,
	RigidBody,
	type RapierRigidBody,
} from '@react-three/rapier'
import {
	type ReactNode,
	forwardRef,
	useCallback,
	useImperativeHandle,
	useRef,
	useState,
} from 'react'
import { GAME_SPEED, GROUND_Y, OBSTACLE_FREEZE_X } from './constants'
import type { ObstacleHandle } from './Obstacle'

interface BouncyObstacleProps {
	id: number
	width?: number
	height?: number
	speedFactor?: number
	playing: boolean
	onFreeze: (id: number) => void
	onStomp?: () => void
	onReset?: () => void
	children: (stomped: boolean) => ReactNode
}

export const BouncyObstacle = forwardRef<ObstacleHandle, BouncyObstacleProps>(
	function BouncyObstacle(
		{
			id,
			width = 2,
			height = 1.5,
			speedFactor = 1,
			playing,
			onFreeze,
			onStomp,
			onReset,
			children,
		},
		ref,
	) {
		const rigidBodyRef = useRef<RapierRigidBody>(null)
		const activeRef = useRef(false)
		const posXRef = useRef(OBSTACLE_FREEZE_X)
		const stompedRef = useRef(false)
		const [stomped, setStomped] = useState(false)
		const showDelayRef = useRef(-1)
		const [visible, setVisible] = useState(false)
		const yPos = GROUND_Y + height / 2

		const handleStomp = useCallback(() => {
			if (stompedRef.current) return
			stompedRef.current = true
			setStomped(true)
			onStomp?.()
			if (rigidBodyRef.current) {
				rigidBodyRef.current.userData = { type: 'stomped' }
			}
		}, [onStomp])

		useImperativeHandle(ref, () => ({
			activate(x: number) {
				posXRef.current = x
				activeRef.current = true
				stompedRef.current = false
				setStomped(false)
				setVisible(false)
				showDelayRef.current = 2
				onReset?.()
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
				setVisible(false)
				posXRef.current = OBSTACLE_FREEZE_X
				onReset?.()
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
				setVisible(true)
				showDelayRef.current = -1
			}

			posXRef.current -= GAME_SPEED * speedFactor * delta

			if (posXRef.current < OBSTACLE_FREEZE_X) {
				activeRef.current = false
				setVisible(false)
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
				userData={
					stomped
						? { type: 'stomped' }
						: { type: 'bouncy', onStomp: handleStomp }
				}
			>
				<CuboidCollider args={[width / 2, height / 2, 0.25]} sensor />
				<group visible={visible}>{children(stomped)}</group>
			</RigidBody>
		)
	},
)
