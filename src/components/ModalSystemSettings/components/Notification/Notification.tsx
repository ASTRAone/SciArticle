import React from 'react';

import { CustomTypography } from '@components/_shared/Typography';
import { Icon } from '@components/_shared/Icon';
import { CustomCheckbox } from '@components/_shared/CustomCheckbox';

type Props = {
  onClose: () => void;
};

export const TabNotification: React.FC<Props> = ({ onClose }) => {
  return (
    <div>
      <div className="flex justify-between items-center pb-[20px] border-b border-light-gray-150 pb-[20px] pl-[20px] pr-[20px] pb-[7px] pt-[15px] mb-[30px]">
        <CustomTypography variant="h4">Уведомления</CustomTypography>
        <Icon
          type="close"
          className="cursor-pointer"
          onClick={onClose}
        />
      </div>
      <div className="flex flex-col">
        <CustomCheckbox label="Лайки на публикациях" />
        <CustomCheckbox label="Новые комментарии" />
        <CustomCheckbox label="Ответы на комментарии" />
        <CustomCheckbox label="Новые публикации авторов" />
        <CustomCheckbox label="Диалоги" />
      </div>
    </div>
  );
};
