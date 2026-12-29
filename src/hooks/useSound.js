import { useCallback, useEffect, useMemo, useRef } from 'react';
import { createMachine } from '../audio/machine.js';

export function useSound(enabled) {
  const context = useRef(null);
  const machine = useRef(null);
  useEffect(() => () => {
    context.current?.close();
    context.current = null;
    machine.current = null;
  }, []);

  // Browsers only allow sound that starts from a tap, so call this from one.
  const unlock = useCallback(() => {
    if (!enabled || !window.AudioContext) return;
    if (!context.current) {
      context.current = new AudioContext();
      machine.current = createMachine(context.current);
    }
    context.current.resume();
  }, [enabled]);

  const play = useCallback((name) => machine.current?.play(name), []);
  const brew = useCallback((stations) => machine.current?.brew(stations), []);
  // Freezes every sound mid-way; unlock() carries on from the same point.
  const hold = useCallback(() => context.current?.suspend(), []);
  return useMemo(() => ({ unlock, play, brew, hold }), [unlock, play, brew, hold]);
}
