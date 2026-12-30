import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Music, VolumeX } from 'lucide-react';

const YOUTUBE_VIDEO_ID = 'BcSejVIxB0E'; // Ishq Hai — starts at 0:40
const START_SECONDS = 40;
const TARGET_VOLUME = 85;

export interface MusicToggleHandle {
  start: () => void;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  unMute: () => void;
  destroy: () => void;
  getCurrentTime?: () => number;
  getPlayerState?: () => number;
}

interface YTEvent {
  data: number;
  target: YTPlayer;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height: string | number;
      width: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: YTEvent) => void;
        onStateChange?: (event: YTEvent) => void;
        onError?: (event: YTEvent) => void;
      };
    }
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      if (window.YT) resolve(window.YT);
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

/**
 * Plays "Ishq Hai" directly via the official YouTube IFrame Player API,
 * starting at 0:40 ("रोशनी ही रोशनी है...") with smooth volume fading and
 * seamless looping back to 0:40. Exposes an imperative `start()` method so
 * playback can begin synchronously inside the Ganesha wax-seal tap gesture.
 */
export const MusicToggle = forwardRef<MusicToggleHandle>(function MusicToggle(_, ref) {
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const isReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const hasStartedOnceRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);
  const volumeRef = useRef(0);

  const clearFade = () => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  const fadeVolume = (toVolume: number, durationMs: number, onComplete?: () => void) => {
    clearFade();
    const player = playerRef.current;
    if (!player) {
      onComplete?.();
      return;
    }
    const fromVolume = volumeRef.current;
    const steps = 16;
    const stepMs = Math.max(16, Math.round(durationMs / steps));
    let currentStep = 0;

    fadeTimerRef.current = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      const next = Math.round(fromVolume + (toVolume - fromVolume) * progress);
      volumeRef.current = next;
      try {
        player.setVolume(next);
      } catch {
        // Ignore transient player readiness errors
      }
      if (currentStep >= steps) {
        clearFade();
        onComplete?.();
      }
    }, stepMs);
  };

  const playFromCurrentOrStart = () => {
    ensurePlayerInit();
    const player = playerRef.current;
    if (!player || !isReadyRef.current) {
      pendingPlayRef.current = true;
      setPlaying(true);
      return;
    }
    try {
      player.unMute();
      player.setVolume(volumeRef.current);
      if (!hasStartedOnceRef.current) {
        hasStartedOnceRef.current = true;
        player.seekTo(START_SECONDS, true);
      }
      player.playVideo();
      setPlaying(true);
      fadeVolume(TARGET_VOLUME, 1100);
    } catch {
      pendingPlayRef.current = true;
    }
  };

  const pauseMusic = () => {
    pendingPlayRef.current = false;
    setPlaying(false);
    const player = playerRef.current;
    if (!player || !isReadyRef.current) return;
    fadeVolume(0, 420, () => {
      try {
        player.pauseVideo();
      } catch {
        // Ignore transient errors
      }
    });
  };

  const initStartedRef = useRef(false);

  const ensurePlayerInit = () => {
    if (initStartedRef.current || !containerRef.current) return;
    initStartedRef.current = true;

    void loadYouTubeApi()
      .then((YT) => {
        if (!containerRef.current || playerRef.current) return;
        const mountEl = document.createElement('div');
        containerRef.current.appendChild(mountEl);

        playerRef.current = new YT.Player(mountEl, {
          height: 200,
          width: 200,
          videoId: YOUTUBE_VIDEO_ID,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            start: START_SECONDS,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              isReadyRef.current = true;
              try {
                event.target.setVolume(0);
              } catch {
                // ignore
              }
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                playFromCurrentOrStart();
              }
            },
            onStateChange: (event) => {
              if (event.data === YT.PlayerState.ENDED) {
                try {
                  event.target.seekTo(START_SECONDS, true);
                  event.target.playVideo();
                } catch {
                  // ignore
                }
              } else if (event.data === YT.PlayerState.PLAYING) {
                setPlaying(true);
              } else if (event.data === YT.PlayerState.PAUSED) {
                setPlaying(false);
              }
            },
            onError: () => {
              setUnavailable(true);
              setPlaying(false);
            },
          },
        });
      })
      .catch(() => {
        setUnavailable(true);
      });
  };

  useImperativeHandle(ref, () => ({
    start: () => {
      ensurePlayerInit();
      if (!hasStartedOnceRef.current || !playing) {
        playFromCurrentOrStart();
      }
    },
  }));

  useEffect(() => {
    let timerId: number | undefined;
    let idleId: number | undefined;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(() => ensurePlayerInit(), { timeout: 1400 });
    } else {
      timerId = window.setTimeout(() => ensurePlayerInit(), 700);
    }

    return () => {
      if (idleId !== undefined && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
      clearFade();
      isReadyRef.current = false;
      initStartedRef.current = false;
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <>
      {/* Hidden YouTube player container (kept rendered so audio playback works reliably) */}
      <div
        ref={containerRef}
        aria-hidden="true"
        className="fixed bottom-0 left-0 w-[200px] h-[200px] opacity-0 pointer-events-none overflow-hidden -z-10"
      />

      <button
        type="button"
        onClick={() => (playing ? pauseMusic() : playFromCurrentOrStart())}
        aria-label={
          unavailable
            ? 'Background song unavailable in this browser'
            : playing
              ? 'Mute Ishq Hai'
              : 'Play Ishq Hai'
        }
        title={
          unavailable
            ? 'Background song unavailable'
            : playing
              ? 'Mute — Ishq Hai'
              : 'Play — Ishq Hai'
        }
        style={{
          bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
          right: 'calc(1.25rem + env(safe-area-inset-right, 0px))',
        }}
        className={`fixed z-40 w-12 h-12 rounded-full bg-white/95 backdrop-blur-sm border border-[#c9a165]/40 shadow-[0_6px_22px_rgba(94,42,49,0.18)] flex items-center justify-center text-[#6e1626] transition-all duration-200 hover:scale-105 hover:bg-[#fffaf4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8c1d31] cursor-pointer ${
          playing ? 'ring-2 ring-[#c9a165]/45' : ''
        }`}
      >
        {playing ? <Music className="w-5 h-5" /> : <VolumeX className="w-5 h-5 opacity-70" />}
      </button>
    </>
  );
});
