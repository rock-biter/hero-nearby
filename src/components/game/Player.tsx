import { useFrame } from '@react-three/fiber'
import {
	CuboidCollider,
	RigidBody,
	type RapierRigidBody,
} from '@react-three/rapier'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
	BOUNCE_FORCE,
	GROUND_Y,
	JUMP_FORCE,
	PLAYER_SIZE,
	PLAYER_SPRITE,
} from './constants'
import { useSprite } from './useSprite'

// Jump phases: 'none' | 'launch' | 'rising' | 'falling' | 'landing'
type JumpPhase = 'none' | 'launch' | 'rising' | 'falling' | 'landing'

const JUMP_FRAME_MAP: Record<Exclude<JumpPhase, 'none'>, number> = {
	launch: 0,
	rising: 1,
	falling: 2,
	landing: 3,
}

function PlayerSprite({
	jumpPhase,
	playing,
}: {
	jumpPhase: JumpPhase
	playing: boolean
}) {
	const isJumping = jumpPhase !== 'none'
	const animation = !playing ? 'idle' : isJumping ? 'jump' : 'run'
	const manualFrame = !playing
		? 0
		: isJumping
			? JUMP_FRAME_MAP[jumpPhase]
			: undefined
	const texture = useSprite(PLAYER_SPRITE, animation, 16, manualFrame)

	return (
		<mesh>
			<planeGeometry args={[PLAYER_SIZE, PLAYER_SIZE]} />
			<meshBasicMaterial map={texture} transparent alphaTest={0.5} />
		</mesh>
	)
}

export function Player({
	playing,
	onHit,
}: {
	playing: boolean
	onHit?: () => void
}) {
	const rigidBodyRef = useRef<RapierRigidBody>(null)
	const [canJump, setCanJump] = useState(true)
	const [jumpPhase, setJumpPhase] = useState<JumpPhase>('none')
	const launchTimerRef = useRef(0)

	// Reset player state when game stops
	useEffect(() => {
		if (!playing && rigidBodyRef.current) {
			rigidBodyRef.current.setTranslation(
				{ x: -4, y: GROUND_Y + PLAYER_SIZE / 2 + 0.51, z: 0 },
				true,
			)
			rigidBodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true)
			setJumpPhase('none')
			setCanJump(true)
		}
	}, [playing])

	const jump = useCallback(() => {
		if (!rigidBodyRef.current || !canJump || !playing) return

		const velocity = rigidBodyRef.current.linvel()
		// Only jump if roughly on the ground
		if (Math.abs(velocity.y) < 0.1) {
			rigidBodyRef.current.setLinvel({ x: 0, y: JUMP_FORCE, z: 0 }, true)
			setCanJump(false)
			setJumpPhase('launch')
			launchTimerRef.current = 0
		}
	}, [canJump, playing])

	useFrame((_, delta) => {
		if (!rigidBodyRef.current) return
		const velocity = rigidBodyRef.current.linvel()
		const pos = rigidBodyRef.current.translation()
		const onGround =
			Math.abs(velocity.y) < 0.1 && pos.y < GROUND_Y + PLAYER_SIZE / 2 + 0.5

		switch (jumpPhase) {
			case 'launch':
				// Show frames 0→1 quickly, then transition to rising
				launchTimerRef.current += delta
				if (launchTimerRef.current > 0.1) {
					setJumpPhase('rising')
				}
				break
			case 'rising':
				if (velocity.y <= 0) {
					setJumpPhase('falling')
				}
				break
			case 'falling':
				if (onGround) {
					setJumpPhase('landing')
					launchTimerRef.current = 0
				}
				break
			case 'landing':
				launchTimerRef.current += delta
				if (launchTimerRef.current > 0.1) {
					setJumpPhase('none')
					setCanJump(true)
				}
				break
			default:
				if (!canJump && onGround) {
					setCanJump(true)
				}
				break
		}
	})

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.code === 'Space') {
				e.preventDefault()
				jump()
			}
		}

		window.addEventListener('keydown', handleKeyDown)
		return () => window.removeEventListener('keydown', handleKeyDown)
	}, [jump])

	return (
		<RigidBody
			ref={rigidBodyRef}
			position={[-4, GROUND_Y + PLAYER_SIZE / 2 + 0.51, 0]}
			lockRotations
			lockTranslations={false}
			enabledTranslations={[false, true, false]}
			mass={1}
			gravityScale={2.5}
			colliders={false}
			onIntersectionEnter={({ other }) => {
				if (!playing || !rigidBodyRef.current) return
				const data = other.rigidBody?.userData as
					| { type?: string; onStomp?: () => void }
					| undefined
				if (data?.type === 'stomped') return
				if (data?.type === 'bouncy') {
					const vel = rigidBodyRef.current.linvel()
					if (vel.y < 0) {
						rigidBodyRef.current.setLinvel(
							{ x: 0, y: BOUNCE_FORCE, z: 0 },
							true,
						)
						setCanJump(false)
						setJumpPhase('rising')
						data.onStomp?.()
						return
					}
				}
				onHit?.()
			}}
		>
			<CuboidCollider
				args={[PLAYER_SIZE / 8, (PLAYER_SIZE * 3) / 8, 0.25]}
				position={[0, +(PLAYER_SIZE * 3) / 8 - PLAYER_SIZE / 2, 0]}
			/>
			<PlayerSprite jumpPhase={jumpPhase} playing={playing} />
		</RigidBody>
	)
}
