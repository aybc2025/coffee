import { memo } from 'react';
import DrinkIcon from '../../art/DrinkIcon.jsx';
import { useSettings } from '../../hooks/useSettings.jsx';
import css from './Ticket.module.css';

// `items` is a comma-separated string, so memo can compare it.
function Ticket({ items }) {
  const { t } = useSettings();
  const drinks = items.split(',');
  return (
    <div className={css.ticket} data-order={items} role="img" aria-label={drinks.map((d) => t.drinks[d]).join(', ')}>
      {/* An order never changes, so position is a stable key. */}
      {drinks.map((drink, i) => <span key={i}><DrinkIcon drink={drink} /></span>)}
    </div>
  );
}

export default memo(Ticket);
