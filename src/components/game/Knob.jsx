import { memo } from 'react';
import KnobIcon from '../../art/KnobIcon.jsx';
import css from './Knob.module.css';

function Knob({ phase, label, index, onPress }) {
  return (
    <button type="button" className={`${css.knob} ${css[phase] ?? ''}`} data-phase={phase} aria-label={label} onClick={() => onPress(index)}>
      <KnobIcon phase={phase} />
    </button>
  );
}

export default memo(Knob);
