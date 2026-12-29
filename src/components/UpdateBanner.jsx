import { useRegisterSW } from 'virtual:pwa-register/react';
import { useSettings } from '../hooks/useSettings.jsx';
import css from './UpdateBanner.module.css';

// `visible` is false during a level, so an update never interrupts play.
export default function UpdateBanner({ visible }) {
  const { t } = useSettings();
  const { needRefresh: [ready], updateServiceWorker } = useRegisterSW({
    onRegisteredSW: (_url, registration) => {
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && navigator.onLine) registration?.update().catch(() => {});
      });
    },
  });
  if (!ready || !visible) return null;
  return (
    <div className={css.banner} role="status">
      <span>{t.update}</span>
      <button type="button" onClick={() => updateServiceWorker(true)}>{t.updateNow}</button>
    </div>
  );
}
