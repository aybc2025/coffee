import Person from '../../art/Person.jsx';
import { LATE_AT } from '../../config/constants.js';
import { useExit } from '../../hooks/useExit.js';
import { useSettings } from '../../hooks/useSettings.jsx';
import css from './Customer.module.css';
import Ticket from './Ticket.jsx';

export default function Customer({ customer }) {
  const { t } = useSettings();
  const { shown, leaving } = useExit(customer);
  if (!shown) return <li />;
  const share = Math.max(0, Math.round((shown.patience / shown.maxPatience) * 100) / 100);
  const late = share < LATE_AT;
  return (
    <li
      key={shown.id}
      className={leaving ? css.leaving : css.customer}
      data-order={leaving ? undefined : shown.order.join(',')}
      aria-hidden={leaving}
      aria-label={t.wants(shown.order.map((d) => t.drinks[d]).join(', '))}
    >
      <Ticket items={shown.order.join(',')} patience={share} late={late} />
      <div className={css.person}><Person look={shown.look} annoyed={late} /></div>
    </li>
  );
}
