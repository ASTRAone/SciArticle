import React from 'react';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';

import { CustomButton } from '../Button';
import { CustomModal } from '../CustomModal';
import { Icon } from '../Icon';
import { CustomTypography } from '../Typography';

type Props = {
  open: boolean;
  onClose: () => void;
  onNavigate: (value: string) => void;
};

export const ModalUnauthorized: React.FC<Props> = ({ open, onClose, onNavigate }) => {
  return (
    <CustomModal
      open={open}
      closeModal={onClose}
      classNameContainer="h-[270px] w-[250px]"
    >
      <div className="flex flex-col items-center">
        <div className="w-full flex items-center">
          <Icon
            type="unauthorized"
            className="flex justify-center w-full"
          />
        </div>
        <CustomTypography className="text-ms0 text-center font-light px-[20px]">
          Зарегистрируйтесь, для использования данных функционалов
        </CustomTypography>
        <div className="flex flex-col gap-1 mt-[10px]">
          <CustomButton
            // className="outline-none w-[250px] border-none"
            variant="filled"
            color="light-blue"
            className="w-[300px]"
            onClick={() => onNavigate(`/${MainRoute.AUTH}/${ScreenRoute.LOGIN}`)}
          >
            Войти
          </CustomButton>
          <CustomButton
            // className="outline-none w-[250px] border-none bg-[#EEEEEE]"
            variant="outlined"
            className="w-[300px]"
            onClick={() => onNavigate(`/${MainRoute.AUTH}/${ScreenRoute.REGISTRATION}`)}
          >
            Создать аккаунт
          </CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};
