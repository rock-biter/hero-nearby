import { Physics } from '@react-three/rapier'
import { Ground } from './Ground'
import { Player } from './Player'

export function Scene({ playing }: { playing: boolean }) {
	return (
		<Physics gravity={[0, -20, 0]}>
			<Player playing={playing} />
			<Ground />
		</Physics>
	)
}
