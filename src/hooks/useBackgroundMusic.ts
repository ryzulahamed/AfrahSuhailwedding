import { useCallback, useEffect, useRef, useState } from 'react';

const TARGET_VOLUME = 0.55;
const FADE_IN_MS = 1600;
const FADE_OUT_MS = 320;

export function useBackgroundMusic(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hintTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);
  const manualPauseRef = useRef(false);
  const resumeOnVisibleRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [statusHint, setStatusHint] = useState<string | null>(null);

  const cancelFade = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const showHint = useCallback((message: string) => {
    setStatusHint(message);
    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
    }
    hintTimerRef.current = window.setTimeout(() => {
      setStatusHint((prev) => (prev === message ? null : prev));
      hintTimerRef.current = null;
    }, 3500);
  }, []);

  const rampVolume = useCallback(
    (from: number, to: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;

      cancelFade();

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion || durationMs <= 0) {
        audio.volume = to;
        onComplete?.();
        return;
      }

      const startTime = performance.now();
      audio.volume = from;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));

        if (progress < 1) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          onComplete?.();
        }
      };

      rafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const playSynchronously = useCallback(
    (showMissingHintOnFailure: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (
        audio.error ||
        (audio.readyState === 0 &&
          audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)
      ) {
        setHasError(false);
        audio.load();
      }

      cancelFade();
      audio.muted = false;
      audio.volume = 0;

      let playPromise: Promise<void> | undefined;
      try {
        playPromise = audio.play();
      } catch {
        setIsPlaying(false);
        isPlayingRef.current = false;
        if (showMissingHintOnFailure) {
          showHint('Add public/audio/naan-un.mp3 to play');
        }
        return;
      }

      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            setHasError(false);
            setStatusHint(null);
            setIsPlaying(true);
            isPlayingRef.current = true;
            rampVolume(0, TARGET_VOLUME, FADE_IN_MS);
          })
          .catch((err: unknown) => {
            setIsPlaying(false);
            isPlayingRef.current = false;
            const name = err instanceof Error ? err.name : '';
            if (name === 'NotSupportedError') {
              setHasError(true);
              if (showMissingHintOnFailure) {
                showHint('Add public/audio/naan-un.mp3 to play');
              }
            } else if (showMissingHintOnFailure && name !== 'AbortError') {
              showHint('Add public/audio/naan-un.mp3 to play');
            }
          });
      } else {
        setHasError(false);
        setStatusHint(null);
        setIsPlaying(true);
        isPlayingRef.current = true;
        rampVolume(0, TARGET_VOLUME, FADE_IN_MS);
      }
    },
    [cancelFade, rampVolume, showHint]
  );

  const startMusic = useCallback(() => {
    manualPauseRef.current = false;
    if (audioRef.current && !audioRef.current.paused && isPlayingRef.current) {
      return;
    }
    playSynchronously(false);
  }, [playSynchronously]);

  const pauseWithFade = useCallback(
    (isManual: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (isManual) {
        manualPauseRef.current = true;
      }

      setIsPlaying(false);
      isPlayingRef.current = false;

      rampVolume(audio.volume, 0, FADE_OUT_MS, () => {
        audio.pause();
      });
    },
    [rampVolume]
  );

  const toggleMusic = useCallback(() => {
    if (isPlayingRef.current) {
      pauseWithFade(true);
      return;
    }

    manualPauseRef.current = false;
    if (hasError) {
      showHint('Add public/audio/naan-un.mp3 to play');
      return;
    }
    playSynchronously(true);
  }, [hasError, pauseWithFade, playSynchronously, showHint]);

  // Attach audio error/ended listeners (do not autoplay while envelope is closed)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleAudioError = () => {
      setHasError(true);
      setIsPlaying(false);
      isPlayingRef.current = false;
    };

    const handleEnded = () => {
      setIsPlaying(false);
      isPlayingRef.current = false;
    };

    audio.addEventListener('error', handleAudioError);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('error', handleAudioError);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [src]);

  // Pause when tab/app goes to background; resume on return if user didn't manually pause
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (isPlayingRef.current) {
          resumeOnVisibleRef.current = true;
          pauseWithFade(false);
        } else {
          resumeOnVisibleRef.current = false;
        }
      } else if (resumeOnVisibleRef.current && !manualPauseRef.current) {
        resumeOnVisibleRef.current = false;
        playSynchronously(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [pauseWithFade, playSynchronously]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancelFade();
      if (hintTimerRef.current !== null) {
        window.clearTimeout(hintTimerRef.current);
      }
    };
  }, [cancelFade]);

  return {
    audioRef,
    isPlaying,
    hasError,
    statusHint,
    startMusic,
    toggleMusic,
  };
}
