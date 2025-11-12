import React from 'react';

import { IconTypes } from '@components/_shared/Icon/IconsDictionary';
import { CustomTypography } from '@components/_shared/Typography';

import { IconPopupItem } from './IconPopupItem';

type Props = {
  iconType: IconTypes;
  label: string;
  value?: string;
  isFirst?: boolean;
  isLast?: boolean;
  onClick?: () => void;
};

export const NavBarPopupItem: React.FC<Props> = ({ label, iconType, isFirst, isLast, onClick }) => {
  const isOutIcon = iconType === 'out';
  const clsIconOut = isOutIcon
    ? 'hover:bg-dark-primary-100 hover:text-white'
    : 'hover:bg-primary-100 hover:text-white';
  const clsIsFirst = isFirst && 'rounded-t-lg';
  const clsIsLast = isLast && 'rounded-b-lg';

  return (
    <div
      className={`group flex items-center gap-[21px] py-[6px] px-[25px] cursor-pointer ${clsIconOut}
      ${clsIsFirst} ${clsIsLast}`}
      onClick={onClick}
    >
      <IconPopupItem iconType={iconType} />
      <CustomTypography className="text-xs group-hover:text-white">{label}</CustomTypography>
    </div>
  );
};

export type { Props as NavBarPopupItemProps };
