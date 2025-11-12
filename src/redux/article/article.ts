import { createApi } from '@reduxjs/toolkit/query/react';

import {
  ArchiveFeedParams,
  DoiParams,
  FeedParams,
  IArticleCardDTO,
  IArticleCardPayload,
  IArticleCardResponse,
  IDoiResponse,
  IFeedResponse,
} from '@src/types/Feed';

import { getBaseQuery } from '../utils';

export const articleApi = createApi({
  reducerPath: 'articleRTK',
  baseQuery: getBaseQuery('/api/v1/'),
  tagTypes: ['articles', 'article'],
  endpoints: (builder) => ({
    getArticles: builder.query<IFeedResponse, FeedParams | undefined>({
      query: (data) => {
        const { ...params } = data;

        return {
          url: 'feed/',
          method: 'GET',
          params,
        };
      },
      providesTags: ['articles'],
    }),

    getArticle: builder.query<IArticleCardDTO, IArticleCardPayload>({
      query: (params) => {
        return {
          url: `publication/${params.publication_id}`,
          method: 'GET',
        };
      },
      providesTags: ['article'],
    }),

    createArticle: builder.mutation<void, FormData>({
      query: (body) => ({
        url: 'publication/create',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['articles'],
    }),

    getMetaDoi: builder.query<IDoiResponse, DoiParams>({
      query: (data) => {
        const { ...params } = data;
        return {
          url: 'publication/meta/doi/',
          method: 'GET',
          params,
        };
      },
    }),

    downloadFile: builder.query<any, string>({
      query: (doi) => ({
        url: `publication/pdf/doi/?doi=${doi}`,
        headers: {
          responseType: 'arraybuffer',
        },
        cache: 'no-cache',
        responseHandler: (response) => response.blob(),
      }),
      transformResponse: async (response: Blob | void, meta: any) => {
        if (response instanceof Blob) {
          const { response: metaResponse } = meta;
          const filename = metaResponse.headers.get('content-disposition').split('filename=')[1];
          const contentType = metaResponse.headers.get('Content-Type');
          const file = new File([response], filename, { type: contentType });
          return file;
        }
      },
    }),

    favorite: builder.mutation<IArticleCardResponse, string | undefined>({
      query: (id) => {
        return {
          url: `publication/${id}/favorite`,
          method: 'PATCH',
        };
      },
      invalidatesTags: ['article', 'articles'],
    }),

    unfavorite: builder.mutation<IArticleCardResponse, string | undefined>({
      query: (id) => {
        return {
          url: `publication/${id}/unfavorite`,
          method: 'PATCH',
        };
      },
      invalidatesTags: ['article', 'articles'],
    }),

    likedPublication: builder.mutation<void, string>({
      query: (publication_id) => ({
        url: `publication/${publication_id}/like`,
        method: 'PATCH',
      }),
      invalidatesTags: ['article', 'articles'],
    }),

    dislikedPublication: builder.mutation<void, string>({
      query: (publication_id) => ({
        url: `publication/${publication_id}/dislike`,
        method: 'PATCH',
      }),
      invalidatesTags: ['article', 'articles'],
    }),

    archivePublication: builder.mutation<IFeedResponse, ArchiveFeedParams>({
      query: ({ publication_id }) => {
        return {
          url: `publication/${publication_id}/update_archive`,
          method: 'PATCH',
          params: {
            value: true,
          },
        };
      },
      invalidatesTags: ['articles'],
    }),

    unArchivePublication: builder.mutation<IFeedResponse, ArchiveFeedParams>({
      query: ({ publication_id }) => {
        return {
          url: `publication/${publication_id}/update_archive`,
          method: 'PATCH',
          params: {
            value: false,
          },
        };
      },
      invalidatesTags: ['articles'],
    }),
  }),
});

export const {
  useCreateArticleMutation,
  useGetArticleQuery,
  useLazyGetMetaDoiQuery,
  useLikedPublicationMutation,
  useDislikedPublicationMutation,
  useLazyDownloadFileQuery,
  useFavoriteMutation,
  useUnfavoriteMutation,
  useGetArticlesQuery,
  useArchivePublicationMutation,
  useUnArchivePublicationMutation,
  util: utilArticleApi,
} = articleApi;
