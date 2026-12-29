import { useEffect, useRef } from 'react';
import { useSettings } from '../../hooks/useSettings.jsx';
import Button from '../Button.jsx';
import css from './PausePanel.module.css';

export default function PausePanel({ level, onResume, onRestart, onLeave }) {
  const { t } = useSettings();
  const panel = useRef(null);
  useEffect(() => { panel.current.querySelector('button').focus({ preventScroll: true }); }, []);
  return (
    <div className={css.cover} ref={panel} dir={t.dir} role="dialog" aria-labelledby="pause-title">
      <h1 id="pause-title">{t.pause}</h1>
      <p>{t.level(level.id)}</p>
      <Button onClick={onResume}>{t.resume}</Button>
      <Button quiet onClick={onRestart}>{t.restart}</Button>
      <Button quiet onClick={onLeave}>{t.leave}</Button>
    </div>
  );
}
