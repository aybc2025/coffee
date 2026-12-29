import CupArt from '../../art/CupArt.jsx';
import { fillOf } from '../../engine/engine.js';
import { useSettings } from '../../hooks/useSettings.jsx';
import css from './WalkButton.module.css';

// Goes to the other room. Beside the tickets it also shows the fullest cup, so the player knows when to go back.
export default function WalkButton({ to, stations, onWalk }) {
  const { t } = useSettings();
  const machine = to === 'machine';
  const fullest = stations.filter((s) => ['pouring', 'ready'].includes(s.phase)).sort((a, b) => fillOf(b) - fillOf(a))[0];
  const ready = machine && fullest?.phase === 'ready';
  return (
    <button type="button" className={`${machine ? css.right : css.left} ${ready ? css.ready : ''}`} data-walk={to} aria-label={t.walk[to]} onClick={onWalk}>
      {machine && fullest
        ? <CupArt items={fullest.items.join(',')} fill={Math.round(fillOf(fullest) * 50) / 50} phase={fullest.phase} />
        : <CupArt />}
      <svg className={css.arrow} viewBox="0 0 20 24" aria-hidden="true"><path d={machine ? 'M3 2l15 10L3 22z' : 'M17 2L2 12l15 10z'} fill="currentColor" /></svg>
    </button>
  );
}
