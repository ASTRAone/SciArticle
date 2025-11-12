import React from 'react';

import { CardFooter, CardFooterProps } from '@material-tailwind/react';

type Props = CardFooterProps & React.RefAttributes<HTMLDivElement>;

export const CustomCardFooter: React.FC<Props> = ({ children, ...rest }) => {
  return <CardFooter {...rest}>{children}</CardFooter>;
};
