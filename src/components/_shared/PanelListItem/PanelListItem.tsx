import React from 'react';

import { ListItem, ListItemProps } from '@material-tailwind/react';

type Props = ListItemProps & React.RefAttributes<HTMLDivElement>;

export const PanelListItem: React.FC<Props> = ({ children, ...rest }) => {
  return <ListItem {...rest}>{children}</ListItem>;
};
