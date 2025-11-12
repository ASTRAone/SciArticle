import React from 'react';

import { Navbar, NavbarProps } from '@material-tailwind/react';

type Props = NavbarProps & React.RefAttributes<HTMLDivElement>;

export const CustomNavBar: React.FC<Props> = ({ children, ...rest }) => {
  return <Navbar {...rest}>{children}</Navbar>;
};

export type { Props as CustomNavBarProps };
