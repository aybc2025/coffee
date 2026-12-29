import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { addIngredient, createGame, pressKnob, step, tapCup } from '../engine/engine.js';

const newGame = (level, relaxed) => createGame(level, { seed: Math.floor(Math.random() * 2 ** 32), relaxed });
const MAX_FRAME = 0.1; // A stalled frame must not cost the player seconds.
const COUNT_FROM = 3;

// status: counting, playing, paused or closed. onEvent hears each engine event once,
// and also `count` and `go` from the countdown.
export function useGame(level, relaxed, onEvent) {
  const [status, setStatus] = useState('counting');
  const [count, setCount] = useState(COUNT_FROM);
  const [, redraw] = useReducer((n) => n + 1, 0);
  const game = useRef(null);
  game.current ??= newGame(level, relaxed);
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
    if (status !== 'counting') return undefined;
    listener.current({ kind: 'count' });
    const timer = setTimeout(() => {
      if (count > 1) return setCount(count - 1);
      listener.current({ kind: 'go' });
      setCount(0);
      return setStatus('playing');
    }, 900);
    return () => clearTimeout(timer);
  }, [status, count]);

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
    count,
    pause: useCallback(() => setStatus((s) => (s === 'playing' || s === 'counting' ? 'paused' : s)), []),
    resume: () => setStatus(count ? 'counting' : 'playing'),
    restart: () => {
      game.current = newGame(level, relaxed);
      heard.current = 0;
      setCount(COUNT_FROM);
      setStatus('counting');
    },
    ...actions,
  };
}
