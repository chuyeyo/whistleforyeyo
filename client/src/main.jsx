import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { SEASON } from './season.js';
import './styles.css';

// Penanda tema musiman untuk CSS: [data-season='natal'].
document.documentElement.dataset.season = SEASON;
if (SEASON === 'natal') {
  document.querySelector('link[rel="icon"]')?.setAttribute('href', '/favicon-burung-natal.svg');
  const colors = { light: '#fbf8f1', dark: '#08100d' };
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute('content', meta.media.includes('dark') ? colors.dark : colors.light);
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
