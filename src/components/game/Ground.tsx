import { RigidBody } from '@react-three/rapier'
import { GROUND_HEIGHT, GROUND_Y } from './constants'

export function Ground() {
	return (
		<RigidBody type='fixed' position={[0, GROUND_Y - GROUND_HEIGHT / 2, 0]}>
			<mesh>
				<boxGeometry args={[80, GROUND_HEIGHT, 1]} />
				<meshBasicMaterial color='#a3a3a3' />
			</mesh>
		</RigidBody>
	)
}
