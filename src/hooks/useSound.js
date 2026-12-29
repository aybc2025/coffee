import { useMemo, useRef } from 'react';
import { createMachine } from '../audio/machine.js';

// One audio player for the whole app. Browsers only allow sound that starts from a tap,
// so unlock() is called from the tap that opens a level.
export function useSound({ sound, music }) {
  const audio = useRef(null);
  const machine = useRef(null);
  return useMemo(() => ({
    unlock() {
      if ((!sound && !music) || !window.AudioContext) return;
      if (!audio.current) {
        audio.current = new AudioContext();
        machine.current = createMachine(audio.current);
      }
      audio.current.resume();
    },
    // Freezes every sound mid-way; unlock() carries on from the same point.
    hold: () => audio.current?.suspend(),
    play: (name) => { if (sound) machine.current?.play(name); },
    music: (on) => machine.current?.music(on && music),
  }), [sound, music]);
}
