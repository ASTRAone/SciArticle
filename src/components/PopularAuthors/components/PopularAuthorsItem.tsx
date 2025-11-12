import React, { useState } from 'react';

import { CustomTypography } from '@components/_shared/Typography';
import { Icon } from '@components/_shared/Icon';

type Props = {
  avatar: string;
  name: string;
  statusFollow?: string;
};

export const PopularAuthorsItem: React.FC<Props> = ({ avatar, name, statusFollow }) => {
  const [status, setStatus] = useState(statusFollow === 'not_following');
  return (
    <div className="flex items-center justify-between py-[7px] cursor-pointer">
      <div className="flex items-center gap-[9px] m-[6px]">
        <img
          className="rounded-full w-[38px] h-[36px]"
          src={avatar ? avatar : '../../src/assets/images/user_default.png'}
          alt="user"
        />
        <CustomTypography className="font-normal text-sm">{name}</CustomTypography>
      </div>
      {status ? (
        <Icon
          className="text-transparent cursor-pointer"
          type="checkmark"
          size="xxxl"
          onClick={(e) => {
            e.stopPropagation();
            setStatus((prev) => !prev);
          }}
        />
      ) : (
        <Icon
          className="text-transparent cursor-pointer"
          type="circle-plus"
          size="xxxl"
          onClick={(e) => {
            e.stopPropagation();
            setStatus((prev) => !prev);
          }}
        />
      )}
    </div>
  );
};
