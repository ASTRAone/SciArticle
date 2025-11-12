import React from 'react';

import { Icon } from '@components/_shared/Icon';
import { CustomTypography } from '@components/_shared/Typography';

// TODO добавить сокращение текста
export const ItemBlackList: React.FC = () => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-[15px]">
        <Icon type="default-author" />
        <CustomTypography>bratskih</CustomTypography>
      </div>
      <Icon
        type="restore"
        className="cursor-pointer text-light-gray-250"
        color=""
      />
    </div>
  );
};
