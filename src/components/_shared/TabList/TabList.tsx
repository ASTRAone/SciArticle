import React from 'react';

import { Tabs, TabsProps } from '@material-tailwind/react';

type Props = TabsProps;

export const TabList: React.FC<Props> = ({ children, ...rest }) => {
  return <Tabs {...rest}>{children}</Tabs>;
};

export type { Props as PropsTabs };
