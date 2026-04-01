import { Canvas } from '@react-three/fiber'
import { Suspense, useCallback, useRef, useState } from 'react'
import { Scene } from './Scene'
import { useScore } from './useScore'

export function DinoGame() {
	const containerRef = useRef<HTMLDivElement>(null)
	const [playing, setPlaying] = useState(false)
	const { score, addDistance, addBonus, reset: resetScore } = useScore()

	const handleClick = useCallback(() => {
		if (!playing) return
		// Dispatch a spacebar event so the Player picks it up
		window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' }))
	}, [playing])

	const handlePlay = useCallback(() => {
		setPlaying(true)
	}, [])

	const handleHit = useCallback(() => {
		setPlaying(false)
		resetScore()
	}, [resetScore])

	return (
		<div
			ref={containerRef}
			role='button'
			tabIndex={0}
			onClick={handleClick}
			onKeyDown={(e) => {
				if (e.code === 'Space') {
					e.preventDefault()
					if (!playing) {
						handlePlay()
					} else {
						handleClick()
					}
				}
			}}
			className='relative w-full h-162.5 cursor-pointer select-none overflow-hidden outline-0'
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
					<Scene
						playing={playing}
						onHit={handleHit}
						addDistance={addDistance}
						addBonus={addBonus}
					/>
				</Suspense>
			</Canvas>

			<div className='absolute top-4 right-4 z-10 font-mono text-4xl font-bold text-white drop-shadow-md'>
				{score}
			</div>

			{!playing && (
				<button
					type='button'
					onClick={(e) => {
						e.stopPropagation()
						handlePlay()
					}}
					className='absolute z-10 top-1/2 left-3/5 -translate-x-1/2 -translate-y-1/2 m-auto w-44 aspect-769/324 bg-contain bg-center bg-no-repeat cursor-pointer border-none outline-none p-0'
					style={{ backgroundImage: "url('/game/ui/play.png')" }}
					aria-label='Avvia il gioco'
				/>
			)}
		</div>
	)
}
