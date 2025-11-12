import React from 'react';
import { useTranslation } from 'react-i18next';

import { Menu, MenuHandler, MenuItem, MenuList, MenuProps } from '@material-tailwind/react';

import { MenuTypes } from '@components/CardPublication/CardPublication';

import { Icon } from '../Icon';
import { IconTypes } from '../Icon/IconsDictionary';
import { Line } from '../Line';
import { CustomTypography } from '../Typography';

export type Data = {
  label: string;
  value: MenuTypes;
  iconType: IconTypes;
  isActive?: boolean;
};

type Props = {
  trigger: React.ReactNode;
  data: Data[];
  onClick?: (value: MenuTypes) => void;
  menuProps?: Partial<MenuProps & React.RefAttributes<HTMLButtonElement>>;
  classNameMenu?: string;
  classNameIcon?: string;
  classNameText?: string;
};

export const CustomMenu: React.FC<Props> = ({
  trigger,
  data,
  onClick = () => {},
  menuProps,
  classNameMenu,
  classNameIcon,
  classNameText,
}) => {
  const { t } = useTranslation();
  const handleOnClick = (value: MenuTypes) => {
    // return () => {
    onClick?.(value);
    // };
  };

  return (
    <Menu {...menuProps}>
      <MenuHandler>
        <div className="cursor-pointer">{trigger}</div>
      </MenuHandler>
      <MenuList
        className="flex flex-col p-[7px] rounded-lg"
        placeholder=""
      >
        {data.map(({ label, value, iconType }, index) => {
          const isFirst = index === 0 && data.length > 0 && data.length > 2;
          return (
            <MenuItem
              placeholder=""
              onClick={(e) => {
                e.stopPropagation();
                handleOnClick(value);
              }}
              className={`relative ${classNameMenu}`}
              key={index}
            >
              <div
                className={`flex items-center gap-[25px] ${
                  isFirst ? 'mb-[5px]' : ''
                } ${classNameIcon}`}
              >
                {iconType && (
                  <Icon
                    type={iconType}
                    size="md"
                    className="text-dark-primary-100"
                  />
                )}
                <CustomTypography className={`${classNameText}`}>{t(label)}</CustomTypography>
              </div>
              {isFirst && <Line className="mt-[5px] absolute w-full left-0" />}
            </MenuItem>
          );
        })}
      </MenuList>
    </Menu>
  );
};
