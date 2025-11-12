import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import './i18n';
import './index.css';

import { ErrorBoundaryProvider } from '@components/ErrorBoundary';

import { App } from './App';
import { AuthProvider } from './AuthProvider';
import { UnverifidedLauout } from './layout/UnverifidedLauout';
import { LoaderPage } from './pages/LoaderPage';
import { CustomThemeProvider } from './providers/ThemeProvider';
import store from './redux/store';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <AuthProvider>
        <CustomThemeProvider>
          <ErrorBoundaryProvider>
            <Suspense fallback={<LoaderPage />}>
              <BrowserRouter>
                <UnverifidedLauout>
                  <App />
                </UnverifidedLauout>
              </BrowserRouter>
            </Suspense>
          </ErrorBoundaryProvider>
        </CustomThemeProvider>
      </AuthProvider>
    </Provider>
  </React.StrictMode>,
);
