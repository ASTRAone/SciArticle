import React, { ReactElement, lazy } from 'react';
import { Navigate, RouteObject, useRoutes } from 'react-router-dom';

import { ScreenRoute } from '@src/types/Screen.routes.enum';
import { UnathorizationLayout } from '@src/layout/UnathorizationLayout';

import { ExchangePageContainer } from '../ExchangeRoutes';

type RouteData = {
  link: string;
  element: ReactElement;
  isHidden?: boolean;
};

const ArticleFeedPage = lazy(() => import('@src/pages/ArticleFeedPage/ArticleFeedPage'));
const PublicationPage = lazy(() => import('@src/pages/PublicationPage/PublicationPage'));
const UserPage = lazy(() => import('@src/pages/UserPage/UserPage'));
const ProfilePage = lazy(() => import('@src/pages/ProfilePage/ProfilePage'));
const AdminTechSupport = lazy(() => import('@src/pages/AdminTechSupportPage/AdminTechSupport'));
const AdminUsersPage = lazy(() => import('@src/pages/AdminUsersPage/AdminUsersPage'));

const getPages = (): RouteData[] => {
  return [
    {
      link: `${ScreenRoute.ARTICLE_FEED_UN_LOGIN}`,
      element: <ArticleFeedPage />,
    },
    {
      link: `${ScreenRoute.USER}/:id`,
      element: <UserPage />,
    },
    {
      link: `${ScreenRoute.PUBLICATION}/:id`,
      element: <PublicationPage />,
    },
    {
      link: `${ScreenRoute.PROFILE}/:id`,
      element: <ProfilePage />,
    },
    {
      link: `${ScreenRoute.TECH_SUPPORT}`,
      element: <AdminTechSupport />,
    },
    {
      link: `${ScreenRoute.USERS}`,
      element: <AdminUsersPage />,
    },
  ];
};

const getRouteList = () => {
  const pages = getPages();
  const routeObjects: RouteObject[] = [];

  const mainRoute = `${ScreenRoute.ARTICLE_FEED_UN_LOGIN}`;

  pages
    .filter((item) => !item.isHidden)
    .forEach((route) => {
      routeObjects.push({
        path: route.link,
        element: route.element,
      });
    });

  routeObjects.push({
    path: '/*',
    element: <Navigate to={mainRoute} />,
  });

  return routeObjects;
};

// TODO: добавить контейнеры для проверки прав доступа
export const UnExchangeRoutes: React.FC = () => {
  const routes = useRoutes(getRouteList());

  return (
    <UnathorizationLayout>
      <ExchangePageContainer>{routes}</ExchangePageContainer>
    </UnathorizationLayout>
  );
};
