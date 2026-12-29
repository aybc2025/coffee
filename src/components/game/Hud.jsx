import { memo } from 'react';
import { useSettings } from '../../hooks/useSettings.jsx';
import css from './Hud.module.css';

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function Hud({ seconds, score, onPause }) {
  const { t } = useSettings();
  return (
    <div className={css.hud}>
      <button type="button" className={css.pause} aria-label={t.pause} onClick={onPause}>
        <svg width="18" height="20" viewBox="0 0 18 20" fill="currentColor"><rect width="6" height="20" rx="2" /><rect x="12" width="6" height="20" rx="2" /></svg>
      </button>
      <div className={seconds <= 10 ? css.urgent : css.box}>{t.time} <b>{clock(seconds)}</b></div>
      <div className={css.box}>{t.score} <b>{score}</b></div>
    </div>
  );
}

export default memo(Hud);
