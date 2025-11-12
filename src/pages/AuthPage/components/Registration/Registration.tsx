import React from 'react';
import { useNavigate } from 'react-router-dom';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';
import { IRegistrationPayload, useRegistrationMutation } from '@src/redux/auth/auth';
import { CustomErrorResponse, CustomResponse } from '@src/types/Error';

import { usePopupControls } from '@hooks/usePopupControls';

import { Form } from '@components/_shared/Form';
import { ModalAppError } from '@components/_shared/ModalAppError';

import { RegistrationView } from './Registration.view';

export const Registration: React.FC = () => {
  const navigate = useNavigate();
  const { isOpened, closePopup, openPopup } = usePopupControls();

  const [registration, { isLoading: isLoadingRegistration, error: errorRegistration }] =
    useRegistrationMutation();

  const navigateLogin = () => {
    navigate(`/${MainRoute.AUTH}/${ScreenRoute.LOGIN}`);
  };

  const onSubmit = async (data: IRegistrationPayload) => {
    const res = (await registration(data)) as CustomResponse;

    if (res?.data) {
      navigate(`/${MainRoute.AUTH}/${ScreenRoute.REGISTRATION_COMPLETED}`, { replace: true });
    } else {
      openPopup();
    }
  };

  return (
    <>
      <Form onSubmit={onSubmit}>
        <RegistrationView
          isLoading={isLoadingRegistration}
          navigateLogin={navigateLogin}
        />
      </Form>
      <ModalAppError
        isOpen={isOpened}
        onClose={closePopup}
        comment={(errorRegistration as CustomErrorResponse)?.data?.detail}
      />
    </>
  );
};
