import { Canvas } from '@react-three/fiber'
import { Suspense, useCallback, useRef } from 'react'
import { Scene } from './Scene'

export function DinoGame() {
	const containerRef = useRef<HTMLDivElement>(null)

	const handleClick = useCallback(() => {
		// Dispatch a spacebar event so the Player picks it up
		window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' }))
	}, [])

	return (
		<div
			ref={containerRef}
			role='button'
			tabIndex={0}
			onClick={handleClick}
			onKeyDown={(e) => {
				if (e.code === 'Space') {
					e.preventDefault()
					handleClick()
				}
			}}
			className='w-full h-162.5 cursor-pointer select-none overflow-hidden outline-0'
			style={{ background: '#A1DCFA' }}
		>
			<Canvas
				orthographic
				camera={{
					zoom: 40,
					position: [0, 0, 10],
					near: 0.1,
					far: 100,
				}}
				gl={{
					antialias: false,
					powerPreference: 'default',
				}}
				onCreated={({ gl }) => {
					const canvas = gl.domElement
					canvas.addEventListener('webglcontextlost', (e) => {
						e.preventDefault()
					})
					canvas.addEventListener('webglcontextrestored', () => {
						gl.forceContextRestore?.()
					})
				}}
			>
				<Suspense fallback={null}>
					<Scene />
				</Suspense>
			</Canvas>
		</div>
	)
}
