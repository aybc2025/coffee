import CupArt from '../../art/CupArt.jsx';
import { stationPhase } from '../../engine/engine.js';
import { useSettings } from '../../hooks/useSettings.jsx';
import Knob from './Knob.jsx';
import css from './Station.module.css';

export default function Station({ station, index, selected, onKnob, onCup }) {
  const { t } = useSettings();
  const phase = stationPhase(station);
  const marked = selected && !station.pouring;
  return (
    <div className={css.station}>
      <Knob phase={phase} index={index} label={`${t.cup(index + 1)} ${t.knob[phase]}`} onPress={onKnob} />
      <div className={css.nozzle} />
      <button
        type="button" className={css.cup} data-cup={index} aria-pressed={marked}
        aria-label={t.cup(index + 1, station.items.map((d) => t.drinks[d]).join(', '))} onClick={() => onCup(index)}
      >
        <CupArt
          items={station.items.join(',')} fill={Math.round(station.fill * 200) / 200}
          pouring={station.pouring && !station.rejected} selected={marked}
        />
      </button>
    </div>
  );
}
