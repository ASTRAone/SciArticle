import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { ScreenRoute } from '@src/types/Screen.routes.enum';
import { useGetRecommendUsersQuery } from '@src/redux/trends/trends';

import { CustomTypography } from '@components/_shared/Typography';
import { CustomSpinner } from '@components/_shared/Spinner';

import { PopularAuthorsItem } from './components/PopularAuthorsItem';

type RecommendUsersProps = {
  user: string | undefined;
};

export const PopularAuthors: React.FC<RecommendUsersProps> = ({ user }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data: recommend_users } = useGetRecommendUsersQuery({
    user_id: user,
  });

  const onNavigateToUser = (id: string) => {
    navigate(`/${ScreenRoute.USER}/${id}`);
  };

  return (
    <div className="flex flex-col gap-[4px] rounded-2xl w-[240px] pt-[15px] pb-[9px] px-[12px] bg-white">
      <CustomTypography className="uppercase text-center text-blue-700 font-medium text-sm whitespace-nowrap">
        {t('sidebar.popular.popularAuthors')}
      </CustomTypography>
      {recommend_users ? (
        <>
          {recommend_users.map(({ first_name, last_name, profile, status }, index) => (
            <div
              key={index}
              onClick={() => onNavigateToUser(profile.id)}
            >
              <PopularAuthorsItem
                name={first_name + ' ' + last_name}
                avatar={profile.profile_picture}
                statusFollow={status}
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
  );
};
