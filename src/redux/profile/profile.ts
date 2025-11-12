import { createApi } from '@reduxjs/toolkit/query/react';

import { IFollowUser, IProfileResponse, IUnFollowUser } from '@src/types/ProfileInfo';

import { utilArticleApi } from '../article/article';
import { getBaseQuery } from '../utils';

export const profileApi = createApi({
  reducerPath: 'profileRTK',
  baseQuery: getBaseQuery('/api/v1/profile'),
  tagTypes: ['profile', 'user'],
  endpoints: (builder) => ({
    profileInfo: builder.query<IProfileResponse, undefined>({
      query: () => ({
        url: 'me',
      }),
      providesTags: ['profile'],
    }),
    updateProfile: builder.mutation<void, FormData>({
      query: (body) => ({
        url: 'me',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['profile'],
    }),
    getUserInfo: builder.query<IProfileResponse, string>({
      query: (id) => {
        return {
          url: id,
          method: 'GET',
        };
      },
      providesTags: ['user'],
    }),

    followUser: builder.mutation<unknown, IFollowUser>({
      query: (data) => {
        const { ...params } = data;

        return {
          url: 'me/follow',
          method: 'POST',
          params,
        };
      },
      async onQueryStarted({ user_to_follow }, { dispatch, queryFulfilled }) {
        const followUserResult = dispatch(
          utilArticleApi.updateQueryData('getArticles', undefined, (draft) => {
            draft.items.map((item) => {
              if (item.user_id === user_to_follow) {
                item.author.status = 'following';
                item.author.followers_count++;
              }
            });
          }),
        );
        try {
          queryFulfilled;
          dispatch(utilArticleApi.invalidateTags(['articles']));
        } catch {
          followUserResult.undo();
        }
      },
      invalidatesTags: ['user'],
    }),

    unFollowUser: builder.mutation<unknown, IUnFollowUser>({
      query: (data) => {
        const { ...params } = data;

        return {
          url: 'me/unfollow',
          method: 'POST',
          params,
        };
      },
      async onQueryStarted({ user_to_unfollow }, { dispatch, queryFulfilled }) {
        const unFollowUserResult = dispatch(
          utilArticleApi.updateQueryData('getArticles', undefined, (draft) => {
            draft.items.map((item) => {
              if (item.user_id === user_to_unfollow) {
                item.author.status = 'not_following';
                item.author.followers_count--;
              }
            });
          }),
        );
        try {
          queryFulfilled;
          dispatch(utilArticleApi.invalidateTags(['articles']));
        } catch {
          unFollowUserResult.undo();
        }
      },
      invalidatesTags: ['user'],
    }),
  }),
});

export const {
  useProfileInfoQuery,
  useUpdateProfileMutation,
  useGetUserInfoQuery,
  useFollowUserMutation,
  useUnFollowUserMutation,
  util: utilsProfileApi,
} = profileApi;
