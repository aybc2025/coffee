import { useSettings } from '../hooks/useSettings.jsx';
import css from './ShiftCard.module.css';
import Stars from './Stars.jsx';

export default function ShiftCard({ shift, best, open, onPlay }) {
  const { t } = useSettings();
  return (
    <button type="button" className={css.card} disabled={!open} onClick={onPlay}>
      <span className={css.name}>{shift.id}. {t.shiftNames[shift.id - 1]}</span>
      {open ? <Stars count={best?.stars ?? 0} /> : <span>{t.locked}</span>}
      {best && <span className={css.score}>{best.score.toLocaleString('en')}</span>}
    </button>
  );
}
