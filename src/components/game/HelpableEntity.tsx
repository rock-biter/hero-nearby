import { useFrame } from '@react-three/fiber'
import { RigidBody, type RapierRigidBody } from '@react-three/rapier'
import {
	type ReactNode,
	forwardRef,
	useCallback,
	useImperativeHandle,
	useRef,
	useState,
} from 'react'
import type { Group } from 'three'
import {
	GAME_SPEED,
	GROUND_Y,
	OBSTACLE_FREEZE_X,
	Z_OBSTACLE,
} from './constants'
import type { ObstacleHandle } from './Obstacle'

interface HelpableEntityProps {
	id: number
	height?: number
	/** Speed factor relative to ground scroll (default 1) */
	speedFactor?: number
	/** Extra horizontal speed in world units/s (positive = rightward drift) */
	walkSpeed?: number
	playing: boolean
	onFreeze: (id: number) => void
	onHelp?: () => void
	onReset?: () => void
	renderOrder?: number
	collider: ReactNode
	children: (helped: boolean) => ReactNode
}

export const HelpableEntity = forwardRef<ObstacleHandle, HelpableEntityProps>(
	function HelpableEntity(
		{
			id,
			height = 3,
			speedFactor = 1,
			walkSpeed = 0,
			playing,
			onFreeze,
			onHelp,
			onReset,
			renderOrder = 0,
			collider,
			children,
		},
		ref,
	) {
		const rigidBodyRef = useRef<RapierRigidBody>(null)
		const groupRef = useRef<Group>(null)
		const activeRef = useRef(false)
		const posXRef = useRef(OBSTACLE_FREEZE_X)
		const helpedRef = useRef(false)
		const [helped, setHelped] = useState(false)
		const yPos = GROUND_Y + height / 2

		const handleHelp = useCallback(() => {
			if (helpedRef.current) return
			helpedRef.current = true
			setHelped(true)
			onHelp?.()
		}, [onHelp])

		useImperativeHandle(ref, () => ({
			activate(x: number) {
				posXRef.current = x
				activeRef.current = true
				helpedRef.current = false
				setHelped(false)
				if (groupRef.current) groupRef.current.visible = true
				onReset?.()
				rigidBodyRef.current?.setTranslation({ x, y: yPos, z: 0 }, true)
				if (rigidBodyRef.current) {
					rigidBodyRef.current.userData = {
						type: 'helpable',
						onHelp: handleHelp,
					}
				}
			},
			freeze() {
				activeRef.current = false
				helpedRef.current = false
				setHelped(false)
				if (groupRef.current) groupRef.current.visible = false
				posXRef.current = OBSTACLE_FREEZE_X
				onReset?.()
				rigidBodyRef.current?.setTranslation(
					{ x: OBSTACLE_FREEZE_X, y: yPos, z: 0 },
					true,
				)
			},
		}))

		useFrame((_, delta) => {
			if (!rigidBodyRef.current || !playing || !activeRef.current) return

			posXRef.current -= GAME_SPEED * speedFactor * delta
			if (!helpedRef.current) {
				posXRef.current += walkSpeed * delta
			}

			if (posXRef.current < OBSTACLE_FREEZE_X) {
				activeRef.current = false
				if (groupRef.current) groupRef.current.visible = false
				rigidBodyRef.current.setTranslation(
					{ x: OBSTACLE_FREEZE_X, y: yPos, z: 0 },
					true,
				)
				onFreeze(id)
				return
			}

			rigidBodyRef.current.setTranslation(
				{ x: posXRef.current, y: yPos, z: 0 },
				true,
			)
		}, -1)

		return (
			<RigidBody
				ref={rigidBodyRef}
				type='kinematicPosition'
				position={[OBSTACLE_FREEZE_X, yPos, 0]}
				colliders={false}
				userData={{ type: 'helpable', onHelp: handleHelp }}
			>
				{collider}
				<group
					ref={groupRef}
					visible={false}
					renderOrder={renderOrder}
					position={[0, 0, Z_OBSTACLE]}
				>
					{children(helped)}
				</group>
			</RigidBody>
		)
	},
)
