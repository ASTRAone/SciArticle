import React, { useLayoutEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ButtonFilter } from '@utils/common';
import { FeedTypeArticle, OPTIONS_FILTER, TypeListArticle } from '@utils/constants';

import { useProfileInfo } from '@src/AuthProvider';
import { eUserRoles } from '@src/redux/auth/auth';
import { useAppSelector } from '@src/redux/store';

import { useAuthorized } from '@hooks/useAuthorized';
import { useDebounce } from '@hooks/useDebounce';
import { usePopupControls } from '@hooks/usePopupControls';
import { useUserRole } from '@hooks/useUserRole';

import { PopularAuthors } from '@components/PopularAuthors';
import { PopularPublications } from '@components/PopularPublications';
import { CustomButton } from '@components/_shared/Button';
import { EmptyData } from '@components/_shared/EmptyData/EmptyData';
import { FiltersBtn } from '@components/_shared/FiltersBtn';
import { Icon } from '@components/_shared/Icon';
import { IconTypes } from '@components/_shared/Icon/IconsDictionary';
import { ModalTematics } from '@components/_shared/ModalTematics/ModalTematics';
import { CustomSelect } from '@components/_shared/Select';

import { useGetArticlesQuery } from '@src/redux/article/article';
import { ArticleFeedListCard } from './components/ArticleFeedListCard';
import { ModalCreatePublication, VariantPublication } from './components/ModalCreatePublication';

export type DataDialog = {
  label: string;
  iconType: IconTypes;
  value: VariantPublication;
};

export const MainFeed: React.FC = () => {
  const { t } = useTranslation();
  const { isOpened, openPopup, closePopup } = usePopupControls();
  const {
    isOpened: isOpenedTematics,
    openPopup: openPopupTematics,
    closePopup: closePopupTematics,
  } = usePopupControls();
  const profile = useProfileInfo();
  const isAuthorized = useAuthorized();
  const { role } = useUserRole();

  const [activeFilterBtn, setActiveFilterBtn] = useState<TypeListArticle>('is_new');
  const [selectFilter, setSelectFilter] = useState<FeedTypeArticle | undefined>(
    'posts_and_articles',
  );

  const isHasTematics = useMemo(() => (profile && profile?.topics?.length > 0) ?? false, [profile]);

  const { searchText } = useAppSelector((store) => store.publicationSlice);
  const valueDebounce = useDebounce(searchText, 500);

  const BUTTONS_FILTERS_LIST: ButtonFilter[] = useMemo(
    () => [
      {
        id: 1,
        label: 'Новые',
        value: 'is_new',
        isActive: true,
      },
      {
        id: 2,
        label: 'Рекомендованные',
        value: 'is_recommended',
        isActive: isAuthorized,
      },
      {
        id: 3,
        label: 'В тренде',
        value: 'is_trend',
        isActive: true,
      },
    ],
    [isAuthorized],
  );

  const [params, setParams] = useState({
    feed_type: activeFilterBtn,
    feed_contains: 'posts_and_articles',
    page: 1,
    search_query: valueDebounce,
    user_id: profile?.user_id,
    size: 15,
  });

  const { data: articles } = useGetArticlesQuery(params, {});

  const filteredBtnsFilter = useMemo(
    () => BUTTONS_FILTERS_LIST.filter((btn) => btn.isActive),
    [BUTTONS_FILTERS_LIST],
  );

  useLayoutEffect(() => {
    setParams({
      ...params,
      page: 1,
      search_query: valueDebounce,
    });
  }, [valueDebounce]);

  const onChangeSelectFilter = (value?: string) => {
    setParams({
      ...params,
      feed_contains: value as string,
      page: 1,
    });
    setSelectFilter(value as FeedTypeArticle);
  };

  const onChangeFilterButtons = (type: TypeListArticle) => {
    if (type === 'is_recommended' && !isHasTematics) {
      openPopupTematics();
      return;
    }
    setParams({
      ...params,
      page: 1,
      feed_type: type,
    });
    setActiveFilterBtn(type);
  };

  const onChangePage = (page: number) => {
    setParams({
      ...params,
      page,
    });
  };

  return (
    <>
      <div>
        <div className="flex justify-between items-center">
          <div className="flex gap-2.5">
            <CustomSelect
              label={t('articleFeed.labels.select')}
              options={OPTIONS_FILTER}
              classNameOptions="hover:bg-blue-gray-100 focus:bg-blue-100"
              onChange={onChangeSelectFilter}
              value={selectFilter}
            />
            <FiltersBtn
              data={filteredBtnsFilter}
              onChange={onChangeFilterButtons}
              activeFilter={activeFilterBtn}
            />
          </div>

          {isAuthorized && [eUserRoles.SCI_ADMIN, eUserRoles.USER].includes(role as eUserRoles) && (
            <CustomButton
              onClick={openPopup}
              actions={[
                {
                  icon: (
                    <Icon
                      className="w-[18px] h-[14px]"
                      type="plus"
                    />
                  ),
                  align: 'left',
                },
              ]}
            >
              {t('common.publish')}
            </CustomButton>
          )}
        </div>

        <div className="flex gap-[15px] mt-[10px]">
          {articles?.items && articles?.items?.length > 0 ? (
            <ArticleFeedListCard
              data={articles?.items ?? []}
              pages={articles.pages}
              page={params.page}
              onChangePage={onChangePage}
            />
          ) : (
            <EmptyData />
          )}
          {isAuthorized && [eUserRoles.SCI_ADMIN, eUserRoles.USER].includes(role as eUserRoles) && (
            <div className="flex flex-col gap-[15px] mt-[10px]">
              <PopularAuthors user={profile?.user_id} />
              <PopularPublications user={profile?.user_id} />
            </div>
          )}
        </div>
      </div>

      {isOpened && (
        <ModalCreatePublication
          open={isOpened}
          closeModal={closePopup}
        />
      )}
      {isOpenedTematics && (
        <ModalTematics
          open={isOpenedTematics}
          onClose={closePopupTematics}
        />
      )}
    </>
  );
};
