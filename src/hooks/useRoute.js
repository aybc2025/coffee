import { useCallback, useEffect, useState } from 'react';

// #shift-3, #how, #results. No hash is the list of shifts. The phone's Back button works.
function parse() {
  const hash = location.hash.slice(1);
  const shift = /^shift-(\d+)$/.exec(hash);
  if (shift) return { screen: 'game', shiftId: Number(shift[1]) };
  return { screen: hash === 'how' || hash === 'results' ? hash : 'shifts' };
}

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const onChange = () => setRoute(parse());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  // Moving between inner screens replaces the entry, so Back always leads to the list.
  const go = useCallback((hash) => {
    if (!hash) location.hash = '';
    else if (location.hash.length > 1) location.replace(`#${hash}`);
    else location.hash = hash;
  }, []);
  return { route, go };
}
