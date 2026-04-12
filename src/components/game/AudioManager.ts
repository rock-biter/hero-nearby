type TrackName = 'music'

interface TrackConfig {
	src: string
	loop: boolean
	volume: number
}

const TRACKS: Record<TrackName, TrackConfig> = {
	music: {
		src: '/game/music/morse-bit-loop.mp3',
		loop: true,
		volume: 0.5,
	},
}

const FADE_DURATION_MS = 600
const FADE_STEP_MS = 20

class AudioManager {
	private static instance: AudioManager | null = null
	private tracks = new Map<TrackName, HTMLAudioElement>()
	private preloaded = false

	private constructor() {}

	static getInstance(): AudioManager {
		if (!AudioManager.instance) {
			AudioManager.instance = new AudioManager()
		}
		return AudioManager.instance
	}

	preload(): void {
		if (this.preloaded) return
		this.preloaded = true

		for (const [name, config] of Object.entries(TRACKS) as [TrackName, TrackConfig][]) {
			const audio = new Audio(config.src)
			audio.loop = config.loop
			audio.volume = config.volume
			audio.preload = 'auto'
			this.tracks.set(name, audio)
		}
	}

	playMusic(): void {
		const audio = this.tracks.get('music')
		if (!audio) return
		audio.currentTime = 0
		audio.volume = TRACKS.music.volume
		audio.play().catch(() => {})
	}

	stopMusic(): void {
		const audio = this.tracks.get('music')
		if (!audio || audio.paused) return
		this.fadeOut(audio)
	}

	private fadeOut(audio: HTMLAudioElement): void {
		const steps = FADE_DURATION_MS / FADE_STEP_MS
		const volumeStep = audio.volume / steps
		let currentStep = 0

		const interval = setInterval(() => {
			currentStep++
			audio.volume = Math.max(0, audio.volume - volumeStep)

			if (currentStep >= steps) {
				clearInterval(interval)
				audio.pause()
				audio.volume = TRACKS.music.volume
			}
		}, FADE_STEP_MS)
	}
}

export const audioManager = AudioManager.getInstance()
