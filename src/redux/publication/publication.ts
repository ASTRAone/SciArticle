import { createApi } from '@reduxjs/toolkit/query/react';
import { UUID } from '@utils/common';

import { getBaseQuery } from '../utils';

export const publicationApi = createApi({
  reducerPath: 'publicationRTK',
  baseQuery: getBaseQuery('/api/v1/'),
  endpoints: (builder) => ({
    getTematics: builder.query<Tematic[], undefined>({
      query: () => ({
        // TODO: используется / только тут
        url: 'publication/topic/',
      }),
    }),
    postTextToAi: builder.query<AiResponse, Message>({
      query: (body) => {
        const { user_id, message } = body;

        return {
          url: `ai/abstract/${user_id}`,
          method: 'POST',
          body: {
            message,
          },
        };
      },
    }),
    getTextFromAi: builder.query<AiResponse, string | undefined>({
      query: (user_id) => {
        return {
          url: `ai/abstract/${user_id}`,
          method: 'GET',
        };
      },
    }),
  }),
});

export type TematicParams = {
  page: number;
  size: number;
};

export type Tematic = {
  id: UUID;
  created_at: string;
  updated_at: string | null;
  name: string;
  description: string;
  code: string;
};

export type Message = {
  user_id: UUID | undefined;
  message: string;
};

export type AiResponse = {
  task_status: string;
  result: string;
};

export const { useGetTematicsQuery, useLazyPostTextToAiQuery, useLazyGetTextFromAiQuery } =
  publicationApi;
