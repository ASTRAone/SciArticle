import React, { forwardRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { CONTENT_POPUP } from '@utils/constants';

import { logout } from '@src/redux/auth/auth.slice';
import { useAppDispatch } from '@src/redux/store';
import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { usePopupControls } from '@hooks/usePopupControls';

import { Icon } from '@components/_shared/Icon';
import { Line } from '@components/_shared/Line';
import { Popup } from '@components/_shared/Popup';
import { ModalSystemSettings } from '@components/ModalSystemSettings';

import { NavBarPopupItem } from './components/NavBarPopupItem';

const TriggerPopup: React.FC = forwardRef(() => {
  return (
    <div className="flex gap-[5px] items-center cursor-pointer">
      <Icon
        type="default-profile"
        size="xxl"
        className="rounded-full"
      />
      <Icon
        type="min-arrow"
        size="xs"
      />
    </div>
  );
});

export const NavBarPopup: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { isOpened, openPopup, closePopup } = usePopupControls();

  const onNaviagteTo = useCallback((value?: string) => {
    return () => {
      switch (value) {
        case 'edit':
          navigate(`/${ScreenRoute.PROFILE_EDIT}`);
          break;

        case 'setting':
          openPopup();
          break;

        case 'out':
          dispatch(logout());
          navigate(`/${ScreenRoute.FEED}`);
          break;

        default:
          break;
      }
    };
  }, []);

  return (
    <>
      <Popup
        trigger={<TriggerPopup />}
        classNameContent="p-0 flex flex-col gap-[6px] !top-[60px] !left-[1563px] min-w-[234px] border-t-transparent"
      >
        {CONTENT_POPUP.map(({ label, iconType, value }, index) => {
          const isFirst = index === 0;
          const isLast = index === CONTENT_POPUP.length - 1;
          return (
            <div key={index}>
              <NavBarPopupItem
                label={t(label)}
                iconType={iconType}
                isFirst={isFirst}
                isLast={isLast}
                onClick={onNaviagteTo(value)}
              />
              {isFirst && <Line className="max-w-[188px] mx-auto" />}
            </div>
          );
        })}
      </Popup>
      <ModalSystemSettings
        isOpen={isOpened}
        onClose={closePopup}
      />
    </>
  );
};

TriggerPopup.displayName = 'TriggerPopup';
