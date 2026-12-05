import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { SEASON } from './season.js';
import './styles.css';

// Penanda tema musiman untuk CSS: [data-season='natal'].
document.documentElement.dataset.season = SEASON;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
