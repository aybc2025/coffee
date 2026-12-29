import { useSettings } from '../../hooks/useSettings.jsx';
import css from './Popup.module.css';

// Explains why something did not work. A new `nonce` restarts the animation.
export default function Popup({ event }) {
  const { t } = useSettings();
  const text = event && t.says[event.kind];
  return (
    <div className={css.place} role="status">
      {text && <span key={event.nonce} className={css.popup}>{text}</span>}
    </div>
  );
}
