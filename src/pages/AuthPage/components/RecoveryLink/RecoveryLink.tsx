import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { CustomButton } from '@components/_shared/Button';
import { CustomTypography } from '@components/_shared/Typography';

import { LogoIcon } from '@assets/icons';

export const RecoveryLink: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const navigateToConfirmPass = () =>
    navigate(`/${MainRoute.AUTH}/${ScreenRoute.RECOVERY_CONFIRM}`);
  const navigateToArticle = () => navigate(`/${ScreenRoute.FEED}`);

  return (
    <div className="w-[566px] flex justify-center flex-col items-center">
      <div className="w-52 h-36 mb-8">
        <LogoIcon />
      </div>
      <div className="w-full flex flex-col text-center mb-[50px]">
        <CustomTypography variant="h2">
          {t('authorization.title.mailRecovery.recoveryLink')}{' '}
        </CustomTypography>
        <div className="flex items-center gap-[12px] justify-center">
          <CustomTypography variant="h2">
            {t('authorization.title.mailRecovery.yourMail')}
          </CustomTypography>
          <CustomTypography
            variant="h2"
            className="text-primary-100"
          >
            {t('authorization.title.mailRecovery.sent')}
          </CustomTypography>
        </div>
        <CustomTypography
          variant="h4"
          className="mt-[24px] mb-[24px]"
        >
          {t('authorization.title.plsConfirm')}
        </CustomTypography>
      </div>
      <div className="flex items-center gap-[20px]">
        <CustomButton
          color="light-blue"
          variant="filled"
          className="w-[206px] h-[42px]"
          onClick={navigateToConfirmPass}
        >
          {t('authorization.button.login')}
        </CustomButton>
        <CustomButton
          className="w-[206px]"
          onClick={navigateToArticle}
        >
          {t('common.goToFeed')}
        </CustomButton>
      </div>
    </div>
  );
};
