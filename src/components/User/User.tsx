import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { color, variant } from '@material-tailwind/react/types/components/button';

import { useProfileInfo } from '@src/AuthProvider';
import { articleApi, useGetArticlesQuery } from '@src/redux/article/article';
import { eUserRoles } from '@src/redux/auth/auth';
import {
  useFollowUserMutation,
  useGetUserInfoQuery,
  useUnFollowUserMutation,
} from '@src/redux/profile/profile';
import { useAppDispatch } from '@src/redux/store';
import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';
// import { useGetFeedQuery } from '@src/redux/feed/feed';

import { useAuthorized } from '@hooks/useAuthorized';
import { usePopupControls } from '@hooks/usePopupControls';
import { useResizeHeight } from '@hooks/useResizeHeigth';
import { useUserRole } from '@hooks/useUserRole';

import { ArticleFeedListCard } from '@components/MainFeed/components/ArticleFeedListCard';
import { PopularAuthors } from '@components/PopularAuthors';
import { PopularPublications } from '@components/PopularPublications';
import { UserCard } from '@components/UserCard';
import { EmptyData } from '@components/_shared/EmptyData/EmptyData';
import { ModalUnauthorized } from '@components/_shared/ModalUnauthorized';
import { ModalUnsubscribe } from '@components/_shared/ModalUnsubscribe';
import { CustomSpinner } from '@components/_shared/Spinner';

export type CardBtnProps = {
  label: string;
  // TODO: Добавить Enums
  value:
    | 'edit'
    | 'subscriptions'
    | 'subscribe'
    | 'message'
    | 'download'
    | 'unsubscribe'
    | 'unauthorized';
  className?: string;
  variant?: variant;
  color?: color;
  isActive?: boolean;
};

export const User: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const profile = useProfileInfo();
  const isAuthorized = useAuthorized();
  const { role } = useUserRole();

  const { id } = useParams();
  const { height } = useResizeHeight();
  const {
    isOpened: isOpenedUnAuthorized,
    openPopup: openPopupUnAuthorized,
    closePopup: closePopupUnAuthorized,
  } = usePopupControls();
  const { isOpened, openPopup, closePopup } = usePopupControls();

  const isMyProfile = profile?.id === id;

  // Mutations
  const [followUser] = useFollowUserMutation();
  const [unFollowUser] = useUnFollowUserMutation();

  // Query
  const { data: user, isLoading, isSuccess } = useGetUserInfoQuery(id as string);
  const [params, setParams] = useState({
    feed_type: 'is_published',
    feed_contains: 'posts_and_articles',
    page: 1,
    size: 10,
  });

  const { data: articles } = useGetArticlesQuery(
    { ...params, user_id: user?.user_id },
    {
      skip: !isSuccess,
      refetchOnMountOrArgChange: isSuccess,
    },
  );

  const userCardBtns: CardBtnProps[] = useMemo(
    () => [
      {
        label: 'Подписаться',
        value: 'subscribe',
        variant: 'filled',
        color: 'light-blue',
        className: 'text-xs h-[35px]',
        isActive:
          user?.status === 'not_following' &&
          !isMyProfile &&
          isAuthorized &&
          [eUserRoles.SCI_ADMIN, eUserRoles.USER].includes(role as eUserRoles),
      },
      {
        label: 'Подписаться',
        value: 'unauthorized',
        variant: 'filled',
        color: 'light-blue',
        className: 'text-xs h-[35px]',
        isActive: user?.status === null,
      },
      {
        label: 'Вы подписаны',
        value: 'unsubscribe',
        // variant: 'outlined',
        color: 'white',
        className: 'bg-white text-sm h-[35px] border-none',
        isActive:
          user?.status === 'following' &&
          isAuthorized &&
          !isMyProfile &&
          [eUserRoles.SCI_ADMIN, eUserRoles.USER].includes(role as eUserRoles),
      },
      {
        label: 'Редактировать',
        value: 'edit',
        isActive: isMyProfile,
      },
      // {
      //   label: 'Написать сообщение',
      //   value: 'message',
      //   variant: 'outlined',
      //   color: 'white',
      //   className: 'border-sub-primary-100 bg-sub-primary-100 text-xs h-[35px]',
      // },
    ],
    [user, isAuthorized, isMyProfile],
  );

  // TODO: переделать и убрать resetApiState
  useEffect(() => {
    if (isSuccess) {
      setParams({ ...params, page: 1 });
      dispatch(articleApi.util.resetApiState());
    }
  }, [user?.user_id, isSuccess]);

  const onClickBtn = async (value: string) => {
    switch (value) {
      case 'edit':
        navigate(`/${ScreenRoute.PROFILE_EDIT}`);
        break;

      case 'subscriptions':
        navigate(`/${ScreenRoute.SUBSCRIPTIONS}`);
        break;
      case 'subscribe':
        await followUser({ user_to_follow: user?.user_id, current_profile: profile?.id });
        break;
      case 'unsubscribe':
        openPopup();
        break;
      case 'message':
        navigate(`/${ScreenRoute.SUBSCRIPTIONS}`);
        break;
      case 'unauthorized':
        openPopupUnAuthorized();
        break;
      default:
        return;
    }
  };

  const onChangePage = () => {
    setParams({
      ...params,
      page: params.page + 1,
    });
  };

  const onNavigate = (value: string) => {
    switch (value) {
      case 'login':
        return navigate(`/${MainRoute.AUTH}/${ScreenRoute.LOGIN}`);
      case 'registration':
        return navigate(`/${MainRoute.AUTH}/${ScreenRoute.REGISTRATION}`);
      default:
        break;
    }
  };

  return (
    <div className="flex gap">
      {/* TODO: добавить скролл */}
      <div
        className="overflow-y-auto pr-[10px] flex flex-col gap-[15px] w-full"
        style={{ height: `${height - 80}px` }}
      >
        {user && (
          <UserCard
            cardBtn={userCardBtns}
            onClickBtn={onClickBtn}
            user={user}
          />
        )}
        <div className="flex gap-[10px] flex-col">
          {isLoading ? (
            <div className="w-full flex justify-center items-center">
              <CustomSpinner
                className="flex justify-center w-[80px] h-[80px] text-sub-primary-100"
                color="blue"
              />
            </div>
          ) : articles?.items && articles?.items?.length > 0 ? (
            <ArticleFeedListCard
              data={articles?.items ?? []}
              pages={articles.pages}
              page={params?.page}
              onChangePage={onChangePage}
            />
          ) : (
            <EmptyData />
          )}
        </div>
      </div>
      {isAuthorized && [eUserRoles.SCI_ADMIN, eUserRoles.USER].includes(role as eUserRoles) && (
        <div className="ml-[10px] flex flex-col gap-[15px]">
          <PopularAuthors user={profile?.user_id} />
          <PopularPublications user={profile?.user_id} />
        </div>
      )}

      {isOpened && (
        <ModalUnsubscribe
          open={isOpened}
          onClose={closePopup}
          onUnSubscribe={() => {
            unFollowUser({ user_to_unfollow: user?.user_id, current_profile: profile?.id });
            closePopup();
          }}
        />
      )}
      {isOpenedUnAuthorized && (
        <ModalUnauthorized
          open={isOpenedUnAuthorized}
          onClose={closePopupUnAuthorized}
          onNavigate={onNavigate}
        />
      )}
    </div>
  );
};
