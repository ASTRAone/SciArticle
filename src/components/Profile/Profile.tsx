import React, { useCallback, useLayoutEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { color, variant } from '@material-tailwind/react/types/components/button';
import { BUTTONS_FILTERS_MY_PAGE, TypeListArticle } from '@utils/constants';

import { useProfileInfo } from '@src/AuthProvider';
import { eUserRoles } from '@src/redux/auth/auth';
import { useAppSelector } from '@src/redux/store';
import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { useAuthorized } from '@hooks/useAuthorized';
import { useDebounce } from '@hooks/useDebounce';
import { useResizeHeight } from '@hooks/useResizeHeigth';
import { useUserRole } from '@hooks/useUserRole';

import { PopularAuthors } from '@components/PopularAuthors';
import { PopularPublications } from '@components/PopularPublications';
import { ProfileCard } from '@components/ProfileCard';
import { EmptyData } from '@components/_shared/EmptyData/EmptyData';
import { FiltersBtn } from '@components/_shared/FiltersBtn';
import { CustomSpinner } from '@components/_shared/Spinner';

import { useGetArticlesQuery } from '@src/redux/article/article';
import { ProfileCardList } from './components/CardList';

export type CardBtnProps = {
  label: string;
  // TODO: сделать enums
  value:
    | 'edit'
    | 'subscriptions'
    | 'subscribe'
    | 'message'
    | 'download'
    | 'navigateToUser'
    | 'unauthorized'
    | 'unsubscribe';
  className?: string;
  variant?: variant;
  color?: color;
  isActive?: boolean;
};

const profileCardBtns: CardBtnProps[] = [
  {
    label: 'Редактировать',
    value: 'edit',
  },
  // {
  //   label: 'Мои подписки',
  //   value: 'subscriptions',
  // },
];

// const userCardBtns: CardBtnProps[] = [
//   {
//     label: 'Подписаться',
//     value: 'subscribe',
//     variant: 'filled',
//     color: 'light-blue',
//     className: 'text-xs h-[35px] ',
//   },
//   {
//     label: 'Написать сообщение',
//     value: 'message',
//     variant: 'outlined',
//     color: 'white',
//     className: 'border-sub-primary-100 bg-sub-primary-100 text-xs h-[35px]',
//   },
// ];

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const profile = useProfileInfo();
  const { height } = useResizeHeight();
  const isAuthorized = useAuthorized();
  const { role } = useUserRole();
  const { id: profile_id } = useParams();

  const [activeFilterBtn, setActiveFilterBtn] = useState<TypeListArticle>(
    BUTTONS_FILTERS_MY_PAGE[0].value,
  );

  const { searchText } = useAppSelector((store) => store.publicationSlice);
  const valueDebounce = useDebounce(searchText, 500);

  const onClickBtn = useCallback((value: string) => {
    switch (value) {
      case 'edit':
        navigate(`/${ScreenRoute.PROFILE_EDIT}`);
        break;

      case 'subscriptions':
        navigate(`/${ScreenRoute.SUBSCRIPTIONS}`);
        break;
      case 'subscribe':
        navigate(`/${ScreenRoute.PROFILE_EDIT}`);
        break;

      case 'message':
        navigate(`/${ScreenRoute.SUBSCRIPTIONS}`);
        break;
      default:
        return;
    }
  }, []);

  const [params, setParams] = useState({
    feed_type: BUTTONS_FILTERS_MY_PAGE[0].value,
    feed_contains: 'posts_and_articles',
    user_id: profile_id,
    search_query: valueDebounce,
    page: 1,
    size: 15,
  });

  const { data: articles, isLoading } = useGetArticlesQuery(params, {
    skip: !profile?.user_id,
    refetchOnMountOrArgChange: true,
  });

  useLayoutEffect(() => {
    setParams({
      ...params,
      page: 1,
      search_query: valueDebounce,
    });
  }, [valueDebounce]);

  const onChangeFilterButtons = (type: TypeListArticle) => {
    setParams({
      ...params,
      page: 1,
      feed_type: type,
    });
    setActiveFilterBtn(type);
  };

  const onChangePage = (page: number) => {
    setParams({
      ...params,
      page: page,
    });
  };

  console.log('article', articles);

  return (
    <div className="flex gap">
      <div
        className="overflow-y-auto pr-[10px] flex flex-col gap-[15px] w-full"
        style={{ height: `${height - 80}px` }}
      >
        <ProfileCard
          cardBtn={profileCardBtns} // временное решение, пока работаем над своим профилем
          onClickBtn={onClickBtn}
        />
        <div className="flex gap-[10px] flex-col">
          <FiltersBtn
            data={BUTTONS_FILTERS_MY_PAGE}
            onChange={onChangeFilterButtons}
            activeFilter={activeFilterBtn}
          />
          {isLoading ? (
            <div className="w-full flex justify-center items-center">
              <CustomSpinner
                className="flex justify-center w-[80px] h-[80px] text-sub-primary-100"
                color="blue"
              />
            </div>
          ) : articles?.items && articles?.items?.length > 0 ? (
            <ProfileCardList
              data={articles?.items ?? []}
              page={params.page}
              pages={articles.pages}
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
    </div>
  );
};
