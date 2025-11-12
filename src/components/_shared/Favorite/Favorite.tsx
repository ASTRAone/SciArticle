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

export const Favorite: React.FC<Props> = ({ count, classNameIcon, size, onClick = () => {} }) => {
  return (
    <div
      className="flex items-center gap-[7px]"
      onClick={onClick}
    >
      <Icon
        type="add-favorite"
        size={size}
        className={`${classNameIcon}  cursor-pointer`}
      />
      <CustomTypography className="text-dark-primary-100">{count}</CustomTypography>
    </div>
  );
};
