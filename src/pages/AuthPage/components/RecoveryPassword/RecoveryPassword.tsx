import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { IEmailPayload, usePasswordRecoveryEmailMutation } from '@src/redux/auth/auth';
import { CustomErrorResponse, CustomResponse } from '@src/types/Error';
import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { usePopupControls } from '@hooks/usePopupControls';

import { CustomButton } from '@components/_shared/Button';
import { Form } from '@components/_shared/Form';
import { InputForm } from '@components/_shared/Form/InputForm';
import { REGEXP_DICTIONARY } from '@components/_shared/Form/formRules';
import { ModalAppError } from '@components/_shared/ModalAppError';
import { CustomTypography } from '@components/_shared/Typography';

import { LogoIcon } from '@assets/icons';

export const RecoveryPassword: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isOpened, closePopup, openPopup } = usePopupControls();

  const [passwordRecoveryEmail, { isLoading, error }] = usePasswordRecoveryEmailMutation();

  const navigateToArticle = () => navigate(`/${ScreenRoute.FEED}`, { replace: true });

  const onSubmit = async (payload: IEmailPayload) => {
    const res = (await passwordRecoveryEmail(payload)) as CustomResponse;

    if (res?.data) {
      navigate(`/${MainRoute.AUTH}/${ScreenRoute.RECOVERY_LINK}`);
    }
    openPopup();
  };

  return (
    <>
      <Form onSubmit={onSubmit}>
        <div className="w-[566px] flex justify-center flex-col items-center">
          <div className="w-52 h-36 mb-8">
            <LogoIcon />
          </div>
          <div className="w-full flex flex-col text-center mb-[50px]">
            <CustomTypography variant="h2">
              {t('authorization.title.passwordRocovery.enterMail')}
            </CustomTypography>
            <CustomTypography variant="h2">
              {t('authorization.title.passwordRocovery.forRecoveryPassword')}
            </CustomTypography>
          </div>
          <div className="mb-[46px]">
            <InputForm
              autoFocus
              name="email"
              label={t('authorization.labels.yourMail')}
              className="w-[360px]"
              type="email"
              rules={{
                pattern: {
                  value: REGEXP_DICTIONARY.email,
                  message: 'Неправильный формат почты',
                },
                required: 'Требуется почта',
              }}
            />
          </div>
          <div className="flex items-center gap-[20px]">
            <CustomButton
              variant="filled"
              type="submit"
              color="light-blue"
              className="w-[206px]"
              disabled={isLoading}
            >
              {t('common.confirm')}
            </CustomButton>
            <CustomButton
              className="w-[206px]"
              onClick={navigateToArticle}
            >
              {t('common.goToFeed')}
            </CustomButton>
          </div>
        </div>
      </Form>
      <ModalAppError
        isOpen={isOpened}
        onClose={closePopup}
        comment={(error as CustomErrorResponse)?.data?.detail}
      />
    </>
  );
};
