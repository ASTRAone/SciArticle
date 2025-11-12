import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  IAuthPayload,
  IVerificationPayload,
  useLoginMutation,
  useVerificationMutation,
} from '@src/redux/auth/auth';
import { CustomErrorResponse, CustomResponse } from '@src/types/Error';
import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { StorageService } from '@services/StorageService';

import { useAppSearchParams } from '@hooks/useAppSearchParams';
import { usePopupControls } from '@hooks/usePopupControls';

import { Form } from '@components/_shared/Form';
import { ModalAppError } from '@components/_shared/ModalAppError';

import { LoginView } from './Login.view';

const storageService = StorageService.getInstance();

export const Login: React.FC = () => {
  const { getValueForParam } = useAppSearchParams<IVerificationPayload>();
  const { isOpened, closePopup, openPopup } = usePopupControls();

  const email = getValueForParam('email') as string;
  const token = getValueForParam('token') as string;

  const navigate = useNavigate();

  const [login, { isLoading, isError, error }] = useLoginMutation();
  const [verification] = useVerificationMutation();

  const navigateRegistration = () => {
    navigate(`/${MainRoute.AUTH}/${ScreenRoute.REGISTRATION}`);
  };

  const onSubmit = async (data: IAuthPayload) => {
    const res = (await login(data)) as CustomResponse;

    if (res?.data) {
      const autorized = {
        access_token: res.data.access_token,
        refresh_token: res.data.refresh_token,
        role: res.data.role,
      };
      storageService.setItem('authorized', JSON.stringify(autorized));
      navigate(`/${ScreenRoute.FEED}`, { replace: true });
    } else {
      openPopup();
    }
  };

  useEffect(() => {
    if (email && token) {
      verification({
        email,
        token,
      });
    }
  }, [email, token]);

  return (
    <>
      <Form onSubmit={onSubmit}>
        <LoginView
          navigateRegistration={navigateRegistration}
          isLoading={isLoading}
          isError={isError}
        />
      </Form>
      <ModalAppError
        isOpen={isOpened}
        onClose={closePopup}
        comment={(error as CustomErrorResponse)?.data?.detail}
      />
    </>
  );
};
