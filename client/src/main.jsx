import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import '@fontsource-variable/nunito-sans';
import App from './App.jsx';
import { SEASON } from './season.js';
import { initTheme } from './theme.js';
import './styles.css';

document.documentElement.dataset.season = SEASON;
if (SEASON === 'natal') {
  document.querySelector('link[rel="icon"]')?.setAttribute('href', '/favicon-burung-natal.svg');
}
initTheme();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
