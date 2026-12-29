import CupArt from '../../art/CupArt.jsx';
import { fillOf, isBusy } from '../../engine/engine.js';
import { useSettings } from '../../hooks/useSettings.jsx';
import Knob from './Knob.jsx';
import css from './Station.module.css';

export default function Station({ station, index, selected, onKnob, onCup }) {
  const { t } = useSettings();
  const { phase, items, points } = station;
  const marked = selected && !isBusy(station);
  const name = t.cup(index + 1, items.map((d) => t.drinks[d]).join(', '));
  return (
    <div className={css.station}>
      <div className={css.panel}><Knob phase={phase} index={index} label={`${name}. ${t.knob[phase]}`} onPress={onKnob} /></div>
      <div className={css.spout} />
      <button type="button" className={css.cup} data-cup={index} aria-pressed={marked} aria-label={name} onClick={() => onCup(index)}>
        <CupArt items={items.join(',')} fill={Math.round(fillOf(station) * 300) / 300} phase={phase} selected={marked} points={points} />
      </button>
    </div>
  );
}
