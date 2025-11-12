import React, { lazy } from 'react';
import { Navigate, RouteObject, useRoutes } from 'react-router-dom';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { AuthPageContainer } from '.';

const AuthPage = lazy(() => import('@src/pages/AuthPage/AuthPage'));

export const AuthRoutes: React.FC = () => {
  const mainRoute = `/${MainRoute.AUTH}/${ScreenRoute.LOGIN}`;

  const routesData: RouteObject[] = [
    {
      path: `${ScreenRoute.LOGIN}`,
      element: <AuthPage />,
    },
    {
      path: `${ScreenRoute.REGISTRATION}`,
      element: <AuthPage />,
    },
    {
      path: `${ScreenRoute.REGISTRATION_COMPLETED}`,
      element: <AuthPage />,
    },
    {
      path: `${ScreenRoute.RECOVERY_PASSWORD}`,
      element: <AuthPage />,
    },
    {
      path: `${ScreenRoute.RECOVERY_LINK}`,
      element: <AuthPage />,
    },
    {
      path: `${ScreenRoute.RECOVERY_CONFIRM}`,
      element: <AuthPage />,
    },
  ];

  routesData.push({
    path: '/*',
    element: <Navigate to={mainRoute} />,
  });

  const routes = useRoutes(routesData);
  return <AuthPageContainer>{routes}</AuthPageContainer>;
};
