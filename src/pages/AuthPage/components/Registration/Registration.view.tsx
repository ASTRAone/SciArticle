import React from 'react';
import { useTranslation } from 'react-i18next';
import { useFormContext } from 'react-hook-form';

import { useAutoFocus } from '@hooks/useAutoFocus';

import { CustomButton } from '@components/_shared/Button';
import { InputForm } from '@components/_shared/Form/InputForm';
import { REGEXP_DICTIONARY } from '@components/_shared/Form/formRules';
import { InputPasswordForm } from '@components/_shared/Form/InputPasswordForm';
import { InputFormPhone } from '@components/_shared/Form/InputFormPhone';
import { CheckboxForm } from '@components/_shared/Form/CheckboxForm';
import { CustomTypography } from '@components/_shared/Typography';

import { LogoIcon } from '@assets/icons';
import agreementsPDF from '@assets/files/agreements.pdf';
import politicsPDF from '@assets/files/politics.pdf';

type Props = {
  navigateLogin: () => void;
  isLoading: boolean;
};

export const RegistrationView: React.FC<Props> = ({ navigateLogin, isLoading }) => {
  const { ref } = useAutoFocus();
  const { t } = useTranslation();
  const form = useFormContext();

  const [politics, agreements] = form.watch(['politics', 'agreements']);

  return (
    <div className="w-80 flex justify-center flex-col items-center">
      <div className="w-52 h-36 mb-8">
        <LogoIcon />
      </div>
      <div className="w-full flex flex-col gap-7">
        <InputForm
          label={t('authorization.labels.login')}
          inputRef={ref}
          name="username"
          rules={{
            required: 'Требуется логин',
            minLength: {
              value: 3,
              message: 'Минимальная длина 3 символа',
            },
          }}
        />
        <InputForm
          label={t('authorization.labels.yourMail')}
          name="email"
          rules={{
            pattern: {
              value: REGEXP_DICTIONARY.email,
              message: 'Неправильный формат почты',
            },
            required: 'Требуется почта',
          }}
        />
        <InputForm
          label={`${t('authorization.labels.yourName')} (необязательно)`}
          name="first_name"
          rules={{
            minLength: {
              value: 3,
              message: 'Минимальная длина 3 символа',
            },
          }}
        />
        <InputForm
          label={`${t('authorization.labels.yourSurname')} (необязательно)`}
          name="last_name"
          rules={{
            minLength: {
              value: 3,
              message: 'Минимальная длина 3 символа',
            },
          }}
        />
        <InputFormPhone
          rules={{
            validate: {
              isValidPhone: (value: string) => {
                if (value) {
                  const isValidLength = value && value.replace(/\_/gi, '').length;
                  return isValidLength === 18 || 'Минимальная длина 10 символов';
                }
              },
            },
          }}
          name="phone"
          label={`${t('authorization.labels.phone')} (необязательно)`}
        />
        <InputPasswordForm
          type="password"
          label={t('authorization.labels.enterPassword')}
          name="password"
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
          type="password"
          label={t('authorization.labels.confirmPassword')}
          name="confirm_password"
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
        <div className="w-[400px] flex flex-col ">
          <CheckboxForm
            name="politics"
            labelProps={{
              className: 'w-[200px]',
            }}
            label={
              <CustomTypography
                color="blue-gray"
                variant="small"
                className="min-w-[200px] flex gap-[5px]"
              >
                Согласие с политикой
                <CustomTypography
                  as="a"
                  href={politicsPDF}
                  target="_blank"
                  variant="small"
                  className="font-medium transition-colors hover:text-blue-700 text-primary-100"
                >
                  конфиденциальности
                </CustomTypography>
              </CustomTypography>
            }
            className=""
            rules={{
              required: true,
            }}
          />
          <CheckboxForm
            name="agreements"
            label={
              <CustomTypography
                color="blue-gray"
                variant="small"
                className="min-w-[200px] flex gap-[5px]"
              >
                Согласие с условиями
                <CustomTypography
                  as="a"
                  href={agreementsPDF}
                  target="_blank"
                  variant="small"
                  className="font-medium transition-colors hover:text-blue-700 text-primary-100"
                >
                  использования
                </CustomTypography>
              </CustomTypography>
            }
            rules={{
              required: true,
            }}
          />
        </div>
      </div>
      <div className="w-full flex justify-between mt-7 gap-3">
        <CustomButton
          variant="filled"
          color="light-blue"
          type="submit"
          isLoading={isLoading}
          disabled={isLoading || !politics || !agreements}
        >
          {t('authorization.button.register')}
        </CustomButton>
        <CustomButton
          onClick={navigateLogin}
          disabled={isLoading}
        >
          {t('authorization.button.login')}
        </CustomButton>
      </div>
    </div>
  );
};
