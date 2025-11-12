import React, { ChangeEvent } from 'react';

import { IconTypes } from '../Icon/IconsDictionary';
import { Icon } from '../Icon';

type Props = { className?: string };

export const EmptyData: React.FC<Props> = ({ className, ...rest }) => {
  return (
    <div className="flex justify-center items-center w-full h-[40vh]">
      <div className="flex gap-3">
        <Icon
          className="w-[18px] h-[14px]"
          type="find"
        />
        <span>Нет данных</span>
      </div>
    </div>
  );
};
