import React, { useEffect } from 'react';
import { Virtuoso } from 'react-virtuoso';

import { INotifyResponseItem, useNotificationsQuery } from '@src/redux/notify/notify';
import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { useAuthorized } from '@hooks/useAuthorized';
import { usePopupControls } from '@hooks/usePopupControls';

import { Icon } from '@components/_shared/Icon';
import { LinkButton } from '@components/_shared/LinkButton';
import { Popup } from '@components/_shared/Popup';
import { ToastInfo } from '@components/_shared/Toast/components/ToastInfo';
import { ToastSuccess } from '@components/_shared/Toast/components/ToastSuccess';
import { ToastWarning } from '@components/_shared/Toast/components/ToastWarning';
import { CustomTypography } from '@components/_shared/Typography';

enum TypeNotification {
  CONFIRM = 0,
  LIKE_PUBLICATION,
  LIKE_PROFILE,
  WARNING,
}

const TriggerPopup: React.FC = () => {
  return (
    <Icon
      type="bell"
      className="cursor-pointer"
    />
  );
};

const renderNotification = (data: INotifyResponseItem) => {
  switch (data.notify_type) {
    case TypeNotification.CONFIRM:
      return (
        <ToastSuccess
          hasClose={false}
          title={data.name}
          text={data.description}
        />
      );

    case TypeNotification.LIKE_PUBLICATION:
      return (
        <ToastInfo
          hasClose={false}
          title={data.name}
          text={
            <LinkButton to={`/${ScreenRoute.PUBLICATION}/${data.related_id}`}>
              {data.description}
            </LinkButton>
          }
        />
      );
    case TypeNotification.LIKE_PROFILE:
      return (
        <ToastInfo
          hasClose={false}
          title={data.name}
          text={
            <LinkButton to={`/${ScreenRoute.USER}/${data.related_id}`}>
              {data.description}
            </LinkButton>
          }
        />
      );

    case TypeNotification.WARNING:
      return (
        <ToastWarning
          hasClose={false}
          title={data.name}
          text={data.description}
        />
      );

    default:
      return undefined;
  }
};

export const NavBarNotitficationPopup: React.FC = () => {
  const { isOpened, closePopup, openPopup } = usePopupControls();

  const isAuthorized = useAuthorized();
  const { data, refetch } = useNotificationsQuery(undefined, {
    skip: !isAuthorized,
    refetchOnMountOrArgChange: isOpened,
  });

  useEffect(() => {
    if (isOpened) {
      refetch();
    }
  }, [isOpened]);

  return (
    <Popup
      isOpened={isOpened}
      closePopup={closePopup}
      openPopup={openPopup}
      trigger={<TriggerPopup />}
      classNameContent={`bg-white w-[490px] ${
        !data?.notifications.length ? 'h-[60px]' : 'h-[400px]'
      } overflow-y-auto`}
    >
      {data?.notifications && data?.notifications.length > 0 ? (
        <Virtuoso
          data={data?.notifications}
          itemContent={(index, notify) => {
            return (
              <div
                className="mr-[10px] mb-[10px]"
                key={index}
              >
                {renderNotification(notify)}
              </div>
            );
          }}
        />
      ) : (
        <CustomTypography className="text-center">Уведомлений нет</CustomTypography>
      )}
    </Popup>
  );
};
