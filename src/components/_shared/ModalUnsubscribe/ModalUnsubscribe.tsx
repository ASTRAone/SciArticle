import React from 'react';

import { CustomButton } from '../Button';
import { CustomModal } from '../CustomModal';
import { Icon } from '../Icon';
import { CustomTypography } from '../Typography';

type Props = {
  open: boolean;
  onClose: () => void;
  onUnSubscribe: () => void;
};

export const ModalUnsubscribe: React.FC<Props> = ({ open, onClose, onUnSubscribe }) => {
  return (
    <CustomModal
      open={open}
      closeModal={onClose}
    >
      <div className="w-full h-[220px] rounded-lg flex flex-col items-center">
        <div className="w-full flex items-center">
          <Icon
            type="unsubscribe"
            className="flex justify-center w-full"
          />
        </div>
        <CustomTypography className="text-lg font-semibold">Хотите отписаться?</CustomTypography>
        <CustomTypography className="text-xs font-light px-[20px]">
          Публикации автора больше не будут показываться в ленте подписок
        </CustomTypography>
        <div className="flex flex-col gap-1 mt-[10px]">
          <CustomButton
            className="outline-none w-[250px] border-none"
            variant="outlined"
            onClick={onClose}
          >
            Не отписываться
          </CustomButton>
          <CustomButton
            className="outline-none w-[250px] border-none bg-[#EEEEEE]"
            variant="outlined"
            onClick={() => onUnSubscribe?.()}
          >
            Всё равно отписаться
          </CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};
