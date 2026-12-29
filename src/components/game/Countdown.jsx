import css from './Countdown.module.css';

export default function Countdown({ count }) {
  return <div className={css.place} role="status"><span key={count} className={css.disc}>{count}</span></div>;
}
