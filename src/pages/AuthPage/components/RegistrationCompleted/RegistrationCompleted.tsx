import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { CustomButton } from '@components/_shared/Button';
import { CustomTypography } from '@components/_shared/Typography';

import { LogoIcon } from '@assets/icons';

export const RegistrationCompleted: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const navigateLogin = () =>
    navigate(`/${MainRoute.AUTH}/${ScreenRoute.LOGIN}`, { replace: true });

  const navigateArticle = () => navigate(`/${ScreenRoute.FEED}`, { replace: true });

  return (
    <div className="flex justify-center flex-col items-center">
      <div className="w-52 h-36 mb-12">
        <LogoIcon />
      </div>
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-col justify-center items-center">
          <CustomTypography
            className=""
            variant="h2"
          >
            {t('authorization.title.registrationCompleted.congratulate')}
          </CustomTypography>
          <div className="flex gap-2">
            <CustomTypography variant="h2">
              {t('authorization.title.registrationCompleted.yourRegistration')}
            </CustomTypography>
            <CustomTypography
              variant="h2"
              color="light-blue"
            >
              {t('authorization.title.registrationCompleted.complete')}
            </CustomTypography>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center gap-y-3.5">
          <CustomTypography variant="h4">
            {t('authorization.title.registrationCompleted.confirmationSent')}
          </CustomTypography>
          <CustomTypography variant="h4">{t('authorization.title.plsConfirm')}</CustomTypography>
        </div>
      </div>
      <div className="flex gap-5 mt-9">
        <CustomButton
          variant="filled"
          color="light-blue"
          className="w-52"
          onClick={navigateLogin}
        >
          {t('authorization.button.login')}
        </CustomButton>
        <CustomButton
          className="w-52"
          onClick={navigateArticle}
        >
          Перейти к ленте
        </CustomButton>
      </div>
    </div>
  );
};
