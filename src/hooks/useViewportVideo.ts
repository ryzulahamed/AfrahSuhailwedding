import { useEffect, useRef, useState } from 'react';

interface UseViewportVideoOptions {
  enabled?: boolean;
  shouldReduceMotion: boolean;
  rootMargin?: string;
}

const DESKTOP_MEDIA_QUERY = '(min-width: 640px)';

function getInitialIsDesktop(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function getInitialIsDocumentVisible(): boolean {
  if (typeof document === 'undefined') {
    return true;
  }
  return !document.hidden;
}

export function useViewportVideo({
  enabled = true,
  shouldReduceMotion,
  rootMargin = '220px 0px',
}: UseViewportVideoOptions) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const foregroundVideoRef = useRef<HTMLVideoElement | null>(null);
  const backdropVideoRef = useRef<HTMLVideoElement | null>(null);

  const [isDesktop, setIsDesktop] = useState<boolean>(getInitialIsDesktop);
  const [isInView, setIsInView] = useState<boolean>(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState<boolean>(
    getInitialIsDocumentVisible
  );

  // Reactively track desktop breakpoint so hidden blurred backdrop videos never mount on mobile
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
    };

    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  // Track viewport visibility so offscreen videos pause immediately
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (typeof IntersectionObserver !== 'function') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
    };
  }, [rootMargin]);

  // Pause background videos when browser tab is hidden
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleVisibilityChange = () => {
      setIsDocumentVisible(!document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const shouldPlay = Boolean(
    enabled && isInView && isDocumentVisible && !shouldReduceMotion
  );

  // Synchronize playback across mounted foreground & optional desktop backdrop videos
  useEffect(() => {
    const videos = [foregroundVideoRef.current, backdropVideoRef.current].filter(
      (video): video is HTMLVideoElement => video !== null
    );

    if (videos.length === 0) return;

    if (shouldPlay) {
      videos.forEach((video) => {
        if (video.paused) {
          void video.play().catch(() => {});
        }
      });
    } else {
      videos.forEach((video) => {
        if (!video.paused) {
          video.pause();
        }
      });
    }
  }, [shouldPlay, isDesktop]);

  return {
    sectionRef,
    foregroundVideoRef,
    backdropVideoRef,
    isInView,
    isDesktop,
    shouldPlay,
  };
}
