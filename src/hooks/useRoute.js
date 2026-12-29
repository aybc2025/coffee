import { useCallback, useEffect, useState } from 'react';

// #level-3, #how, #results. No hash is the board of levels. The phone's Back button works.
function parse() {
  const hash = location.hash.slice(1);
  const level = /^level-(\d+)$/.exec(hash);
  if (level) return { screen: 'game', levelId: Number(level[1]) };
  return { screen: hash === 'how' || hash === 'results' ? hash : 'board' };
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
