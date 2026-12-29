import { useEffect, useRef } from 'react';
import { useSettings } from '../hooks/useSettings.jsx';
import Button from './Button.jsx';
import css from './SettingsSheet.module.css';

function Toggle({ id, label, hint, checked, onChange }) {
  return (
    <label className={css.row} htmlFor={id}>
      <span>{label}{hint && <small>{hint}</small>}</span>
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

// The native dialog handles focus, Escape and the backdrop.
export default function SettingsSheet({ onClose }) {
  const { settings, update, t } = useSettings();
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog ref={dialog} className={css.sheet} aria-labelledby="settings-title" onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <h2 id="settings-title">{t.settings}</h2>
      <fieldset className={css.row}>
        <legend>{t.language}</legend>
        {[['he', 'עברית'], ['en', 'English']].map(([lang, name]) => (
          <button key={lang} type="button" lang={lang} aria-pressed={settings.lang === lang} onClick={() => update({ lang })}>{name}</button>
        ))}
      </fieldset>
      <Toggle id="sound" label={t.sound} checked={settings.sound} onChange={(sound) => update({ sound })} />
      <Toggle id="music" label={t.music} checked={settings.music} onChange={(music) => update({ music })} />
      <Toggle id="relaxed" label={t.relaxed} hint={t.relaxedHint} checked={settings.relaxed} onChange={(relaxed) => update({ relaxed })} />
      <Button onClick={onClose}>{t.done}</Button>
    </dialog>
  );
}
