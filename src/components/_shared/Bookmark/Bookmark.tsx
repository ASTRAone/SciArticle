import React from 'react';

import { IconSizes } from '@utils/common';

import { Icon } from '../Icon';
import { CustomTypography } from '../Typography';

type Props = {
  count: number;
  size?: IconSizes;
  classNameIcon?: string;
  onClick?: () => void;
};

export const Bookmark: React.FC<Props> = ({ count, classNameIcon, size, onClick = () => {} }) => {
  return (
    <div
      className="flex items-center gap-[7px]"
      onClick={onClick}
    >
      <Icon
        type="bookmark-light"
        size={size}
        className={`${classNameIcon}  cursor-pointer`}
      />
      <CustomTypography className="text-blue-50">{count}</CustomTypography>
    </div>
  );
};
