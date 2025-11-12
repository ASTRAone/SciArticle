import React from 'react';

import { List, ListProps } from '@material-tailwind/react';

type Props = ListProps &
  React.RefAttributes<HTMLDivElement> & {
    placeholder?: string;
  };

export const PanelList: React.FC<Props> = ({ children, placeholder, ...rest }) => {
  return (
    <List
      placeholder={placeholder}
      {...rest}
    >
      {children}
    </List>
  );
};
