import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // ← correct path, index.css src folder-il undenkil work cheyyum

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
