import React from 'react';

import { TabsBody, TabsBodyProps } from '@material-tailwind/react';

type Props = TabsBodyProps &
  React.RefAttributes<HTMLDivElement> & {
    placeholder?: string;
  };

export const CustomTabsBody: React.FC<Props> = ({ placeholder, ...rest }) => {
  return (
    <TabsBody
      {...rest}
      placeholder={placeholder}
    />
  );
};

export type { Props as PropsCustomTabsBody };
