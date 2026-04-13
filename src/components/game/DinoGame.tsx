import { Canvas } from '@react-three/fiber'
import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { audioManager } from './AudioManager'
import { Scene } from './Scene'
import { StatsIndicators } from './StatsIndicators'
import { useGameStats } from './useGameStats'
import { useScore } from './useScore'

export type GameState = 'idle' | 'running' | 'dying'

export function DinoGame({ fullscreen }: { fullscreen?: boolean }) {
	const containerRef = useRef<HTMLDivElement>(null)
	const [gameState, setGameState] = useState<GameState>('idle')
	const {
		score,
		distance,
		addDistance,
		addBonus,
		reset: resetScore,
	} = useScore()
	const { stats, increment: incrementStat, reset: resetStats } = useGameStats()

	useEffect(() => {
		audioManager.preload()
	}, [])

	const handleClick = useCallback(() => {
		if (gameState !== 'running') return
		window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' }))
	}, [gameState])

	const handlePlay = useCallback(() => {
		setGameState('running')
		audioManager.playMusic()
	}, [])

	const handleHit = useCallback(() => {
		setGameState('dying')
		audioManager.stopMusic()
		audioManager.playSfx('playerDie')
		incrementStat('playerDeaths')
	}, [incrementStat])

	const handleDeathComplete = useCallback(() => {
		setGameState('idle')
		resetScore()
		resetStats()
		audioManager.stopSfx('playerDie')
	}, [resetScore, resetStats])

	return (
		<div
			ref={containerRef}
			role='button'
			tabIndex={0}
			onClick={handleClick}
			onKeyDown={(e) => {
				if (e.code === 'Space') {
					e.preventDefault()
					if (gameState === 'idle') {
						handlePlay()
					} else if (gameState === 'running') {
						handleClick()
					}
				}
			}}
			className={`relative w-full cursor-pointer select-none overflow-hidden outline-0 ${fullscreen ? 'h-screen' : 'h-full'}`}
			style={{ background: '#A1DCFA' }}
		>
			<Canvas
				orthographic
				camera={{
					zoom: 50,
					position: [0, 0, 50],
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
						gameState={gameState}
						onHit={handleHit}
						onDeathComplete={handleDeathComplete}
						addDistance={addDistance}
						addBonus={addBonus}
						onStat={incrementStat}
					/>
				</Suspense>
			</Canvas>

			<StatsIndicators stats={stats} />

			<div className="absolute font-['Press_Start_2P'] top-4 right-4 z-10 text-right drop-shadow-md">
				<div
					className='text-5xl font-bold text-yellow-300'
					style={{
						textShadow:
							'5px 0px 0 black, -5px 0px 0 black, 0px -5px 0 black, 0px 5px 0 black',
					}}
				>
					{score}
					<span className='text-3xl'>pti</span>
				</div>
				<div
					className='text-3xl mt-3 text-white'
					style={{
						textShadow:
							'4px 0px 0 black, -4px 0px 0 black, 0px -4px 0 black, 0px 4px 0 black',
					}}
				>
					{distance}m
				</div>
			</div>

			{gameState === 'idle' && (
				<button
					type='button'
					onClick={(e) => {
						e.stopPropagation()
						handlePlay()
					}}
					className="absolute font-['Press_Start_2P'] z-10 top-3/4 left-3/5 -translate-x-1/2 -translate-y-full m-auto w-44 aspect-769/324 bg-contain bg-center bg-no-repeat cursor-pointer border-none outline-none p-0"
					style={{ backgroundImage: "url('/game/ui/play.png')" }}
					aria-label='Avvia il gioco'
				/>
			)}
		</div>
	)
}
