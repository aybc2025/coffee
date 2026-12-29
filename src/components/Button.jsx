import css from './Button.module.css';

export default function Button({ quiet = false, ...rest }) {
  return <button type="button" className={quiet ? css.quiet : css.main} {...rest} />;
}
