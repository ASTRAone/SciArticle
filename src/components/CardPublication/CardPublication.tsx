import React, { useCallback, useMemo, useState } from 'react';

import { eUserRoles } from '@src/redux/auth/auth';
import { IFeed } from '@src/types/Feed';

import { useAuthorized } from '@hooks/useAuthorized';
import { usePopupControls } from '@hooks/usePopupControls';
import { useUserRole } from '@hooks/useUserRole';

import LastSeen from '@components/LastSeen/LastSeen';
import { Chip } from '@components/MainFeed/components/Chip/Chip';
import { Bookmark } from '@components/_shared/Bookmark/Bookmark';
import { CustomButton } from '@components/_shared/Button';
import { Icon } from '@components/_shared/Icon';
import { Like } from '@components/_shared/Like';
import { CustomMenu, Data } from '@components/_shared/Menu';
import { ModalConfirmProfile } from '@components/_shared/ModalConfirmProfile';
import { CustomTypography } from '@components/_shared/Typography';
import { Views } from '@components/_shared/ViewsBlock';

type Props = {
  data: IFeed;
  classNameIcon?: string;
  classNameMenu?: string;
  classNameText?: string;
  isMyProfile?: boolean;
  onFollowUser?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, idUser: string) => void;
  onUnFollowUser?: (idUser: string) => void;
  onNavigateToPublication?: (id: string) => void;
  onNavigateToUser?: (id: string) => void;
  onFavorite?: (id: string) => void;
  onUnFavorite?: (id: string) => void;
  inArchivePublication?: (id: string) => void;
  unArchivePublication?: (id: string) => void;
};

export enum MenuTypes {
  FAVORITE = 'FAVORITE',
  UN_FAVORITE = 'UN_FAVORITE',
  UN_SUBSCRIBE = 'UN_SUBSCRIBE',
  IN_ARCHIVE = 'IN_ARCHIVE',
  UN_ARCHIVE = 'UN_ARCHIVE',
}

const DEFAULT_POST = '../../src/assets/images/post.png';
const DEFAULT_ARTICLE = '../../src/assets/images/article.png';
const DEFAULT_AVATAR = '../../src/assets/images/avatar-empty.png';

export const CardPublication: React.FC<Props> = React.memo(
  ({
    data,
    classNameIcon,
    classNameMenu,
    classNameText,
    isMyProfile = false,
    onNavigateToPublication,
    onNavigateToUser,
    onFollowUser,
    onUnFollowUser,
    onFavorite,
    onUnFavorite,
    inArchivePublication,
    unArchivePublication,
  }) => {
    const {
      article,
      post,
      topics,
      name,
      author,
      user_id,
      created_at,
      photo,
      description_work,
      likes_count,
      is_saved_to_favorite,
      views_count,
      favorites_count,
      is_liked_by_current_user,
      is_author_me,
      is_archive,
    } = data;
    const defaultImage = post !== null ? DEFAULT_POST : DEFAULT_ARTICLE;
    const isFollow = author?.status === 'following';

    // TODO: переделать на switch
    const countForViews = views_count >= 2 && views_count <= 4;
    const multipleViews = countForViews ? 'просмотра' : 'просмотров';

    const { role } = useUserRole();
    const isAuthorized = useAuthorized();

    const [hoverSubscribe, setHoverSubscribe] = useState(false);
    const { isOpened, openPopup, closePopup } = usePopupControls();

    const topicsChips = useMemo(() => {
      return topics.map(({ name, code }) => (
        <Chip
          key={code}
          text={name}
          className="py-[4px] px-[10px] bg-primary-100 text-white"
        />
      ));
    }, [topics]);

    const CARD_MENU_OPTIONS_ARTICLE: Data[] = useMemo(
      () => [
        {
          label: 'Сохранить',
          value: MenuTypes.FAVORITE,
          iconType: 'bookmark',
          isActive: !is_saved_to_favorite && !is_archive,
        },
        {
          label: 'Удалить из избранного',
          value: MenuTypes.UN_FAVORITE,
          iconType: 'unfavorite',
          isActive: is_saved_to_favorite,
        },
        {
          label: 'Отписаться',
          value: MenuTypes.UN_SUBSCRIBE,
          iconType: 'crossed-message',
          isActive: isFollow && !is_author_me,
        },
        {
          label: 'Архивировать',
          value: MenuTypes.IN_ARCHIVE,
          iconType: 'archive',
          isActive: is_author_me && !is_archive,
        },
        {
          label: 'Разорхивировать',
          value: MenuTypes.UN_ARCHIVE,
          iconType: 'archive',
          isActive: is_author_me && is_archive,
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
      ],
      [is_saved_to_favorite, favorites_count, isFollow],
    );

    const FILTERED_CARD_MENU_OPTIONS_ARTICLE = CARD_MENU_OPTIONS_ARTICLE.filter(
      (option) => option.isActive,
    );

    const onClickItem = useCallback(
      async (value: MenuTypes) => {
        switch (value) {
          case MenuTypes.FAVORITE:
            if ([eUserRoles.UNVERIFIDED_USER].includes(role as eUserRoles)) {
              openPopup();
              return;
            }
            onFavorite?.(data.id);
            return;

          case MenuTypes.UN_FAVORITE:
            if ([eUserRoles.UNVERIFIDED_USER].includes(role as eUserRoles)) {
              openPopup();
              return;
            }
            onUnFavorite?.(data.id);
            return;

          case MenuTypes.UN_SUBSCRIBE:
            if ([eUserRoles.UNVERIFIDED_USER].includes(role as eUserRoles)) {
              openPopup();
              return;
            }

            if (user_id) {
              await onUnFollowUser?.(user_id);
            }
            return;

          case MenuTypes.IN_ARCHIVE:
            if ([eUserRoles.UNVERIFIDED_USER].includes(role as eUserRoles)) {
              openPopup();
              return;
            }

            inArchivePublication?.(data.id);
            return;

          case MenuTypes.UN_ARCHIVE:
            if ([eUserRoles.UNVERIFIDED_USER].includes(role as eUserRoles)) {
              openPopup();
              return;
            }

            unArchivePublication?.(data.id);
            return;

          default:
            return;
        }
      },
      [user_id, data.id],
    );

    const onFollow = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if ([eUserRoles.UNVERIFIDED_USER].includes(role as eUserRoles)) {
        e.stopPropagation();
        openPopup();
        return;
      }

      if (user_id) {
        onFollowUser?.(e, user_id);
      }
    };

    return (
      <>
        <div
          className="flex bg-white rounded-lg border-r-[10px] border-transparent hover:border-primary-100 cursor-pointer transition-colors"
          onClick={() => onNavigateToPublication?.(data.id)}
        >
          <div
            className={
              photo !== null ? 'flex justify-center' : 'flex w-[245px] justify-center items-center'
            }
          >
            <img
              className="rounded-l-lg max-w-[200px] object-cover"
              src={photo !== null ? photo : defaultImage}
              alt="post"
            />
          </div>
          <div className="flex flex-col justify-between w-full mr-[15px]">
            <div className="pl-7 py-3.5 mr-[40px] w-full">
              <div className="flex items-center mb-2.5 justify-between">
                {author && author?.profile && (
                  <div
                    className="flex items-center gap-3.5"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigateToUser?.(author?.profile?.id);
                    }}
                    onMouseEnter={() => setHoverSubscribe(true)}
                    onMouseLeave={() => setHoverSubscribe(false)}
                  >
                    <img
                      className="rounded-full w-[38px] h-[36px]"
                      src={author?.profile?.profile_picture ?? DEFAULT_AVATAR}
                      alt="user"
                    />
                    <div>
                      <CustomTypography className="mb-[2px] leading-none text-black">
                        {author.first_name} {author.last_name}
                      </CustomTypography>
                      {isAuthorized && !isMyProfile && (
                        <CustomTypography className="text-xs leading-none text-blue-gray-400">
                          {!isFollow ? `${views_count} ${multipleViews}` : 'Вы подписаны'}
                        </CustomTypography>
                      )}
                    </div>
                    {isAuthorized && hoverSubscribe && !is_author_me && !isFollow && user_id && (
                      <CustomButton
                        className="text-sm h-[36px] flex justify-center"
                        onClick={onFollow}
                      >
                        Подписаться
                      </CustomButton>
                    )}
                  </div>
                )}
                {isAuthorized && FILTERED_CARD_MENU_OPTIONS_ARTICLE.length > 0 && (
                  <CustomMenu
                    data={FILTERED_CARD_MENU_OPTIONS_ARTICLE}
                    trigger={<Icon type="ellipsis" />}
                    menuProps={{ placement: 'bottom-end' }}
                    classNameIcon={classNameIcon}
                    classNameMenu={classNameMenu}
                    classNameText={classNameText}
                    onClick={onClickItem}
                  />
                )}
              </div>

              <div className="flex items-center gap-[11px]">
                {article == null && post !== null && (
                  <Chip
                    key="post"
                    text="Пост"
                    className="py-[4px] px-[10px] bg-sub-primary-100 text-ellipsis text-black"
                  />
                )}
                {topicsChips}
              </div>

              <div className="my-[10px]">
                <CustomTypography
                  variant="lead"
                  className="!line-clamp-2 text-lg uppercase font-extrabold text-block leading-none mb-[10px]"
                >
                  {name}
                </CustomTypography>
                <CustomTypography
                  variant="small"
                  className="!line-clamp-5 max-h-[105px] min-w-[0px] max-w-[850px]"
                >
                  {description_work}
                </CustomTypography>
              </div>
            </div>
            <div className="pl-7 mb-[10px] mr-[40px] w-full">
              <CustomTypography className="text-xs text-blue-gray-400">
                <LastSeen date={Date.parse(created_at)} />
              </CustomTypography>
              <div className="flex items-center mt-[10px] justify-between">
                <div className="flex items-center gap-[15px]">
                  <Like
                    count={likes_count}
                    classNameIcon={`${
                      is_liked_by_current_user
                        ? 'text-primary-hover-100'
                        : 'text-blue-700 opacity-30'
                    }`}
                  />
                  {/* <Comments count={19} /> */}
                </div>
                <div className="flex gap-[7px] items-center">
                  <Bookmark count={favorites_count} />
                  <Views count={views_count} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {isOpened && (
          <ModalConfirmProfile
            opened={isOpened}
            onClose={closePopup}
          />
        )}
      </>
    );
  },
);
