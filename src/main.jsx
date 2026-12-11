import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Offline support — production, secure origins only (HTTPS or localhost).
if (import.meta.env.PROD && 'serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    // Trusted Types is enforced by the CSP; this single named policy only
    // ever lets the fixed same-origin worker URL through.
    let swUrl = '/sw.js';
    if (window.trustedTypes && window.trustedTypes.createPolicy) {
      const policy = window.trustedTypes.createPolicy('ivdh-sw', {
        createScriptURL: (u) => { if (u !== '/sw.js') throw new TypeError('Blocked script URL'); return u; },
      });
      swUrl = policy.createScriptURL('/sw.js');
    }
    navigator.serviceWorker.register(swUrl, { scope: '/' }).catch(() => { /* offline cache is optional */ });
  });
}
