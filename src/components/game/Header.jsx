import { memo } from 'react';
import WindowArt from '../../art/WindowArt.jsx';
import { useSettings } from '../../hooks/useSettings.jsx';
import css from './Header.module.css';

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function Header({ seconds, score, onPause }) {
  const { t } = useSettings();
  return (
    <header className={css.header}>
      <WindowArt />
      <button type="button" className={css.pause} aria-label={t.pause} onClick={onPause}>
        <svg width="18" height="20" viewBox="0 0 18 20" fill="currentColor"><rect width="6" height="20" rx="2" /><rect x="12" width="6" height="20" rx="2" /></svg>
      </button>
      <div className={css.boxes}>
        <div className={seconds <= 10 ? css.urgent : undefined}>{t.time} <b>{clock(seconds)}</b></div>
        <div>{t.score} <b data-score>{score}</b></div>
      </div>
    </header>
  );
}

export default memo(Header);
