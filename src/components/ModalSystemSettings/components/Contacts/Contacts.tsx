import React from 'react';

import { CustomTypography } from '@components/_shared/Typography';
import { Icon } from '@components/_shared/Icon';
import { CustomCheckbox } from '@components/_shared/CustomCheckbox';
import { CustomInput } from '@components/_shared/Input';

type Props = {
  onClose: () => void;
};

export const TabContacts: React.FC<Props> = ({ onClose }) => {
  return (
    <div>
      <div className="flex justify-between items-center pb-[20px] border-b border-light-gray-150 pb-[20px] pl-[20px] pr-[20px] pb-[7px] pt-[15px] mb-[30px]">
        <CustomTypography variant="h4">Контакты</CustomTypography>
        <Icon
          type="close"
          className="cursor-pointer"
          onClick={onClose}
        />
      </div>
      <div className="mb-[30px]">
        <CustomCheckbox label="Показывать на личной странице свой номер телефона" />
      </div>
      <CustomTypography className="text-xs w-full text-center pb-[10px] border-b border-light-gray-150 text-light-gray-200">
        Показывать социальные сети на личной странице
      </CustomTypography>
      <div className="mt-[20px] flex flex-col gap-[10px]">
        <div className="flex w-11/12">
          <CustomCheckbox />
          <CustomInput
            label="Ваш телеграм"
            disabled
          />
        </div>

        <div className="flex w-11/12">
          <CustomCheckbox />
          <CustomInput
            label="Ваш телеграм"
            disabled
          />
        </div>

        <div className="flex w-11/12">
          <CustomCheckbox />
          <CustomInput
            label="Ваш телеграм"
            disabled
          />
        </div>
      </div>
    </div>
  );
};
