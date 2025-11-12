import { createApi } from '@reduxjs/toolkit/query/react';
import { UUID } from '@utils/common';

import { getBaseQuery } from '../utils';

export const notifyApi = createApi({
  reducerPath: 'notifyRTK',
  baseQuery: getBaseQuery('/api/v1'),
  endpoints: (builder) => ({
    notifications: builder.query<INotifyResponse, undefined>({
      query: (page) => ({
        url: 'notify',
        params: { page },
      }),
    }),
  }),
});

export type INotifyResponseItem = {
  notify_type: number;
  name: string;
  description: string;
  related_id: UUID;
  created_at: string;
};

export type INotifyResponse = {
  notifications: INotifyResponseItem[];
};

export const { useNotificationsQuery, util: utilNotifications } = notifyApi;
