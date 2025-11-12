import React from 'react';
// import { useTranslation } from 'react-i18next';

import { View } from '@utils/common';
import { TypeListArticle, UserRoles } from '@utils/constants';
import { color } from '@material-tailwind/react/types/components/button';

import { CustomButton } from '../Button';

type Item = {
  id: number | string;
  value: TypeListArticle;
  label: string;
};

type Props = {
  data: Item[];
  view?: View;
  activeFilter: TypeListArticle;
  onChange: (value: TypeListArticle) => void;
};

export const ROLES_THEME: { [userModel: string]: string } = {
  [UserRoles.ADMIN]: 'black',
  [UserRoles.SUPPORT]: 'light-blue',
  [UserRoles.USER]: 'light-blue',
};

export const FiltersBtn: React.FC<Props> = ({ data, view = 'user', activeFilter, onChange }) => {
  const handleChangeFilter = (value: TypeListArticle) => {
    return () => {
      onChange(value);
    };
  };

  return (
    <div className="flex gap-2.5">
      {data.map((item) => {
        const active = item.value === activeFilter;
        const variant = active ? 'filled' : 'outlined';
        const color = active ? ROLES_THEME[view] : 'white';
        return (
          <CustomButton
            className={active ? 'border shadow-none' : 'border-light-blue-600 bg-sub-primary-100'}
            variant={variant}
            color={color as color}
            key={item.id}
            onClick={handleChangeFilter(item.value)}
          >
            {item.label}
          </CustomButton>
        );
      })}
    </div>
  );
};
