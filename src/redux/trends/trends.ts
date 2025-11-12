import { createApi } from '@reduxjs/toolkit/query/react';

import { IFeed } from '@src/types/Feed';
import { getBaseQuery } from '../utils';

export const trendsApi = createApi({
  reducerPath: 'trendsRTK',
  baseQuery: getBaseQuery('/api/v1/'),
  endpoints: (builder) => ({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getTrends: builder.query<IFeedResponse, ArticleParams>({
      query: (data) => {
        const { ...params } = data;
        return {
          url: 'feed/',
          method: 'GET',
          params,
        };
      },
    }),
    getRecommendUsers: builder.query<RecommendAuthors[], { user_id: string | undefined }>({
      query: (data) => {
        const { ...params } = data;

        return {
          url: `feed/recommended_authors_for_user`,
          method: 'GET',
          params,
        };
      },
    }),
  }),
});

export type IFeedResponse = {
  items: IFeed[];
  total: number;
  page: number;
  size: number;
  pages: number;
};

export type RecommendAuthors = {
  username: string;
  first_name: string;
  last_name: string;
  status: string;
  profile: {
    id: string;
    profile_picture: string;
  };
};

export type ArticleParams = {
  page?: number;
  size?: number;
  feed_type?: string | number;
  feed_contains?: string;
  user_id?: string;
  search_query?: string;
};

export const { useGetTrendsQuery, useGetRecommendUsersQuery } = trendsApi;
