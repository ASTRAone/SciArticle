import React, { useEffect, useMemo, useState } from 'react';
import useDownloader from 'react-use-downloader';

// import { AuthorItem } from '@src/redux/article/article';
import { useProfileInfo } from '@src/AuthProvider';
import { eUserRoles } from '@src/redux/auth/auth';
import { useFollowUserMutation, useUnFollowUserMutation } from '@src/redux/profile/profile';
import { CustomResponse } from '@src/types/Error';

import { useAuthorized } from '@hooks/useAuthorized';
import { usePopupControls } from '@hooks/usePopupControls';
import { useToast } from '@hooks/useToast';
import { useUserRole } from '@hooks/useUserRole';

import { CardBtnProps } from '@components/Profile/Profile';
import { CustomButton } from '@components/_shared/Button';
import { ModalUnauthorized } from '@components/_shared/ModalUnauthorized';
import { ModalUnsubscribe } from '@components/_shared/ModalUnsubscribe';
import { CustomTypography } from '@components/_shared/Typography';
import { AuthorItem } from '@src/types/Feed';

type PropsAuthor = {
  author?: AuthorItem;
  file?: string;
  isMe: boolean;
  onNavigateToUser?: () => void;
  onNavigate?: (value: string) => void;
};

const DEFAULT_AVATAR = '@assets/images/avatar-empty.png';

export const MiniAuthorProfileItem: React.FC<PropsAuthor> = ({
  author,
  file,
  onNavigateToUser,
  isMe,
  onNavigate,
}) => {
  const isAuthorized = useAuthorized();
  const profile = useProfileInfo();
  const toast = useToast();
  const { role } = useUserRole();
  const { isOpened, openPopup, closePopup } = usePopupControls();
  const {
    isOpened: isOpenedUnAuthorized,
    openPopup: openPopupUnAuthorized,
    closePopup: closePopupUnAuthorized,
  } = usePopupControls();
  const [status, setStatus] = useState<string | null>(null);

  // TODO: сделать прогрессбар, сделать отмену загружаемого файла
  const { download } = useDownloader();

  const isMyProfile = profile?.id === author?.id;

  // Mutations
  const [followUser] = useFollowUserMutation();
  const [unFollowUser] = useUnFollowUserMutation();

  useEffect(() => {
    if (author && author.status) {
      setStatus(author.status);
    }
  }, []);

  const downloadFile = async (file: string) => {
    await download(file, file);
  };

  const onFollow = async () => {
    const res = (await followUser({
      user_to_follow: author?.id,
      current_profile: profile?.id,
    })) as CustomResponse;

    if (res.data) {
      setStatus('following');
      return;
    } else {
      toast.error({
        text: 'Произошла ошибка при подписке на пользователя',
      });
    }
  };

  const unFollow = async () => {
    const res = (await unFollowUser({
      user_to_unfollow: author?.id,
      current_profile: profile?.id,
    })) as CustomResponse;

    if (res?.data) {
      setStatus('not_following');
      closePopup();
    } else {
      toast.error({
        text: 'Произошла ошибка при отписке от пользователя',
      });
    }
  };

  // TODO: Исправить на Enums
  const handleClickBtn = (
    value:
      | 'download'
      | 'message'
      | 'subscribe'
      | 'unsubscribe'
      | 'edit'
      | 'subscriptions'
      | 'unauthorized'
      | 'navigateToUser',
  ) => {
    return async () => {
      switch (value) {
        case 'download':
          if (file) {
            downloadFile(file);
          }
          break;
        case 'navigateToUser':
          onNavigateToUser?.();
          break;
        case 'subscribe':
          onFollow();
          break;
        case 'unsubscribe':
          openPopup();
          break;
        case 'unauthorized':
          openPopupUnAuthorized();
          break;
        default:
          return;
      }
    };
  };

  const INFO_SUBSCRIBES = useMemo(
    () => [
      {
        id: 'subscribes',
        text: 'подписок',
        count: author?.following_count ?? 0,
      },
      {
        id: 'subcribeds',
        text: 'подписчиков',
        count: author?.followers_count ?? 0,
      },
      {
        id: 'publications',
        text: 'публикаций',
        count: author?.publications_count ?? 0,
      },
    ],
    [author],
  );

  // TODO обновлять статус через rtkq без внутреннего состояния
  const USER_CARD_BTNS: CardBtnProps[] = useMemo(
    () => [
      {
        label: 'Подписаться',
        value: 'subscribe',
        variant: 'filled',
        color: 'light-blue',
        className: 'text-xs h-[35px] ',
        isActive:
          status === 'not_following' &&
          isAuthorized &&
          [eUserRoles.SCI_ADMIN, eUserRoles.USER].includes(role as eUserRoles) &&
          !isMe,
      },
      {
        label: 'Подписаться',
        value: 'unauthorized',
        variant: 'filled',
        color: 'light-blue',
        className: 'text-xs h-[35px] ',
        isActive: status === null,
      },
      {
        label: 'Вы подписаны',
        value: 'unsubscribe',
        // variant: 'outlined',
        color: 'white',
        className: 'bg-white text-sm h-[35px] border-none',
        isActive:
          status === 'following' &&
          isAuthorized &&
          [eUserRoles.SCI_ADMIN, eUserRoles.USER].includes(role as eUserRoles) &&
          !isMe,
      },
      {
        label: 'Скачать PDF-файл',
        value: 'download',
        variant: 'outlined',
        color: 'white',
        className: 'text-sm',
        isActive: Boolean(file) && isAuthorized,
      },
      {
        label: 'Перейти к профилю',
        value: 'navigateToUser',
        variant: 'outlined',
        color: 'white',
        className: 'text-sm',
        isActive: true,
      },
      // {
      //   label: 'Написать сообщение',
      //   value: 'message',
      //   variant: 'outlined',
      //   color: 'white',
      //   className: 'border-sub-primary-100 bg-sub-primary-100 text-xs h-[35px]',
      // },
    ],
    [file, isAuthorized, status],
  );

  return (
    <div className="flexflex-col">
      <div
        className="flex flex-col cursor-pointer"
        // onClick={() => onNavigateToUser?.()}
      >
        <img
          className="w-[220px] h-[210px] bg-cover rounded-xl"
          src={author?.profile_picture ?? DEFAULT_AVATAR}
          alt="author"
        />
        <CustomTypography className="text-lg font-normal text-center m-[6px] justify-center flex">
          {author?.first_name} {author?.last_name}
        </CustomTypography>
      </div>
      {!isMyProfile && (
        <div className="flex flex-col gap-[7px]">
          {USER_CARD_BTNS.filter((item) => item.isActive).map(
            ({ value, label, className, isActive, ...rest }) => (
              <CustomButton
                {...rest}
                className={className}
                key={value}
                onClick={handleClickBtn(value)}
              >
                {label}
              </CustomButton>
            ),
          )}
        </div>
      )}
      <div className="flex justify-between mt-[7px]">
        {INFO_SUBSCRIBES.map(({ id, text, count }) => (
          <div
            className="flex"
            key={id}
          >
            <div>
              <div className="text-lg font-bold flex justify-center">{count}</div>
              <div className="text-[11px] text-gray-400">{text}</div>
            </div>
          </div>
        ))}
      </div>
      {isOpened && (
        <ModalUnsubscribe
          open={isOpened}
          onClose={closePopup}
          onUnSubscribe={unFollow}
        />
      )}
      {isOpenedUnAuthorized && (
        <ModalUnauthorized
          open={isOpenedUnAuthorized}
          onClose={closePopupUnAuthorized}
          onNavigate={(value) => onNavigate?.(value)}
        />
      )}
    </div>
  );
};
