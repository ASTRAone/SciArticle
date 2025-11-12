import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { CookieConsent } from '@components/_shared/CookieConsent';

import { AuthRoutes } from './routes/AuthRoutes';
import { ExchangeRoutes } from './routes/ExchangeRoutes';

export const AppRoutes: React.FC = () => {
  const location = useLocation();
  const naviagte = useNavigate();
  const [cookies] = useCookies(['cookieConsent']);

  useEffect(() => {
    if (location.pathname === '/') {
      naviagte(`/${ScreenRoute.FEED}`);
    }
  }, []);

  return (
    <>
      <Routes>
        <Route
          element={<AuthRoutes />}
          path={`${MainRoute.AUTH}/*`}
        />
        <Route
          element={<ExchangeRoutes />}
          path="/*"
        />
      </Routes>
      {!cookies?.cookieConsent && <CookieConsent />}
    </>
  );
};
