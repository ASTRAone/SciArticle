import { FetchBaseQueryError, createApi } from '@reduxjs/toolkit/query/react';

import { RootState } from '../store';
import { getBaseQuery } from '../utils';

export const authApi = createApi({
  reducerPath: 'authRTK',
  baseQuery: getBaseQuery('/api/v1/auth'),
  endpoints: (builder) => ({
    login: builder.mutation<IAuthResponse, IAuthPayload>({
      queryFn: async (_arg, _queryApi, _extraOptions, fetchWithBQ) => {
        const token: string | null = (_queryApi.getState() as RootState).auth.access_token;
        const result = await fetchWithBQ({
          url: 'login',
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: _arg,
        });
        if (result.error) {
          return { error: result.error as FetchBaseQueryError };
        }
        const resultData = result.data as IAuthResponse;
        return {
          data: {
            access_token: resultData.access_token,
            refresh_token: resultData.refresh_token,
            role: resultData.role,
          } as IAuthResponse,
        };
      },
    }),

    refresh: builder.mutation<IAuthResponse, void>({
      queryFn: async (_arg, _queryApi, _extraOptions, fetchWithBQ) => {
        const refreshToken: string | null = (_queryApi.getState() as RootState).auth.refresh_token;
        const result = await fetchWithBQ({
          url: 'refresh',
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            token: `Bearer ${refreshToken}`,
          },
          body: _arg,
        });
        if (result.error) {
          return { error: result.error as FetchBaseQueryError };
        }
        const resultData = result.data as IAuthResponse;
        return {
          data: {
            access_token: resultData.access_token,
            refresh_token: resultData.refresh_token,
            role: resultData.role,
          } as IAuthResponse,
        };
      },
    }),

    verification: builder.mutation<string, IVerificationPayload>({
      query: (body) => ({
        url: 'verify',
        method: 'POST',
        body: {
          email: body.email,
        },
        headers: {
          token: body.token,
        },
      }),
    }),

    resendVerification: builder.mutation<string, IVerificationPayload>({
      query: (body) => ({
        url: 'resend-verification',
        method: 'POST',
        body: {
          email: body.email,
        },
      }),
    }),

    registration: builder.mutation<void, IRegistrationPayload>({
      query: (body) => ({
        url: 'register',
        method: 'POST',
        body,
      }),
    }),
    passwordRecoveryEmail: builder.mutation<string, IEmailPayload>({
      query: (body) => ({
        url: 'forgot-password',
        method: 'POST',
        body,
      }),
    }),

    passwordReset: builder.mutation<unknown, IPasswordResetPayload>({
      query: (body) => ({
        url: 'change-password',
        method: 'PATCH',
        body,
      }),
    }),
  }),
});

export enum eUserRoles {
  SCI_ADMIN = 'sciadmin',
  USER = 'user',
  BANNED = 'banned',
  UNVERIFIDED_USER = 'unverified_user',
}

export type IAuthResponse = {
  access_token: string;
  refresh_token: string;
  role: eUserRoles;
};

export type IAuthPayload = {
  username: string;
  password: string;
};

export type IVerificationPayload = {
  email: string;
  token?: string;
  password?: string;
};

export type IRegistrationPayload = {
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  password: string;
  confirm_password: string;
};

export type IEmailPayload = {
  email: string;
};

export type IPasswordRecoveryResponse = {
  id: string;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  is_active: boolean;
  phone: string;
  is_verified: boolean;
};

export type IPasswordResetResponse = {
  username: string;
  first_name: string;
  last_name: string;
  id: string;
  email: string;
  is_active: boolean;
  is_superuser: boolean;
  is_verified: boolean;
  phone: string;
  is_online: boolean;
  hashed_password: string;
};

export type IPasswordResetPayload = {
  old_password: string;
  new_password: string;
  confirm_new_password: string;
};

export const {
  useLoginMutation,
  useVerificationMutation,
  useRegistrationMutation,
  usePasswordRecoveryEmailMutation,
  usePasswordResetMutation,
  useResendVerificationMutation,
} = authApi;
