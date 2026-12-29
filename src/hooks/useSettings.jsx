import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import en from '../i18n/en.js';
import he from '../i18n/he.js';
import { readStore, writeStore } from './storage.js';

const TEXT = { he, en };
const SettingsContext = createContext(null);

function load() {
  const saved = readStore().settings ?? {};
  return { lang: saved.lang === 'en' ? 'en' : 'he', sound: saved.sound !== false, relaxed: saved.relaxed === true };
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(load);
  const t = TEXT[settings.lang];
  const update = useCallback((patch) => setSettings((old) => ({ ...old, ...patch })), []);

  useEffect(() => {
    writeStore({ settings });
    document.documentElement.lang = settings.lang;
    document.documentElement.dir = t.dir;
    document.title = t.title;
  }, [settings, t]);

  const value = useMemo(() => ({ settings, update, t }), [settings, update, t]);
  return <SettingsContext value={value}>{children}</SettingsContext>;
}

export const useSettings = () => useContext(SettingsContext);
