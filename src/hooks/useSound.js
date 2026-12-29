import { useCallback, useEffect, useRef } from 'react';

// Notes per event: [frequency, start, length] in Hz and seconds.
const TUNES = {
  added: [[520, 0, 0.06]],
  pour: [[220, 0, 0.12], [180, 0.08, 0.14]],
  served: [[660, 0, 0.09], [880, 0.08, 0.14]],
  perfect: [[660, 0, 0.08], [880, 0.07, 0.08], [1320, 0.14, 0.2]],
  lost: [[300, 0, 0.14], [220, 0.12, 0.22]],
  overflow: [[160, 0, 0.25]],
  noMatch: [[240, 0, 0.1], [240, 0.13, 0.1]],
  rinsed: [[400, 0, 0.06], [330, 0.05, 0.08]],
  closed: [[784, 0, 0.14], [659, 0.14, 0.14], [523, 0.28, 0.35]],
};

export function useSound(enabled) {
  const context = useRef(null);
  useEffect(() => () => { context.current?.close(); context.current = null; }, []);

  // Browsers only allow sound that starts from a tap, so call this from one.
  const unlock = useCallback(() => {
    const Context = window.AudioContext;
    if (!enabled || !Context) return;
    context.current ??= new Context();
    context.current.resume();
  }, [enabled]);

  const play = useCallback((name) => {
    const audio = context.current;
    if (!enabled || !audio || !TUNES[name]) return;
    for (const [frequency, start, length] of TUNES[name]) {
      const from = audio.currentTime + start;
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.type = 'triangle';
      tone.frequency.value = frequency;
      volume.gain.setValueAtTime(0.16, from);
      volume.gain.exponentialRampToValueAtTime(0.001, from + length);
      tone.connect(volume).connect(audio.destination);
      tone.start(from);
      tone.stop(from + length);
    }
  }, [enabled]);

  return { unlock, play };
}
