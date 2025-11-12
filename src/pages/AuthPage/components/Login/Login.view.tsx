import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { useAutoFocus } from '@hooks/useAutoFocus';

import { CustomButton } from '@components/_shared/Button';
import { CustomTypography } from '@components/_shared/Typography';
import { InputForm } from '@components/_shared/Form/InputForm';
import { InputPasswordForm } from '@components/_shared/Form/InputPasswordForm';

import { LogoIcon } from '@assets/icons';

type Props = {
  navigateRegistration: () => void;
  isLoading: boolean;
  isError: boolean;
};

export const LoginView: React.FC<Props> = ({ navigateRegistration, isLoading, isError }) => {
  const { ref } = useAutoFocus();
  const { t } = useTranslation();

  return (
    <div className="w-80 flex justify-center flex-col items-center relative z-10">
      <div className="w-52 h-36 mb-8">
        <LogoIcon />
      </div>
      <div className="w-full flex flex-col gap-7">
        <InputForm
          inputRef={ref}
          label={t('authorization.labels.login')}
          size="lg"
          name="username"
          error={isError}
          rules={{
            required: 'Требуется логин',
            minLength: {
              value: 3,
              message: 'Минимальная длина 3 символа',
            },
          }}
        />
        <InputPasswordForm
          size="lg"
          label={t('authorization.labels.password')}
          name="password"
          error={isError}
          rules={{
            required: 'Требуется пароль',
            validate: {
              moreThen: (value: string) =>
                (value.length > 8 && RegExp(/\p{Lu}/, 'u').test(value) && /\d/.test(value)) ||
                'Пароль должен содеражть не менее 8 символов, строчную и заглавную букву и комбинацию из цифр',
            },
          }}
        />
      </div>
      <div className="w-full flex justify-between mt-7 gap-3">
        <CustomButton
          variant="filled"
          color="light-blue"
          type="submit"
          isLoading={isLoading}
          disabled={isLoading}
        >
          {t('authorization.button.login')}
        </CustomButton>
        <CustomButton onClick={navigateRegistration}>
          {t('authorization.button.register')}
        </CustomButton>
      </div>
      <Link
        to={`/${MainRoute.AUTH}/${ScreenRoute.RECOVERY_PASSWORD}`}
        className="mt-2 w-full"
      >
        <CustomTypography variant="small">
          {t('authorization.questions.forgotPassword')}
        </CustomTypography>
      </Link>
    </div>
  );
};
