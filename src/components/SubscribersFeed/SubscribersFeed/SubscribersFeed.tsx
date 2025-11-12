import React, { useLayoutEffect, useState } from 'react';

import { useProfileInfo } from '@src/AuthProvider';
import { useAppDispatch, useAppSelector } from '@src/redux/store';
// import { subscribersApi, useGetSubscribersQuery } from '@src/redux/subscribers/subscribers';

import { useAuthorized } from '@hooks/useAuthorized';
import { useDebounce } from '@hooks/useDebounce';

import { PopularAuthors } from '@components/PopularAuthors';
import { PopularPublications } from '@components/PopularPublications';
import { EmptyData } from '@components/_shared/EmptyData/EmptyData';
import { IconTypes } from '@components/_shared/Icon/IconsDictionary';

import { useGetArticlesQuery } from '@src/redux/article/article';
import { VariantPublication } from '../components/ModalCreatePublication';
import { ArticleFeedListCard } from './components/ArticleFeedListCard';

export type DataDialog = {
  label: string;
  iconType: IconTypes;
  value: VariantPublication;
};

export const SubscribersFeed: React.FC = () => {
  const dispatch = useAppDispatch();
  const profile = useProfileInfo();
  const isAuthorized = useAuthorized();

  const { searchText } = useAppSelector((store) => store.publicationSlice);
  const valueDebounce = useDebounce(searchText, 500);

  const [params, setParams] = useState({
    feed_type: 'is_following',
    feed_contains: 'posts_and_articles',
    page: 1,
    search_query: valueDebounce,
    user_id: profile?.user_id,
    size: 15,
  });

  // Query
  // const { data: articles } = useGetFeedQuery(params, {
  //   refetchOnMountOrArgChange: true,
  // });

  const { data: articles } = useGetArticlesQuery(params, { refetchOnMountOrArgChange: true });

  useLayoutEffect(() => {
    setParams({
      ...params,
      page: 1,
      search_query: valueDebounce,
    });
    // dispatch(subscribersApi.util.resetApiState());
  }, [valueDebounce]);

  const onChangePage = (page: number) => {
    setParams({
      ...params,
      page,
    });
  };

  return (
    <>
      <div>
        <div className="flex gap-[15px] mt-[10px]">
          {articles?.items && articles?.items?.length > 0 ? (
            <ArticleFeedListCard
              data={articles?.items ?? []}
              pages={articles.pages}
              page={params.page}
              onChangePage={onChangePage}
            />
          ) : (
            <EmptyData />
          )}
          {isAuthorized && (
            <div className="flex flex-col gap-[15px] mt-[10px]">
              <PopularAuthors user={profile?.user_id} />
              <PopularPublications user={profile?.user_id} />
            </div>
          )}
        </div>
      </div>
    </>
  );
};
