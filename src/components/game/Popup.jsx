import { useSettings } from '../../hooks/useSettings.jsx';
import css from './Popup.module.css';

// Shows the latest event worth reading. A new `nonce` restarts the animation.
export default function Popup({ event }) {
  const { t } = useSettings();
  let text = null;
  if (event?.kind === 'served') {
    text = <>{event.perfect && `${t.says.perfect} `}<bdi>+{event.points}</bdi>{event.multiplier > 1 && <> <bdi>×{event.multiplier}</bdi></>}</>;
  } else if (event) {
    text = event.kind === 'closed' ? t.closed : t.says[event.kind];
  }
  return (
    <div className={css.place} role="status">
      {text && <span key={event.nonce} className={css.popup}>{text}</span>}
    </div>
  );
}
