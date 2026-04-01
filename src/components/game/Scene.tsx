import { useLoader } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { useState } from 'react'
import { NearestFilter, TextureLoader } from 'three'
import type { GameState } from './DinoGame'
import { EntityManager } from './EntityManager'
import { Ground } from './Ground'
import { Player } from './Player'

const debug =
	new URLSearchParams(window.location.search).get('debug') === 'true'

function GameOver() {
	const texture = useLoader(TextureLoader, '/game/ui/game-over.png')
	texture.magFilter = NearestFilter
	texture.minFilter = NearestFilter
	const aspect = texture.image.width / texture.image.height
	const height = 3
	const width = height * aspect

	return (
		<mesh position={[0, 2, 5]} renderOrder={20}>
			<planeGeometry args={[width, height]} />
			<meshBasicMaterial
				map={texture}
				transparent
				alphaTest={0.5}
				depthTest={false}
			/>
		</mesh>
	)
}

export function Scene({
	gameState,
	onHit,
	onDeathComplete,
	addDistance,
	addBonus,
}: {
	gameState: GameState
	onHit: () => void
	onDeathComplete: () => void
	addDistance: (meters: number) => void
	addBonus: (points: number) => void
}) {
	const running = gameState === 'running'
	const [showGameOver, setShowGameOver] = useState(false)

	const handleLanded = () => setShowGameOver(true)

	// Reset when going back to idle
	if (gameState === 'idle' && showGameOver) {
		setShowGameOver(false)
	}

	return (
		<Physics gravity={[0, -20, 0]} debug={debug}>
			<Player
				gameState={gameState}
				onHit={onHit}
				onDeathComplete={onDeathComplete}
				onLanded={handleLanded}
				renderOrder={10}
			/>
			<Ground playing={running} />
			<EntityManager
				gameState={gameState}
				addDistance={addDistance}
				addBonus={addBonus}
			/>
			{showGameOver && <GameOver />}
		</Physics>
	)
}
