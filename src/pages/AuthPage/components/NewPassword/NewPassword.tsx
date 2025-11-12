import React from 'react';
import { useNavigate } from 'react-router-dom';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';
import {
  IVerificationPayload,
  usePasswordResetMutation,
  IPasswordResetPayload,
} from '@src/redux/auth/auth';
import { CustomErrorResponse, CustomResponse } from '@src/types/Error';

import { useAppSearchParams } from '@hooks/useAppSearchParams';
import { usePopupControls } from '@hooks/usePopupControls';

import { Form } from '@components/_shared/Form';
import { ModalAppError } from '@components/_shared/ModalAppError';

import { NewPasswordView } from './NewPasswordView';

type FormProps = {
  newPass: string;
};

export const NewPassword: React.FC = () => {
  const navigate = useNavigate();
  const { getValueForParam } = useAppSearchParams<IVerificationPayload>();
  const { isOpened, closePopup, openPopup } = usePopupControls();

  const [passwordReset, { isLoading, error }] = usePasswordResetMutation();

  const onSubmit = async ({ newPass }: FormProps) => {
    const payload: IPasswordResetPayload = {
      email: await getValueForParam('email'),
      token: await getValueForParam('token'),
      password: newPass,
    };
    const res = (await passwordReset(payload)) as CustomResponse;

    if (res?.data) {
      navigate(`/${MainRoute.AUTH}/${ScreenRoute.LOGIN}`);
    } else {
      openPopup();
    }
  };

  return (
    <>
      <Form onSubmit={onSubmit}>
        <NewPasswordView isLoading={isLoading} />
      </Form>
      <ModalAppError
        isOpen={isOpened}
        onClose={closePopup}
        comment={(error as CustomErrorResponse)?.data?.detail}
      />
    </>
  );
};
