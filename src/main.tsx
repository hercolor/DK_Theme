import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { RouteProgress } from '@/components/route-progress';
import { ThemeProvider } from '@/components/theme-provider';
import { AppRouter } from '@/router';
import { AuthProvider } from '@/features/auth/auth-context';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <RouteProgress />
          <AuthProvider>
            <Suspense fallback={<div className='flex min-h-screen items-center justify-center text-sm text-muted-foreground'>页面加载中…</div>}>
              <AppRouter />
            </Suspense>
            <Toaster richColors position='top-right' duration={2200} visibleToasts={1} closeButton />
          </AuthProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
