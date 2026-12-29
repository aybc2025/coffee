import { useEffect } from 'react';

// Stops the clock when the player switches apps, locks the phone or leaves the window.
export function useAutoPause(pause) {
  useEffect(() => {
    const onHide = () => document.hidden && pause();
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('blur', pause);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('blur', pause);
    };
  }, [pause]);
}
