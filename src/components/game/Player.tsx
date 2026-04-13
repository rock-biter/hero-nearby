import { useFrame } from '@react-three/fiber'
import {
	CuboidCollider,
	RigidBody,
	type RapierRigidBody,
} from '@react-three/rapier'
import { useCallback, useEffect, useRef, useState } from 'react'
import { GROUND_Y, JUMP_FORCE, PLAYER_SIZE, PLAYER_SPRITE } from './constants'
import { useSprite } from './useSprite'

function PlayerSprite({ isJumping }: { isJumping: boolean }) {
	const animation = isJumping ? 'jump' : 'run'
	const texture = useSprite(PLAYER_SPRITE, animation, 16)

	return (
		<mesh>
			<planeGeometry args={[PLAYER_SIZE, PLAYER_SIZE]} />
			<meshBasicMaterial map={texture} transparent alphaTest={0.5} />
		</mesh>
	)
}

export function Player() {
	const rigidBodyRef = useRef<RapierRigidBody>(null)
	const [canJump, setCanJump] = useState(true)
	const [isJumping, setIsJumping] = useState(false)

	const jump = useCallback(() => {
		if (!rigidBodyRef.current || !canJump) return

		const velocity = rigidBodyRef.current.linvel()
		// Only jump if roughly on the ground
		if (Math.abs(velocity.y) < 0.1) {
			rigidBodyRef.current.setLinvel({ x: 0, y: JUMP_FORCE, z: 0 }, true)
			setCanJump(false)
			setIsJumping(true)
		}
	}, [canJump])

	// Re-enable jump when landing
	useFrame(() => {
		if (!rigidBodyRef.current) return
		const velocity = rigidBodyRef.current.linvel()
		if (!canJump && Math.abs(velocity.y) < 0.1) {
			const pos = rigidBodyRef.current.translation()
			if (pos.y < GROUND_Y + PLAYER_SIZE / 2 + 0.5) {
				setCanJump(true)
				setIsJumping(false)
			}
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
		>
			<CuboidCollider args={[PLAYER_SIZE / 2, PLAYER_SIZE / 2, 0.25]} />
			<PlayerSprite isJumping={isJumping} />
		</RigidBody>
	)
}
