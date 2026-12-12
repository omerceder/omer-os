import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import { reloadOnceForNewVersion } from '@/lib/newVersion';
import '@/theme/fonts';
import '@/theme/theme.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Missing #root element in index.html');
}

// Vite reports a lazy app whose files vanished in a new deploy; reload once to get the new ones.
window.addEventListener('vite:preloadError', (event) => {
  if (reloadOnceForNewVersion()) event.preventDefault();
});

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
