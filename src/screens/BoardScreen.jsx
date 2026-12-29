import { useState } from 'react';
import BoardCup from '../art/BoardCup.jsx';
import WindowArt from '../art/WindowArt.jsx';
import Button from '../components/Button.jsx';
import Panel from '../components/Panel.jsx';
import SettingsSheet from '../components/SettingsSheet.jsx';
import { levelById, LEVELS } from '../config/levels.js';
import { useSettings } from '../hooks/useSettings.jsx';
import css from './BoardScreen.module.css';

export default function BoardScreen({ progress, onPlay, onHowTo }) {
  const { t } = useSettings();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { best, cleared, nextId } = progress;
  const stateOf = (id) => (id <= cleared ? 'cleared' : 'closed');
  return (
    <main className={css.screen}>
      <div className={css.window}><WindowArt /></div>
      <div className={css.wall}>
        <Panel>
          <h1>{t.title}</h1>
          <p>{t.tapCup}</p>
          <div className={css.cups} dir="ltr">
            {LEVELS.map(({ id }) => {
              const state = id === nextId ? 'next' : stateOf(id);
              return (
                <button key={id} type="button" className={css[state]} data-level={id} disabled={state === 'closed'} aria-label={`${t.level(id)}${state === 'closed' ? `, ${t.closedLevel}` : ''}`} onClick={() => onPlay(id)}>
                  <BoardCup state={state} />
                  <b>{id}</b>
                  <small>{best[id]?.toLocaleString('en')}</small>
                </button>
              );
            })}
          </div>
          <p>{cleared < LEVELS.length ? t.goal(levelById(nextId).orders) : t.allCleared}</p>
        </Panel>
        <div className={css.actions}>
          <Button quiet onClick={onHowTo}>{t.howTo}</Button>
          <Button quiet onClick={() => setSettingsOpen(true)}>{t.settings}</Button>
        </div>
      </div>
      {settingsOpen && <SettingsSheet onClose={() => setSettingsOpen(false)} />}
    </main>
  );
}
