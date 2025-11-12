import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { ScreenRoute } from '@src/types/Screen.routes.enum';
import { useGetTrendsQuery } from '@src/redux/trends/trends';

import { CustomTypography } from '@components/_shared/Typography';
import { CustomSpinner } from '@components/_shared/Spinner';

import { PopularPublicationsItem } from './components/PopularPublicationsItem';

type TrendArticles = {
  user: string | undefined;
};

export const PopularPublications: React.FC<TrendArticles> = ({ user }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data: trends } = useGetTrendsQuery(
    {
      feed_type: 'is_trend',
      feed_contains: 'posts_and_articles',
      page: 1,
      user_id: user,
      size: 5,
    },
    { skip: !user },
  );

  const onNavigateToPublication = (id: string) => {
    navigate(`/${ScreenRoute.PUBLICATION}/${id}`);
  };

  return (
    <div className="flex flex-col gap-[4px] rounded-2xl w-[240px] pt-[15px] pb-[9px] px-[11px] bg-white">
      <CustomTypography className="whitespace-nowrap uppercase text-center text-blue-700 text-sm font-medium mb-[15px]">
        {t('sidebar.popular.popularPublications')}
      </CustomTypography>
      <div className="flex flex-col gap-[15px]">
        {trends ? (
          <>
            {trends.items.slice(0, 4).map(({ name, author, id }, index) => (
              <div
                key={index}
                onClick={() => onNavigateToPublication(id)}
              >
                <PopularPublicationsItem
                  text={name}
                  author={author}
                />
              </div>
            ))}
          </>
        ) : (
          <div className="flex justify-center ">
            <CustomSpinner
              className="w-[80px] h-[80px] text-sub-primary-100"
              color="blue"
            />
          </div>
        )}
      </div>
    </div>
  );
};
