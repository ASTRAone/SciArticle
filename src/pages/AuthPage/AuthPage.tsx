import React from 'react';
import { useLocation } from 'react-router-dom';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { Registration } from './components/Registration';
import { Login } from './components/Login';
import { RegistrationCompleted } from './components/RegistrationCompleted';
import { RecoveryPassword } from './components/RecoveryPassword';
import { RecoveryLink } from './components/RecoveryLink';
import { NewPassword } from './components/NewPassword';

const AuthPage: React.FC = () => {
  const location = useLocation();

  switch (location.pathname) {
    case `/${MainRoute.AUTH}/${ScreenRoute.REGISTRATION}`:
      return <Registration />;

    case `/${MainRoute.AUTH}/${ScreenRoute.LOGIN}`:
      return <Login />;

    case `/${MainRoute.AUTH}/${ScreenRoute.REGISTRATION_COMPLETED}`:
      return <RegistrationCompleted />;

    case `/${MainRoute.AUTH}/${ScreenRoute.RECOVERY_PASSWORD}`:
      return <RecoveryPassword />;

    case `/${MainRoute.AUTH}/${ScreenRoute.RECOVERY_LINK}`:
      return <RecoveryLink />;

    case `/${MainRoute.AUTH}/${ScreenRoute.RECOVERY_CONFIRM}`:
      return <NewPassword />;
    default:
      break;
  }
};
export default AuthPage;
