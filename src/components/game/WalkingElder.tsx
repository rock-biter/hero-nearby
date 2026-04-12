import { useLoader } from '@react-three/fiber'
import { CuboidCollider } from '@react-three/rapier'
import { forwardRef, useCallback, useRef } from 'react'
import { NearestFilter, TextureLoader } from 'three'
import { ELDER_SPRITE } from './constants'
import { HelpableEntity } from './HelpableEntity'
import type { ObstacleHandle } from './Obstacle'
import { Points, type PointsHandle } from './Points'
import { useSprite } from './useSprite'

interface WalkingElderProps {
	id: number
	speedFactor?: number
	playing: boolean
	onFreeze: (id: number) => void
	addBonus?: (points: number) => void
	bonusPoints?: number
	renderOrder?: number
}

const WIDTH = 3
const HEIGHT = 3.5
const WALK_SPEED = 1

function ElderSprite({ helped }: { helped: boolean }) {
	const elderTexture = useSprite(ELDER_SPRITE, 'walk', 4)
	const boyTexture = useLoader(TextureLoader, '/game/sprite/boy.png')
	boyTexture.magFilter = NearestFilter
	boyTexture.minFilter = NearestFilter

	const texture = helped ? boyTexture : elderTexture

	return (
		<mesh>
			<planeGeometry args={[WIDTH, HEIGHT]} />
			<meshBasicMaterial
				map={texture}
				transparent
				alphaTest={0.5}
				depthTest={false}
			/>
		</mesh>
	)
}

export const WalkingElder = forwardRef<ObstacleHandle, WalkingElderProps>(
	function WalkingElder(
		{
			id,
			speedFactor = 1,
			playing,
			onFreeze,
			addBonus,
			bonusPoints = 200,
			renderOrder = 0,
		},
		ref,
	) {
		const pointsRef = useRef<PointsHandle>(null)

		const handleHelp = useCallback(() => {
			addBonus?.(bonusPoints)
			pointsRef.current?.trigger()
		}, [addBonus, bonusPoints])

		const handleFreeze = useCallback(
			(fid: number) => {
				pointsRef.current?.reset()
				onFreeze(fid)
			},
			[onFreeze],
		)

		return (
			<HelpableEntity
				ref={ref}
				id={id}
				height={HEIGHT}
				speedFactor={speedFactor}
				walkSpeed={WALK_SPEED}
				playing={playing}
				onFreeze={handleFreeze}
				onHelp={handleHelp}
				renderOrder={renderOrder}
				collider={
					<CuboidCollider args={[WIDTH / 4, HEIGHT / 2 - 1, 0.25]} sensor />
				}
			>
				{(helped) => (
					<>
						<ElderSprite helped={helped} />
						<Points
							ref={pointsRef}
							points={200}
							position={[0, HEIGHT / 2, 0]}
						/>
					</>
				)}
			</HelpableEntity>
		)
	},
)
