import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp, router } from '@inertiajs/react';
import '../css/app.css';

function HidePageBootLoader() {
  useEffect(() => {
    const loader = document.getElementById('page-boot-loader');
    if (!loader) return undefined;

    let fadeTimer = window.setTimeout(() => loader.classList.add('is-hidden'), 650);
    const showLoader = () => {
      window.clearTimeout(fadeTimer);
      loader.classList.remove('is-hidden');
    };
    const hideLoader = () => {
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(() => loader.classList.add('is-hidden'), 450);
    };
    const removeStartListener = router.on('start', showLoader);
    const removeFinishListener = router.on('finish', hideLoader);

    return () => {
      window.clearTimeout(fadeTimer);
      removeStartListener();
      removeFinishListener();
    };
  }, []);

  return null;
}

try {
  localStorage.removeItem('guusanOrders');
  sessionStorage.removeItem('guusanAdminDemoSession');
} catch { /* Storage can be disabled by browser privacy settings. */ }

createInertiaApp({
  resolve: async (name) => {
    const pages = import.meta.glob('./Pages/**/*.jsx');
    const page = pages[`./Pages/${name}.jsx`];
    if (!page) throw new Error(`Unknown Inertia page: ${name}`);
    return page();
  },
  setup({ el, App, props }) { createRoot(el).render(<><App {...props} /><HidePageBootLoader /></>); },
  progress: { color: '#a67c52' },
});
