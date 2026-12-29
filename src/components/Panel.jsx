import css from './Panel.module.css';

// The green board that hangs on the wall.
export default function Panel({ children, ...rest }) {
  return <section className={css.panel} {...rest}>{children}</section>;
}
