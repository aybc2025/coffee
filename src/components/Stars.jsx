import { useSettings } from '../hooks/useSettings.jsx';
import css from './Stars.module.css';

export default function Stars({ count, large = false }) {
  const { t } = useSettings();
  return (
    <span className={large ? css.large : css.small} role="img" aria-label={t.stars(count)}>
      {[1, 2, 3].map((n) => (
        <svg key={n} viewBox="0 0 24 24" className={n <= count ? css.on : css.off}>
          <path d="M12 2l3 7 7 .6-5.300 4.700 1.600 7.100L12 17.600l-6.300 3.800 1.600-7.100L2 9.600 9 9z" strokeWidth="1.500" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  );
}
