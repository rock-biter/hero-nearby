import { Physics } from '@react-three/rapier'
import { Ground } from './Ground'
import { Player } from './Player'

export function Scene() {
	return (
		<Physics gravity={[0, -20, 0]}>
			<Player />
			<Ground />
		</Physics>
	)
}
