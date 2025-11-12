import React from 'react';
import { useNavigate } from 'react-router-dom';

import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { CardPublication } from '@components/CardPublication';
import { IArticleResponse } from '@src/types/Feed';

type Props = {
  data?: IArticleResponse;
};

export const ProfileCardList: React.FC<Props> = ({ data }) => {
  const navigate = useNavigate();

  const onNavigate = (id: string) => {
    navigate(`/${ScreenRoute.PUBLICATION}/${id}`);
  };

  return (
    <div className="overflow-y-auto flex flex-col gap-[15px]">
      {data?.items.map((article, index) => (
        <>
          <CardPublication
            key={index}
            data={article}
            onNavigateToPublication={onNavigate}
          />
        </>
      ))}
    </div>
  );
};
