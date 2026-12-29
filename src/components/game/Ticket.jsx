import { memo } from 'react';
import DrinkIcon from '../../art/DrinkIcon.jsx';
import css from './Ticket.module.css';

// `items` is a comma-separated string; `patience` is a share from 0 to 1.
function Ticket({ items, patience, late }) {
  return (
    <div className={css.ticket}>
      {/* An order never changes, so position is a stable key. */}
      <div className={css.items}>{items.split(',').map((drink, i) => <DrinkIcon key={i} drink={drink} />)}</div>
      <div className={late ? css.late : css.bar}><i style={{ transform: `scaleX(${patience})` }} /></div>
    </div>
  );
}

export default memo(Ticket);
