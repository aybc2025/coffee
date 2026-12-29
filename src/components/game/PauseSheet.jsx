import { useEffect, useRef } from 'react';
import { useSettings } from '../../hooks/useSettings.jsx';
import Button from '../Button.jsx';
import css from './PauseSheet.module.css';

// Covers the game before the shift starts and while it is paused.
export default function PauseSheet({ shift, paused, onStart, onRestart, onLeave }) {
  const { t } = useSettings();
  const panel = useRef(null);
  useEffect(() => { panel.current.querySelector('button').focus({ preventScroll: true }); }, []);
  return (
    <div className={css.sheet} ref={panel} role="dialog" aria-labelledby="sheet-title">
      <h1 id="sheet-title">{paused ? t.pause : t.shift(shift.id)}</h1>
      <p>{paused ? t.shift(shift.id) : t.brief(shift.stations, shift.stars[0].toLocaleString('en'))}</p>
      <Button onClick={onStart}>{paused ? t.resume : t.open}</Button>
      {paused && <Button quiet onClick={onRestart}>{t.restart}</Button>}
      <Button quiet onClick={onLeave}>{t.leave}</Button>
    </div>
  );
}
