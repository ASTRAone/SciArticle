import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { CustomButton } from '@components/_shared/Button';

import { LogoIcon } from '@assets/icons';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const sendLoginPage = () => {
    navigate(`${MainRoute.AUTH}/${ScreenRoute.LOGIN}`, { replace: true });
  };

  const sendRegistrationPage = () => {
    navigate(`${MainRoute.AUTH}/${ScreenRoute.REGISTRATION}`, { replace: true });
  };

  return (
    <div className="h-screen bg-gray-100 flex flex-col items-center justify-center">
      <div>
        <div>
          <LogoIcon />
        </div>
        <div className="flex justify-between items-center gap-3 mt-5">
          <CustomButton
            size="md"
            className="w-52 "
            onClick={sendRegistrationPage}
          >
            {t('authorization.button.register')}
          </CustomButton>
          <CustomButton
            size="md"
            className="w-32"
            onClick={sendLoginPage}
          >
            {t('authorization.button.login')}
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
