import css from './Machine.module.css';
import Station from './Station.jsx';

// Up to four stations stand in one row; more are split into two.
export default function Machine({ stations, selected, onKnob, onCup }) {
  const columns = stations.length > 4 ? stations.length / 2 : stations.length;
  return (
    <div className={css.machine} data-rows={stations.length / columns} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 116px))` }}>
      {stations.map((station, i) => (
        <Station key={i} index={i} station={station} selected={selected === i} onKnob={onKnob} onCup={onCup} />
      ))}
    </div>
  );
}
