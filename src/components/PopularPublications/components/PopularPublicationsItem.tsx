import React from 'react';

import { Icon } from '@components/_shared/Icon';
import { CustomTypography } from '@components/_shared/Typography';

type PropsShortDocument = {
  // icon?: string;
  author: any;
  text: string;
  // countLikes: number;
  // countComments: number;
};

export const PopularPublicationsItem: React.FC<PropsShortDocument> = ({ text, author }) => {
  return (
    <div className="flex flex-col gap-[4px] w-max-[205px] px-[6px]">
      <div className="flex items-center gap-[7px]">
        {author.profile?.profile_picture ? (
          <img
            className="rounded-full w-[30px] h-[30px]"
            src={author && author?.profile.profile_picture}
            alt="user"
          />
        ) : (
          <Icon
            type="default-author"
            size="xxl"
          />
        )}
        <CustomTypography className="text-sm">
          {author.first_name} {author.last_name}
        </CustomTypography>
      </div>
      <CustomTypography className="!line-clamp-2 leading-normal cursor-pointer text-small">
        {text}
      </CustomTypography>

      {/* <div className="flex gap-[15px] items-center">
        <Like count={2} />
        <Comments count={4} />
      </div> */}
    </div>
  );
};
