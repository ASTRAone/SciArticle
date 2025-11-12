import React from 'react';

import { IPasswordResetPayload, usePasswordResetMutation } from '@src/redux/auth/auth';
import { CustomDataResponse } from '@src/types/Error';

import { useToast } from '@hooks/useToast';

import { Form } from '@components/_shared/Form';
import { CustomModal } from '@components/_shared/CustomModal';

import { ModalEditPassView } from './ModalEditPassView';

type Props = {
  open: boolean;
  onClose: () => void;
};

export const ModalEditPass: React.FC<Props> = ({ open, onClose }) => {
  const toast = useToast();

  const [passwordReset, { isLoading: isLoadingResetPassword }] = usePasswordResetMutation();

  const onSubmit = async (data: IPasswordResetPayload) => {
    if (data) {
      const res = (await passwordReset({
        old_password: data.old_password,
        new_password: data.new_password,
        confirm_new_password: data.confirm_new_password,
      })) as CustomDataResponse;

      if (res?.data) {
        toast.success({
          text: 'Пароль успешно изменен',
        });

        onClose();
      } else {
        toast.error({
          text: 'При изменении пароля произошла ошика',
        });
      }
    }
  };
  return (
    <CustomModal
      open={open}
      closeModal={onClose}
      isClose={false}
    >
      <Form
        onSubmit={onSubmit}
        id="ModalEditPass"
      >
        <ModalEditPassView
          onClose={onClose}
          isLoading={isLoadingResetPassword}
        />
      </Form>
    </CustomModal>
  );
};
