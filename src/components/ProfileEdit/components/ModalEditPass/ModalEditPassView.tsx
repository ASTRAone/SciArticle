import React from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { CustomTypography } from '@components/_shared/Typography';
import { CustomButton } from '@components/_shared/Button';
import { Icon } from '@components/_shared/Icon';
import { InputPasswordForm } from '@components/_shared/Form/InputPasswordForm';

type Props = {
  onClose: () => void;
  isLoading: boolean;
};

export const ModalEditPassView: React.FC<Props> = ({ onClose, isLoading }) => {
  const { t } = useTranslation();
  const form = useFormContext();

  return (
    <div className="px-[40px] py-[36px] w-[554px]">
      <CustomTypography
        variant="h5"
        className="mb-[8px]"
      >
        {t('profile.edit.modalEditPass.question')}
      </CustomTypography>
      <div className="p-[10px] border border-primary-alert-200 rounded-2xl flex flex-col gap-[4px] mb-[20px]">
        <div className="flex items-center gap-[5px]">
          <Icon
            type="info"
            className="text-primary-alert-200 !w-3 !h-3"
          />
          <CustomTypography className="text-xs !text-primary-alert-200 !leading-none">
            {t('profile.edit.modalEditPass.rules.first')}
          </CustomTypography>
        </div>
        <div className="flex items-center gap-[5px]">
          <Icon
            type="info"
            className="text-primary-alert-200 !w-3 !h-3"
          />
          <CustomTypography className="text-xs !text-primary-alert-200 !leading-none">
            {t('profile.edit.modalEditPass.rules.second')}
          </CustomTypography>
        </div>
        <div className="flex items-center gap-[5px]">
          <Icon
            type="info"
            className="text-primary-alert-200 !w-3 !h-3"
          />
          <CustomTypography className="text-xs !text-primary-alert-200 !leading-none">
            {t('profile.edit.modalEditPass.rules.third')}
          </CustomTypography>
        </div>
      </div>

      <div className="flex flex-col gap-[20px] mb-[32px]">
        <InputPasswordForm
          name="old_password"
          label={t('profile.edit.modalEditPass.labels.oldPassword')}
          type="password"
          rules={{
            required: 'Введите старый пароль',
            validate: {
              moreThen: (value: string) =>
                (value.length > 8 && RegExp(/\p{Lu}/, 'u').test(value) && /\d/.test(value)) ||
                'Пароль должен содеражть не менее 8 символов, строчную и заглавную букву и комбинацию из цифр',
            },
          }}
        />
        <InputPasswordForm
          name="new_password"
          label={t('profile.edit.modalEditPass.labels.newPassword')}
          type="password"
          rules={{
            required: 'Введите новый пароль',
            validate: {
              moreThen: (value: string) =>
                (value.length > 8 && RegExp(/\p{Lu}/, 'u').test(value) && /\d/.test(value)) ||
                'Пароль должен содеражть не менее 8 символов, строчную и заглавную букву и комбинацию из цифр',
            },
          }}
        />
        <InputPasswordForm
          name="confirm_new_password"
          label={t('profile.edit.modalEditPass.labels.confirmPassword')}
          type="password"
          rules={{
            required: 'Требуется подтверждение пароля',
            validate: {
              passConfirm: (value: string) => {
                const newPass = form.getValues('new_password')
                  ? form.getValues('new_password')
                  : '';
                const passConfirm = value ? value : '';
                return newPass == passConfirm || 'Пароли не совпадают';
              },
              moreThen: (value: string) =>
                (value.length > 8 && RegExp(/\p{Lu}/, 'u').test(value) && /\d/.test(value)) ||
                'Пароль должен содеражть не менее 8 символов, строчную и заглавную букву и комбинацию из цифр',
            },
          }}
        />
      </div>
      <div className="flex items-center gap-[24px]">
        <CustomButton
          variant="filled"
          color="light-blue"
          className="w-full h-[42px]"
          type="submit"
          form="ModalEditPass"
          // onClick={onResetPassword}
          disabled={isLoading}
          isLoading={isLoading}
        >
          {t('common.confirm')}
        </CustomButton>
        <CustomButton
          className="w-full"
          onClick={onClose}
          disabled={isLoading}
        >
          {t('common.cancel')}
        </CustomButton>
      </div>
    </div>
  );
};
