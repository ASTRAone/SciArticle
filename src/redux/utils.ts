import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query';

import { authApi } from './auth/auth';
import { RootState } from './store';

export const langCode: Record<string, string> = {
  ru: 'ru-RU,ru;',
  en: 'en-EN,en;',
};

export const getBaseQuery = (
  url: string,
): BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> => {
  const baseQuery = fetchBaseQuery({
    baseUrl: url,
    prepareHeaders: async (headers, { getState }) => {
      const token = (getState() as RootState).auth.access_token;
      const refresh_token = (getState() as RootState).auth.refresh_token;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
        headers.set('token', token);
      }
      if (refresh_token) {
        headers.set('refresh-token', refresh_token);
      }
      const lang = localStorage.getItem('lang') ?? 'ru';
      headers.set('Lang', lang);
      headers.set('Accept-Language', langCode[lang]);
      headers.set('Access-Control-Allow-Origin', '*');
      headers.set('Access-Control-Allow-Headers', '*');
      return headers;
    },
  });

  const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
    args,
    api,
    extraOptions,
  ) => {
    let result = await baseQuery(args, api, extraOptions);

    if (result.error && result.error.status === 403) {
      await api.dispatch(authApi.endpoints.refresh.initiate());
      result = await baseQuery(args, api, extraOptions);
    }
    return result;
  };

  return baseQueryWithReauth;
};
