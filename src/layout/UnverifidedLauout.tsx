import { ModalConfirmProfile } from '@components/_shared/ModalConfirmProfile';
import { usePopupControls } from '@hooks/usePopupControls';
import { eUserRoles } from '@src/redux/auth/auth';
import { useAppSelector } from '@src/redux/store';
import React, { useEffect } from 'react';

type Props = {
  children: React.ReactNode;
};

export const UnverifidedLauout: React.FC<Props> = ({ children }) => {
  const { role } = useAppSelector((store) => store.auth);
  const { isOpened, openPopup, closePopup } = usePopupControls();

  useEffect(() => {
    if (role && [eUserRoles.UNVERIFIDED_USER].includes(role)) {
      openPopup();
    }
  }, [role]);

  return (
    <div>
      {children}

      {isOpened && (
        <ModalConfirmProfile
          opened={isOpened}
          onClose={closePopup}
        />
      )}
    </div>
  );
};
