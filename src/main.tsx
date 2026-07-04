import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { MyListProvider } from '@/context/MyListContext';
import { ProfileProvider } from '@/context/ProfileContext';
import '@/styles/index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found — check index.html for <div id="root">.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <ProfileProvider>
        <MyListProvider>
          <App />
        </MyListProvider>
      </ProfileProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
