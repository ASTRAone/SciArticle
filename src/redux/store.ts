import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

import { configureStore } from '@reduxjs/toolkit';

import authReducer from './auth/auth.slice';
import publicationSlice from './publication/publication.slice';

import { articleApi } from './article/article';
import { authApi } from './auth/auth';
import { notifyApi } from './notify/notify';
import { profileApi } from './profile/profile';
import { publicationApi } from './publication/publication';
import { trendsApi } from './trends/trends';

const store = configureStore({
  reducer: {
    auth: authReducer,
    publicationSlice: publicationSlice,
    [authApi.reducerPath]: authApi.reducer,
    [articleApi.reducerPath]: articleApi.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
    [publicationApi.reducerPath]: publicationApi.reducer,
    [trendsApi.reducerPath]: trendsApi.reducer,
    [notifyApi.reducerPath]: notifyApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      authApi.middleware,
      articleApi.middleware,
      profileApi.middleware,
      publicationApi.middleware,
      trendsApi.middleware,
      notifyApi.middleware,
    ]),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatch = () => useDispatch<AppDispatch>();

export default store;
