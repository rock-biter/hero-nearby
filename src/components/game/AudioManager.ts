type TrackName = "music";
type SfxName =
  | "jump"
  | "ding"
  | "elderDie"
  | "playerDie"
  | "punch"
  | "crash"
  | "slideUp";

interface TrackConfig {
  src: string;
  loop: boolean;
  volume: number;
}

interface SfxConfig {
  src: string;
  volume: number;
}

const TRACKS: Record<TrackName, TrackConfig> = {
  music: {
    src: "/game/music/morse-bit-loop.mp3",
    loop: true,
    volume: 0.3,
  },
};

const SFX: Record<SfxName, SfxConfig> = {
  jump: {
    src: "/game/sounds/jump.mp3",
    volume: 0.2,
  },
  ding: {
    src: "/game/sounds/ding.mp3",
    volume: 1,
  },
  elderDie: {
    src: "/game/sounds/elder-death.mp3",
    volume: 0.7,
  },
  playerDie: {
    src: "/game/sounds/player-die.mp3",
    volume: 1,
  },
  punch: {
    src: "/game/sounds/punch.mp3",
    volume: 0.8,
  },
  crash: {
    src: "/game/sounds/crash.mp3",
    volume: 0.8,
  },
  slideUp: {
    src: "/game/sounds/laser.mp3",
    volume: 0.9,
  },
};

const FADE_DURATION_MS = 600;
const FADE_STEP_MS = 20;

class AudioManager {
  private static instance: AudioManager | null = null;
  private tracks = new Map<TrackName, HTMLAudioElement>();
  private sfx = new Map<SfxName, HTMLAudioElement>();
  private preloaded = false;
  private fadeInterval: ReturnType<typeof setInterval> | null = null;

  private constructor() {}

  static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  preload(): void {
    if (this.preloaded) return;
    this.preloaded = true;

    for (const [name, config] of Object.entries(TRACKS) as [
      TrackName,
      TrackConfig,
    ][]) {
      const audio = new Audio(config.src);
      audio.loop = config.loop;
      audio.volume = config.volume;
      audio.preload = "auto";
      this.tracks.set(name, audio);
    }

    for (const [name, config] of Object.entries(SFX) as [
      SfxName,
      SfxConfig,
    ][]) {
      const audio = new Audio(config.src);
      audio.volume = config.volume;
      audio.preload = "auto";
      this.sfx.set(name, audio);
    }
  }

  playMusic(): void {
    const audio = this.tracks.get("music");
    if (!audio) return;
    if (this.fadeInterval) {
      clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }
    audio.currentTime = 0;
    audio.volume = TRACKS.music.volume;
    audio.play().catch(() => {});
  }

  stopMusic(): void {
    const audio = this.tracks.get("music");
    if (!audio || audio.paused) return;
    this.fadeOut(audio);
  }

  playSfx(name: SfxName): void {
    const audio = this.sfx.get(name);
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  stopSfx(name: SfxName): void {
    const audio = this.sfx.get(name);
    if (!audio || audio.paused) return;
    audio.pause();
    audio.currentTime = 0;
  }

  private fadeOut(audio: HTMLAudioElement): void {
    if (this.fadeInterval) {
      clearInterval(this.fadeInterval);
    }
    const steps = FADE_DURATION_MS / FADE_STEP_MS;
    const volumeStep = audio.volume / steps;
    let currentStep = 0;

    this.fadeInterval = setInterval(() => {
      currentStep++;
      audio.volume = Math.max(0, audio.volume - volumeStep);

      if (currentStep >= steps) {
        clearInterval(this.fadeInterval!);
        this.fadeInterval = null;
        audio.pause();
        audio.volume = TRACKS.music.volume;
      }
    }, FADE_STEP_MS);
  }
}

export const audioManager = AudioManager.getInstance();
