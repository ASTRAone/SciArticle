import React from 'react';

import { CustomTypography } from '@components/_shared/Typography';
import { Icon } from '@components/_shared/Icon';

import { ItemBlackList } from '../ItemBlackList';

type Props = {
  onClose: () => void;
};

export const TabBlackList: React.FC<Props> = ({ onClose }) => {
  return (
    <div>
      <div className="flex justify-between items-center pb-[20px] border-b border-light-gray-150 pb-[20px] pl-[20px] pr-[20px] pb-[7px] pt-[15px] mb-[30px]">
        <CustomTypography variant="h4">Черный список</CustomTypography>
        <Icon
          type="close"
          className="cursor-pointer"
          onClick={onClose}
        />
      </div>
      <div className="flex flex-col gap-[20px] mt-[15px] mr-[20px] mb-[20px] ml-[15px] border border-light-gray-150 rounded-2xl p-[20px]">
        <ItemBlackList />
      </div>
    </div>
  );
};
