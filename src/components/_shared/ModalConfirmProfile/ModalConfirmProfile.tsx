import React from 'react';

import { useProfileInfo } from '@src/AuthProvider';
import { useResendVerificationMutation } from '@src/redux/auth/auth';
import { CustomResponse } from '@src/types/Error';

import { useToast } from '@hooks/useToast';

import { CustomButton } from '../Button';
import { CustomModal } from '../CustomModal';
import { Icon } from '../Icon';
import { CustomTypography } from '../Typography';

type Props = {
  opened: boolean;
  onClose: () => void;
};

export const ModalConfirmProfile: React.FC<Props> = ({ opened, onClose }) => {
  const profile = useProfileInfo();
  const toast = useToast();

  // Mutations
  const [resendVerify] = useResendVerificationMutation();

  const onSubmit = async () => {
    if (profile?.email) {
      const res = (await resendVerify({
        email: profile.email,
      })) as CustomResponse;

      if (res?.data) {
        toast.success({
          text: 'Письмо успешно отправлено',
        });
        onClose();
      } else {
        toast.success({
          text: 'Произошла ошибка при отправке письма',
        });
      }
    }
  };

  return (
    <CustomModal
      open={opened}
      closeModal={onClose}
      classNameContainer="w-[334px]"
      title=" "
    >
      <div className="flex flex-col gap-[10px] items-center pb-[10px]">
        <Icon
          type="window-info"
          className="w-[70px] h-[70px] text-light-gray-300 mt-[10px]"
        />
        <CustomTypography variant="h5">Требуется подтверждение</CustomTypography>
        <CustomTypography className="max-w-[340px] text-center">
          На вашу почту повторно будет отправлена ссылка подтверждения
        </CustomTypography>
        <CustomButton
          color="blue-gray"
          onClick={onSubmit}
        >
          Подтверждаю
        </CustomButton>
      </div>
    </CustomModal>
  );
};
