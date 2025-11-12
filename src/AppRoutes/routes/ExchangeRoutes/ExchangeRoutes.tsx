import React, { ReactElement, lazy } from 'react';
import { Navigate, RouteObject, useRoutes } from 'react-router-dom';

import { UnathorizationLayout } from '@src/layout/UnathorizationLayout';
import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { useAuthorized } from '@hooks/useAuthorized';

import { ExchangePageContainer } from './ExchangePageContainer';

type RouteData = {
  link: string;
  element: ReactElement;
  isActive?: boolean;
};

const ArticleFeedPage = lazy(() => import('@src/pages/ArticleFeedPage/ArticleFeedPage'));
const FavoritesPage = lazy(() => import('@src/pages/FavoritesPage/FavoritesPage'));
const PublicationPage = lazy(() => import('@src/pages/PublicationPage/PublicationPage'));
const UserPage = lazy(() => import('@src/pages/UserPage/UserPage'));
const ProfilePage = lazy(() => import('@src/pages/ProfilePage/ProfilePage'));
const SubscriptionsPage = lazy(() => import('@src/pages/SubscriptionsPage/SubscriptionsPage'));
const AdminTechSupport = lazy(() => import('@src/pages/AdminTechSupportPage/AdminTechSupport'));
const ProfileEditPage = lazy(() => import('@src/pages/ProfileEditPage/ProfileEditPage'));
const CreatePostPage = lazy(() => import('@src/pages/CreatePostPage/CreatePostPage'));
const CreateArticlePage = lazy(() => import('@src/pages/CreateArticlePage/CreateArticlePage'));
const AdminUsersPage = lazy(() => import('@src/pages/AdminUsersPage/AdminUsersPage'));

const getPages = (isAuth: boolean): RouteData[] => {
  return [
    {
      link: `${ScreenRoute.FEED}`,
      element: <ArticleFeedPage />,
      isActive: true,
    },
    {
      link: `${ScreenRoute.FAVORITES}`,
      element: <FavoritesPage />,
      isActive: true,
    },
    {
      link: `${ScreenRoute.USER}/:id`,
      element: <UserPage />,
      isActive: true,
    },
    {
      link: `${ScreenRoute.PUBLICATION}/:id`,
      element: <PublicationPage />,
      isActive: true,
    },
    {
      link: `${ScreenRoute.PROFILE}/:id`,
      element: <ProfilePage />,
      isActive: true,
    },
    {
      link: `${ScreenRoute.SUBSCRIPTIONS}`,
      element: <SubscriptionsPage />,
      isActive: isAuth,
    },
    {
      link: `${ScreenRoute.PROFILE_EDIT}`,
      element: <ProfileEditPage />,
      isActive: isAuth,
    },
    {
      link: `${ScreenRoute.CREATE_POST}`,
      element: <CreatePostPage />,
      isActive: isAuth,
    },
    {
      link: `${ScreenRoute.CREATE_ARTICLE}`,
      element: <CreateArticlePage />,
      isActive: isAuth,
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
  const isAuth = useAuthorized();
  const pages = getPages(isAuth);
  const routeObjects: RouteObject[] = [];

  const mainRoute = `/${ScreenRoute.FEED}`;

  pages
    .filter((item) => item.isActive)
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

export const ExchangeRoutes: React.FC = () => {
  const routes = useRoutes(getRouteList());

  return (
    <UnathorizationLayout>
      <ExchangePageContainer>{routes}</ExchangePageContainer>
    </UnathorizationLayout>
  );
};
