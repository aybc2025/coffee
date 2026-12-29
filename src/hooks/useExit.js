import { useEffect, useRef, useState } from 'react';

// Keeps showing a customer for a moment after they leave, so the exit can be seen.
export function useExit(current, ms = 200) {
  const last = useRef(null);
  const [ghost, setGhost] = useState(null);
  const id = current?.id ?? null;
  useEffect(() => {
    const gone = last.current;
    last.current = current && { ...current };
    if (id !== null || !gone) return undefined;
    setGhost(gone);
    const timer = setTimeout(() => setGhost(null), ms);
    return () => clearTimeout(timer);
    // Only arrivals and departures matter here, not each change in patience.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, ms]);
  return { shown: current ?? ghost, leaving: !current && Boolean(ghost) };
}
