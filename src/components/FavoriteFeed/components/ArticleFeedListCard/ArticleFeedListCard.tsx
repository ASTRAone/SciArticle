import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Virtuoso } from 'react-virtuoso';

import { ScreenRoute } from '@src/types/Screen.routes.enum';
import { useProfileInfo } from '@src/AuthProvider';
import { useFollowUserMutation, useUnFollowUserMutation } from '@src/redux/profile/profile';
import { CustomResponse } from '@src/types/Error';
import { IFeed } from '@src/types/Feed';

import { useResizeHeight } from '@hooks/useResizeHeigth';
import { useToast } from '@hooks/useToast';

import { CardPublication } from '@components/CardPublication';
import { FooterLoad } from '@components/_shared/FooterLoad';

type Props = {
  data: IFeed[];
  pages: number;
  page: number;
  onChangePage: () => void;
};

export const ArticleFeedListCard: React.FC<Props> = ({
  data,
  pages = 0,
  page = 0,
  onChangePage,
}) => {
  const navigate = useNavigate();
  const { height } = useResizeHeight();
  const profile = useProfileInfo();
  const toast = useToast();

  // Mutations
  const [followUser] = useFollowUserMutation();
  const [unFollowUser] = useUnFollowUserMutation();

  const onNavigate = (id: string) => {
    navigate(`/${ScreenRoute.PUBLICATION}/${id}`);
  };

  const onNavigateToUser = (id: string) => {
    navigate(`/${ScreenRoute.USER}/${id}`);
  };

  // TODO: скорее всего, мемоизировать, посмотреть на оптимизацию и перерендер, возможно, уже решено кешированием
  const onFollowUser = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    idProfile: string,
  ) => {
    e.stopPropagation();
    if (idProfile) {
      const res = (await followUser({
        user_to_follow: idProfile,
        current_profile: profile?.id,
      })) as CustomResponse;

      if (res?.data) {
        return;
      } else {
        toast.error({
          text: 'Произошла ошибка при подписке на пользователя',
        });
      }
    }
  };

  const onUnFollowUser = async (idProfile: string) => {
    if (idProfile) {
      const res = (await unFollowUser({
        user_to_unfollow: idProfile,
        current_profile: profile?.id,
      })) as CustomResponse;

      if (res?.data) {
        return;
      } else {
        toast.error({
          text: 'Произошла ошибка при отписке от пользователя',
        });
      }
    }
  };

  return (
    <div
      className="overflow-y-auto pr-[10px] flex flex-col gap-[15px] w-full"
      style={{ height: `${height - 140}px` }}
    >
      <Virtuoso
        data={data}
        endReached={onChangePage}
        components={page >= pages ? {} : { Footer: FooterLoad }}
        itemContent={(index, card) => {
          return (
            <div className="mr-[10px] mb-[15px]">
              <CardPublication
                key={index}
                data={card}
                onNavigateToPublication={onNavigate}
                onNavigateToUser={onNavigateToUser}
                onFollowUser={onFollowUser}
                onUnFollowUser={onUnFollowUser}
              />
            </div>
          );
        }}
      />
    </div>
  );
};
