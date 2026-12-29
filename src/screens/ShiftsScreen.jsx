import { useState } from 'react';
import Person from '../art/Person.jsx';
import Button from '../components/Button.jsx';
import SettingsSheet from '../components/SettingsSheet.jsx';
import ShiftCard from '../components/ShiftCard.jsx';
import { SHIFTS } from '../config/shifts.js';
import { useSettings } from '../hooks/useSettings.jsx';
import css from './ShiftsScreen.module.css';

export default function ShiftsScreen({ progress, onPlay, onHowTo }) {
  const { t } = useSettings();
  const [settingsOpen, setSettingsOpen] = useState(false);
  return (
    <main className={css.screen}>
      <header className={css.header}>
        <h1>{t.title}</h1>
        <div className={css.person}><Person look={1} /></div>
      </header>
      <div className={css.actions}>
        <Button onClick={() => onPlay(progress.nextId)}>{t.play(progress.nextId)}</Button>
        <Button quiet onClick={onHowTo}>{t.howTo}</Button>
        <Button quiet onClick={() => setSettingsOpen(true)}>{t.settings}</Button>
      </div>
      <div className={css.grid}>
        {SHIFTS.map((shift) => (
          <ShiftCard key={shift.id} shift={shift} best={progress.best[shift.id]} open={progress.isOpen(shift.id)} onPlay={() => onPlay(shift.id)} />
        ))}
      </div>
      {settingsOpen && <SettingsSheet onClose={() => setSettingsOpen(false)} />}
    </main>
  );
}
