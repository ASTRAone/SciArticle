import React from 'react';

import { TabsHeader, TabsHeaderProps } from '@material-tailwind/react';

type Props = TabsHeaderProps &
  React.RefAttributes<HTMLUListElement> & {
    placeholder?: string;
  };

export const CustomTabsHeader: React.FC<Props> = ({ placeholder, ...rest }) => {
  return (
    <TabsHeader
      {...rest}
      placeholder={placeholder}
    />
  );
};

export type { Props as PropsCustomTabsHeader };
