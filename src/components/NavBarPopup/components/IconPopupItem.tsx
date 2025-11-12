import React from 'react';

import { IconTypes } from '@components/_shared/Icon/IconsDictionary';
import { Icon } from '@components/_shared/Icon';

type Props = {
  iconType: IconTypes;
};

export const IconPopupItem: React.FC<Props> = ({ iconType }) => {
  switch (iconType) {
    case 'setting':
      return (
        <div className="border-dark-primary-200 group-hover:border-white border rounded-full">
          <Icon
            type={iconType}
            size="xxl"
            className="group text-dark-primary-200 group-hover:text-white group-hover:opacity-100"
          />
        </div>
      );

    case 'out':
      return (
        <div className="pl-[4px] py-[2px] bg-blue-gray-50 rounded-full w-[28px] h-[28px] flex items-center justify-center group-hover:bg-transparent">
          <Icon
            type={iconType}
            size="xxl"
            className="text-dark-primary-100 group-hover:text-white"
          />
        </div>
      );

    default:
      return (
        <div className="p-[2px] bg-blue-gray-50 rounded-full w-[28px] h-[28px] flex items-center justify-center group-hover:bg-primary-100">
          <Icon
            type={iconType}
            size="xxl"
            className="text-dark-primary-100 group-hover:text-white"
          />
        </div>
      );
  }
};
