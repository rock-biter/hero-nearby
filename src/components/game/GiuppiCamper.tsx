import { useLoader } from '@react-three/fiber'
import { CuboidCollider } from '@react-three/rapier'
import { forwardRef, useCallback, useRef } from 'react'
import { NearestFilter, TextureLoader } from 'three'
import { GroundObstacle } from './GroundObstacle'
import type { ObstacleHandle } from './Obstacle'
import { Points, type PointsHandle } from './Points'

interface GiuppiCamperProps {
	id: number
	speedFactor?: number
	playing: boolean
	onFreeze: (id: number) => void
	addBonus?: (points: number) => void
	bonusPoints?: number
	renderOrder?: number
}

const WIDTH = 8
const HEIGHT = 4.5
const FRONT_SENSOR_HEIGHT = HEIGHT - 0.9
const FRONT_SENSOR_THICKNESS = 0.8
const CABIN_WIDTH = WIDTH * 0.55
const BODY_WIDTH = WIDTH - CABIN_WIDTH
const CABIN_DROP = 0.25

function GiuppiCamperSprite() {
	const texture = useLoader(TextureLoader, '/game/sprite/giuppi-camper.png')
	texture.magFilter = NearestFilter
	texture.minFilter = NearestFilter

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

export const GiuppiCamper = forwardRef<ObstacleHandle, GiuppiCamperProps>(
	function GiuppiCamper(
		{
			id,
			speedFactor = 1,
			playing,
			onFreeze,
			addBonus,
			bonusPoints = 500,
			renderOrder = 0,
		},
		ref,
	) {
		const pointsRef = useRef<PointsHandle>(null)
		const walkedRef = useRef(false)

		const handleWalkOn = useCallback(() => {
			if (walkedRef.current) return
			walkedRef.current = true
			addBonus?.(bonusPoints)
			pointsRef.current?.trigger()
		}, [addBonus, bonusPoints])

		const handleFreeze = useCallback(
			(fid: number) => {
				walkedRef.current = false
				pointsRef.current?.reset()
				onFreeze(fid)
			},
			[onFreeze],
		)

		return (
			<GroundObstacle
				ref={ref}
				id={id}
				height={HEIGHT}
				speedFactor={speedFactor}
				playing={playing}
				onFreeze={handleFreeze}
				onWalkOn={handleWalkOn}
				renderOrder={renderOrder}
				colliders={
					<>
						{/* Left solid body (cabin) – slightly lower */}
						<CuboidCollider
							args={[
								CABIN_WIDTH / 2 - FRONT_SENSOR_THICKNESS / 2,
								HEIGHT / 2,
								0.25,
							]}
							position={[
								-(WIDTH - CABIN_WIDTH) / 2 + FRONT_SENSOR_THICKNESS / 2,
								0,
								0,
							]}
						/>
						{/* Right solid body (main body) */}
						<CuboidCollider
							args={[BODY_WIDTH / 2, HEIGHT / 2 - CABIN_DROP, 0.25]}
							position={[CABIN_WIDTH / 2, -CABIN_DROP, 0]}
						/>
						{/* Front sensor – deadly, slightly shorter so player clears it from above */}
						<CuboidCollider
							args={[FRONT_SENSOR_THICKNESS / 2, FRONT_SENSOR_HEIGHT / 2, 0.25]}
							position={[
								-WIDTH / 2 + FRONT_SENSOR_THICKNESS / 2,
								-(HEIGHT - FRONT_SENSOR_HEIGHT) / 2,
								0,
							]}
							sensor
						/>
					</>
				}
			>
				<GiuppiCamperSprite />
				<Points ref={pointsRef} points={500} position={[0, HEIGHT / 2, 0]} />
			</GroundObstacle>
		)
	},
)
