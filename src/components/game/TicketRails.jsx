import Ticket from './Ticket.jsx';
import css from './TicketRails.module.css';

const PER_RAIL = 4;

export default function TicketRails({ tickets }) {
  const rails = [];
  for (let i = 0; i < tickets.length; i += PER_RAIL) rails.push(tickets.slice(i, i + PER_RAIL));
  return (
    <div className={css.rails}>
      {rails.map((rail, r) => (
        <div key={r} className={css.rail} style={{ width: `${rail.length * 25}%` }}>
          {rail.map((ticket, i) => <div key={i} className={css.place}>{ticket && <Ticket key={ticket.id} items={ticket.items.join(',')} />}</div>)}
        </div>
      ))}
    </div>
  );
}
