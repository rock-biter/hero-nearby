import { Physics } from '@react-three/rapier'
import { EntityManager } from './EntityManager'
import { Ground } from './Ground'
import { Player } from './Player'

const debug =
	new URLSearchParams(window.location.search).get('debug') === 'true'

export function Scene({
	playing,
	onHit,
	addDistance,
	addBonus,
}: {
	playing: boolean
	onHit: () => void
	addDistance: (meters: number) => void
	addBonus: (points: number) => void
}) {
	return (
		<Physics gravity={[0, -20, 0]} debug={debug}>
			<Player playing={playing} onHit={onHit} />
			<Ground playing={playing} />
			<EntityManager
				playing={playing}
				addDistance={addDistance}
				addBonus={addBonus}
			/>
		</Physics>
	)
}
