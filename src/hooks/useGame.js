import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { addIngredient, createGame, pressKnob, step, tapCup } from '../engine/engine.js';

const newGame = (shift, relaxed) => createGame(shift, { seed: Math.floor(Math.random() * 2 ** 32), relaxed });
const MAX_FRAME = 0.1; // A stalled frame must not cost the player seconds.

// status: ready, playing, paused or closed. onEvent hears each engine event once.
export function useGame(shift, relaxed, onEvent) {
  const [status, setStatus] = useState('ready');
  const [, redraw] = useReducer((n) => n + 1, 0);
  const game = useRef(null);
  game.current ??= newGame(shift, relaxed);
  const heard = useRef(0);
  const listener = useRef(onEvent);
  useEffect(() => { listener.current = onEvent; });

  const report = useCallback(() => {
    const { event } = game.current;
    if (!event || event.nonce === heard.current) return;
    heard.current = event.nonce;
    listener.current(event);
  }, []);

  useEffect(() => {
    if (status !== 'playing') return undefined;
    let frame;
    let last = performance.now();
    const tick = (now) => {
      step(game.current, Math.min(Math.max(now - last, 0) / 1000, MAX_FRAME));
      last = now;
      report();
      redraw();
      if (game.current.over) setStatus('closed');
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [status, report]);

  // Stable across frames, so memoised buttons never hold an outdated handler.
  const live = useRef(status);
  live.current = status;
  const actions = useMemo(() => {
    const act = (action) => (value) => {
      if (live.current !== 'playing') return;
      action(game.current, value);
      report();
      redraw();
    };
    return { addIngredient: act(addIngredient), pressKnob: act(pressKnob), tapCup: act(tapCup) };
  }, [report]);

  return {
    game: game.current,
    status,
    start: () => setStatus('playing'),
    pause: useCallback(() => setStatus((s) => (s === 'playing' ? 'paused' : s)), []),
    restart: () => {
      game.current = newGame(shift, relaxed);
      heard.current = 0;
      setStatus('playing');
    },
    ...actions,
  };
}
