/**
 * Plays a brief celebratory dholak-inspired percussion pattern via Web Audio API.
 * Gracefully no-ops in environments without AudioContext (e.g., SSR/jsdom).
 */
export function playShubhDholakBeat(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioCtx) {
    return false;
  }

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const hits = [
      { offset: 0, freq: 145, decay: 0.16, gain: 0.35 },
      { offset: 0.14, freq: 240, decay: 0.1, gain: 0.22 },
      { offset: 0.28, freq: 155, decay: 0.18, gain: 0.34 },
      { offset: 0.44, freq: 260, decay: 0.11, gain: 0.24 },
      { offset: 0.58, freq: 135, decay: 0.24, gain: 0.38 },
    ];

    for (const hit of hits) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(hit.freq, now + hit.offset);
      osc.frequency.exponentialRampToValueAtTime(55, now + hit.offset + hit.decay);

      gain.gain.setValueAtTime(hit.gain, now + hit.offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + hit.offset + hit.decay);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + hit.offset);
      osc.stop(now + hit.offset + hit.decay + 0.02);
    }

    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 950);
    return true;
  } catch {
    return false;
  }
}
