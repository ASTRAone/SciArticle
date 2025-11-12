import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { MenuTypes } from '@components/CardPublication/CardPublication';
import { DataDialog } from '@components/MainFeed/MainFeed';
import { NavBarPopupItemProps } from '@components/NavBarPopup/components/NavBarPopupItem';
import { Data } from '@components/_shared/Menu';
import { SelectOption } from '@components/_shared/Select';

import { ButtonFilter } from './common';
import { UserModelEnum } from './enums';

export const CARD_MENU_OPTIONS_ARTICLE: Data[] = [
  {
    label: 'Сохранить',
    value: MenuTypes.FAVORITE,
    iconType: 'bookmark',
  },
  {
    label: 'Удалить из избранного',
    value: MenuTypes.UN_FAVORITE,
    iconType: 'unfavorite',
  },
  {
    label: 'Отписаться',
    value: MenuTypes.UN_SUBSCRIBE,
    iconType: 'crossed-message',
  },
  // {
  //   label: 'Скрыть публикации',
  //   value: 'hide',
  //   iconType: 'crossed-circle',
  // },
  // {
  //   label: 'Пожаловаться',
  //   value: 'complain',
  //   iconType: 'warning',
  // },
];

export const CARD_MENU_OPTIONS_MY_PAGE: Data[] = [
  {
    label: 'Архивировать',
    value: 'archive',
    iconType: 'archive',
  },
  {
    label: 'Открепить',
    value: 'unpin',
    iconType: 'unpin',
  },
];

export const ADMIN_MENU_OPTIONS_SUPPORTS: Data[] = [
  {
    label: 'Восстановить',
    value: 'restore',
    iconType: 'camera',
  },
  {
    label: 'Удалить',
    value: 'delete',
    iconType: 'dislike',
  },
];

export const CONTENT_POPUP: NavBarPopupItemProps[] = [
  {
    iconType: 'default-profile',
    label: 'Редактировать',
    value: 'edit',
  },
  {
    iconType: 'setting',
    label: 'Настройки профиля',
    value: 'setting',
  },
  {
    iconType: 'out',
    label: 'Выйти',
    value: 'out',
  },
];

export const DATA_DIALOG: DataDialog[] = [
  {
    label: 'Статья',
    iconType: 'article',
    value: 'article',
  },
  {
    label: 'Пост',
    iconType: 'document-post',
    value: 'post',
  },
];

export const OPTIONS_FILTER: SelectOption[] = [
  {
    id: '1',
    value: 'posts_and_articles',
    content: 'Публикации',
  },
  {
    id: '2',
    value: 'only_articles',
    content: 'Статья',
  },
  {
    id: '3',
    value: 'only_posts',
    content: 'Пост',
  },
];

export const BUTTONS_FILTERS_MY_PAGE: ButtonFilter[] = [
  {
    id: 1,
    label: 'Опубликованные',
    value: 'is_published',
  },
  // {
  //   id: 2,
  //   label: 'Черновик',
  //   value: 'is_draft',
  // },
  // {
  //   id: 3,
  //   label: 'Отложенные',
  //   value: 'is_deferred',
  // },
  {
    id: 4,
    label: 'Архивированные',
    value: 'is_archive',
  },
];

export const BUTTONS_FILTERS_TECHSUPPORT_ADMIN: ButtonFilter[] = [
  {
    id: 1,
    label: 'Жалобы на публикации',
    value: 'published',
  },
  {
    id: 2,
    label: 'Жалобы на комментарии',
    value: 'draft',
  },
  {
    id: 3,
    label: 'Чат',
    value: 'postponed',
  },
];

export const pathPage: Record<string, string> = {
  profile: ScreenRoute.PROFILE,
  articles: ScreenRoute.FEED,
  subscriptions: ScreenRoute.SUBSCRIPTIONS,
  chat: ScreenRoute.CHAT,
  favorites: ScreenRoute.FAVORITES,
  support: ScreenRoute.SUPPORT,
  techsupport: ScreenRoute.TECH_SUPPORT,
  premoderation: ScreenRoute.PREMODERATION,
  publications: ScreenRoute.PUBLICATIONS,
  users: ScreenRoute.USERS,
  publication: ScreenRoute.PUBLICATION,
};

export const UserRoles: Record<UserModelEnum, string> = {
  [UserModelEnum.ADMIN]: 'admin',
  [UserModelEnum.SUPPORT]: 'support',
  [UserModelEnum.USER]: 'user',
};

export type TypeListArticle =
  | 'is_new'
  | 'is_trend'
  | 'is_published'
  | 'is_deferred'
  | 'is_draft'
  | 'is_recommended'
  | 'is_favorite'
  | 'is_following'
  | 'published'
  | 'draft'
  | 'postponed'
  | 'is_archive';

export type FeedTypeArticle = 'posts_and_articles' | 'only_posts' | 'only_articles';
