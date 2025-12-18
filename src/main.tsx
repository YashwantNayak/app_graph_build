import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.tsx';
import './index.css';

// Start MSW
async function enableMocking() {
  // This app is intentionally "backend-less" (mock APIs only).
  // In production deployments, `/api/*` would 404 unless MSW is enabled.
  // You can disable MSW by setting `VITE_ENABLE_MSW=false`.
  const shouldEnableMsw = import.meta.env.VITE_ENABLE_MSW !== 'false';
  if (!shouldEnableMsw) return;

  const { worker } = await import('./mocks/browser');

  return worker.start({
    onUnhandledRequest: 'bypass',
  });
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </React.StrictMode>
  );
});
