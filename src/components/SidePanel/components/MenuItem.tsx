import React from 'react';

import { pathPage } from '@utils/constants';

import { useProfileInfo } from '@src/AuthProvider';

import { LinkButton, LinkButtonProps } from '@components/_shared/LinkButton/LinkButton';
import { PanelListItem } from '@components/_shared/PanelListItem/PanelListItem';
import { CustomTypography } from '@components/_shared/Typography';
import { Icon } from '@components/_shared/Icon';

import { Menu } from '../SidePanel';

type Props = Omit<Menu, 'id'> &
  LinkButtonProps & {
    isFirst?: boolean;
    isActive?: boolean;
  };

export const MenuItem: React.FC<Props> = (data) => {
  const { iconType, label, to, isFirst, isActive, ...rest } = data;
  const clsFirst = isFirst ? 'mb-[20px]' : '';
  const clsActive = isActive ? 'bg-sub-primary-100 bg-opacity-80' : '';
  const clsActiveMenuItem = isActive ? 'font-semibold' : '';

  const profile = useProfileInfo();

  return (
    <LinkButton
      {...rest}
      to={`/${pathPage[to as string]}/${to === 'profile' ? profile?.user_id : ''}`}
      className={clsFirst}
    >
      <PanelListItem className={`flex py-1.5 px-5 gap-2.5 ${clsActive}`}>
        <div>
          <Icon
            type={iconType}
            className="w-5 text-blue-200"
          />
        </div>
        <CustomTypography
          variant="lead"
          className={`${clsActiveMenuItem}`}
        >
          {label}
        </CustomTypography>
      </PanelListItem>
    </LinkButton>
  );
};
