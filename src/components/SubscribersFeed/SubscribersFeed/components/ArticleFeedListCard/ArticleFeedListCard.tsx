import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Virtuoso } from 'react-virtuoso';

import { useProfileInfo } from '@src/AuthProvider';
import { CustomDataResponse, CustomResponse } from '@src/types/Error';
import { IFeed } from '@src/types/Feed';
import { ScreenRoute } from '@src/types/Screen.routes.enum';
// import {
//   useFavoriteMutation,
//   useUnfavoriteMutation,
//   useUnFollowUserMutation,
// } from '@src/redux/subscribers/subscribers';

import { useResizeHeight } from '@hooks/useResizeHeigth';
import { useToast } from '@hooks/useToast';

import { CardPublication } from '@components/CardPublication';
import { Pagination } from '@components/_shared/Pagination/Pagination';
import { useFavoriteMutation, useUnfavoriteMutation } from '@src/redux/article/article';
import { useUnFollowUserMutation } from '@src/redux/profile/profile';

type Props = {
  data: IFeed[];
  pages: number;
  page: number;
  onChangePage: (page: number) => void;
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
  const virtuoso = useRef(null);

  // Mutations
  // const [followUser] = useFollowUserMutation();
  const [unFollowUser] = useUnFollowUserMutation();
  const [postFavorite] = useFavoriteMutation();
  const [postUnFavorite] = useUnfavoriteMutation();

  useEffect(() => {
    if (virtuoso && virtuoso?.current) {
      virtuoso?.current?.scrollToIndex({
        align: 'start',
        behavior: 'instant',
      });
    }
  }, [page]);

  const onNavigate = (id: string) => {
    navigate(`/${ScreenRoute.PUBLICATION}/${id}`);
  };

  const onNavigateToUser = (id: string) => {
    navigate(`/${ScreenRoute.USER}/${id}`);
  };

  // TODO: скорее всего, мемоизировать, посмотреть на оптимизацию и перерендер, возможно, уже решено кешированием
  // const onFollowUser = async (
  //   e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  //   idProfile: string,
  // ) => {
  //   e.stopPropagation();
  //   if (idProfile) {
  //     const res = (await followUser({
  //       user_to_follow: idProfile,
  //       current_profile: profile?.id,
  //     })) as CustomResponse;

  //     if (res?.data) {
  //       return;
  //     } else {
  //       toast.error({
  //         text: 'Произошла ошибка при подписке на пользователя',
  //       });
  //     }
  //   }
  // };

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

  const onUnFavorite = async (id: string) => {
    const resFav = (await postUnFavorite(id)) as CustomDataResponse;
    if (resFav.data.id) {
      toast.successCancel({
        text: 'Публикация удалена из избранного',
      });
    } else {
      toast.error({
        text: 'Ошибка при удалении публикации в избранное',
      });
    }
  };

  const onFavorite = async (id: string) => {
    const resFav = (await postFavorite(id)) as CustomDataResponse;
    if (resFav.data.id) {
      toast.success({
        text: 'Публикация добавлена в избранное',
      });
    } else {
      toast.error({
        text: 'Ошибка при удалении публикации в избранное',
      });
    }
  };

  const renderPagination = () => (
    <div className="flex justify-center items-center pb-[30px]">
      <Pagination
        page={page}
        pages={pages}
        onChangePage={onChangePage}
      />
    </div>
  );

  return (
    <div
      className="overflow-y-auto pr-[10px] flex flex-col gap-[15px] w-full"
      style={{ height: `${height - 140}px` }}
    >
      <Virtuoso
        data={data}
        ref={virtuoso}
        components={{ Footer: renderPagination }}
        itemContent={(index, card) => {
          return (
            <div className="mr-[10px] mb-[15px]">
              <CardPublication
                key={index}
                data={card}
                onNavigateToPublication={onNavigate}
                onNavigateToUser={onNavigateToUser}
                onUnFollowUser={onUnFollowUser}
                onFavorite={onFavorite}
                onUnFavorite={onUnFavorite}
              />
            </div>
          );
        }}
      />
    </div>
  );
};
