import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { CustomTypography } from '@components/_shared/Typography';
import { CustomButton } from '@components/_shared/Button';
import { InputPasswordForm } from '@components/_shared/Form/InputPasswordForm';

import { LogoIcon } from '@assets/icons';

type Props = {
  isLoading: boolean;
};

export const NewPasswordView: React.FC<Props> = ({ isLoading }) => {
  const navigate = useNavigate();
  const form = useFormContext();
  const { t } = useTranslation();

  const navigateToArticle = () => navigate(`/${MainRoute.AUTH}/${ScreenRoute.LOGIN}`);
  return (
    <div className="w-[566px] flex justify-center flex-col items-center">
      <div className="w-52 h-36 mb-8">
        <LogoIcon />
      </div>
      <div className="flex items-center gap-[10px]">
        <CustomTypography variant="h2">
          {t('authorization.title.passwordRecovery.enterYour')}
        </CustomTypography>
        <CustomTypography
          variant="h2"
          className="text-primary-100"
        >
          {t('authorization.title.passwordRecovery.new')}
        </CustomTypography>
        <CustomTypography variant="h2">
          {' '}
          {t('authorization.title.passwordRecovery.password')}
        </CustomTypography>
      </div>

      <div className="flex flex-col gap-[22px] mb-[38px] max-w-[350px] mt-[18px]">
        <InputPasswordForm
          className="w-[360px]"
          name="newPass"
          label={t('authorization.placeholder.newPassword')}
          rules={{
            required: 'Требуется пароль',
            validate: {
              moreThen: (value: string) =>
                (value.length > 8 && RegExp(/\p{Lu}/, 'u').test(value) && /\d/.test(value)) ||
                'Пароль должен содеражть не менее 8 символов, строчную и заглавную букву и комбинацию из цифр',
            },
          }}
        />
        <InputPasswordForm
          className="w-[360px]"
          name="newPassConfirm"
          label={t('authorization.placeholder.confirmNewPassword')}
          type="password"
          rules={{
            required: 'Требуется подтверждение пароля',
            validate: {
              passConfirm: (value: string) => {
                const newPass = form.getValues('password') ? form.getValues('password') : '';
                const passConfirm = value ? value : '';
                return newPass === passConfirm || 'Пароли не совпадают';
              },
              moreThen: (value: string) =>
                (value.length > 8 && RegExp(/\p{Lu}/, 'u').test(value) && /\d/.test(value)) ||
                'Пароль должен содеражть не менее 8 символов, строчную и заглавную букву и комбинацию из цифр',
            },
          }}
        />
      </div>
      <div className="flex items-center gap-[20px]">
        <CustomButton
          className="w-[206px]"
          onClick={navigateToArticle}
        >
          {t('common.goToFeed')}
        </CustomButton>
        <CustomButton
          variant="filled"
          color="light-blue"
          className="w-[206px]"
          type="submit"
          isLoading={isLoading}
          disabled={isLoading}
        >
          {t('common.confirm')}
        </CustomButton>
      </div>
    </div>
  );
};
