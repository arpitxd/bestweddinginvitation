import { useCallback, useMemo, useRef, useState } from 'react';
import type { MusicTrackId } from '@/types/invitation';

export interface UseInvitationAudioReturn {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  audioSrc: string | undefined;
  isPlaying: boolean;
  isAvailable: boolean;
  startOnReveal: () => void;
  togglePlayback: () => void;
}

/**
 * Manages invitation music playback safely for mobile/WhatsApp in-app browsers.
 * Playback is strictly triggered inside explicit user click handlers—never on page load.
 */
export function useInvitationAudio(
  enabled: boolean,
  trackId: MusicTrackId
): UseInvitationAudioReturn {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const isAvailable = enabled && trackId !== 'none';

  const audioSrc = useMemo(() => {
    if (!isAvailable) {
      return undefined;
    }
    return `/audio/${trackId}.mp3`;
  }, [isAvailable, trackId]);

  const startOnReveal = useCallback(() => {
    if (!isAvailable) {
      return;
    }

    const el = audioRef.current;
    if (el && audioSrc && typeof el.play === 'function') {
      try {
        el.volume = 0.75;
        const playResult = el.play();
        if (playResult && typeof playResult.catch === 'function') {
          playResult.catch(() => {
            setIsPlaying(false);
          });
        }
        setIsPlaying(true);
        return;
      } catch {
        setIsPlaying(false);
        return;
      }
    }

    setIsPlaying(true);
  }, [audioSrc, isAvailable]);

  const togglePlayback = useCallback(() => {
    if (!isAvailable) {
      return;
    }

    if (isPlaying) {
      const el = audioRef.current;
      if (el && typeof el.pause === 'function') {
        try {
          el.pause();
        } catch {
          // Ignore pause errors in non-media test environments.
        }
      }
      setIsPlaying(false);
    } else {
      startOnReveal();
    }
  }, [isAvailable, isPlaying, startOnReveal]);

  return {
    audioRef,
    audioSrc,
    isPlaying,
    isAvailable,
    startOnReveal,
    togglePlayback,
  };
}
