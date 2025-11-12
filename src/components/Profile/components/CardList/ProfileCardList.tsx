import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Virtuoso, VirtuosoHandle } from 'react-virtuoso';

import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { useResizeHeight } from '@hooks/useResizeHeigth';

import { CardPublication } from '@components/CardPublication';
import { Pagination } from '@components/_shared/Pagination';
import {
  useArchivePublicationMutation,
  useUnArchivePublicationMutation,
} from '@src/redux/article/article';
import { IFeed } from '@src/types/Feed';
import { UUID } from '@utils/common';

type Props = {
  data: IFeed[];
  page: number;
  pages: number;
  onChangePage: (page: number) => void;
};

export const ProfileCardList: React.FC<Props> = ({ data, page = 0, pages = 0, onChangePage }) => {
  const navigate = useNavigate();
  const { height } = useResizeHeight();
  const virtuoso = useRef<VirtuosoHandle>(null);

  // Mutations
  const [inArchive] = useArchivePublicationMutation();
  const [unArchive] = useUnArchivePublicationMutation();

  useEffect(() => {
    if (virtuoso && virtuoso?.current) {
      virtuoso?.current?.scrollToIndex({
        align: 'start',
        behavior: 'smooth',
        index: 0,
      });
    }
  }, [page]);

  const onNavigate = (id: string) => {
    navigate(`/${ScreenRoute.PUBLICATION}/${id}`);
  };

  const onNavigateToUser = (id: string) => {
    navigate(`/${ScreenRoute.USER}/${id}`);
  };

  const inArchivePublication = async (publication_id: UUID) => {
    if (publication_id) {
      await inArchive({
        publication_id,
      });
    }
  };

  const unArchivePublication = async (publication_id: UUID) => {
    if (publication_id) {
      await unArchive({
        publication_id,
      });
    }
  };

  const renderPagination = () => (
    <div className="flex justify-center items-center pb-[30px]">
      <Pagination
        page={page}
        pages={pages}
        onChangePage={onChangePage}
      />
    </div>
  );

  return (
    <div
      className="flex flex-col gap-[15px]"
      style={{ height: `${height - 500}px` }}
    >
      <Virtuoso
        data={data}
        ref={virtuoso}
        components={{ Footer: renderPagination }}
        itemContent={(index, card) => {
          return (
            <div className="mr-[10px] mb-[15px]">
              <CardPublication
                isMyProfile
                key={card.id}
                data={card}
                onNavigateToPublication={onNavigate}
                onNavigateToUser={onNavigateToUser}
                inArchivePublication={inArchivePublication}
                unArchivePublication={unArchivePublication}
              />
            </div>
          );
        }}
      />
    </div>
  );
};
