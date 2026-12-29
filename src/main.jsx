import '@fontsource/karantina/hebrew-700.css';
import '@fontsource/karantina/latin-700.css';
import '@fontsource/assistant/hebrew-400.css';
import '@fontsource/assistant/latin-400.css';
import '@fontsource/assistant/hebrew-700.css';
import '@fontsource/assistant/latin-700.css';
import './styles/tokens.css';
import './styles/global.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { SettingsProvider } from './hooks/useSettings.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SettingsProvider>
      <App />
    </SettingsProvider>
  </StrictMode>,
);
