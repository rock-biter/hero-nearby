import { Physics } from '@react-three/rapier'
import type { GameState } from './DinoGame'
import { EntityManager } from './EntityManager'
import { Ground } from './Ground'
import { Player } from './Player'

const debug =
	new URLSearchParams(window.location.search).get('debug') === 'true'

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

	return (
		<Physics gravity={[0, -20, 0]} debug={debug}>
			<Player
				gameState={gameState}
				onHit={onHit}
				onDeathComplete={onDeathComplete}
				renderOrder={10}
			/>
			<Ground playing={running} />
			<EntityManager
				gameState={gameState}
				addDistance={addDistance}
				addBonus={addBonus}
			/>
		</Physics>
	)
}
