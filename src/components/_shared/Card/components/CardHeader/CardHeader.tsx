import React from 'react';

import { CardHeader, CardHeaderProps } from '@material-tailwind/react';

type Props = CardHeaderProps & React.RefAttributes<HTMLDivElement>;

export const CustomCardHeader: React.FC<Props> = ({ children, ...rest }) => {
  return <CardHeader {...rest}>{children}</CardHeader>;
};
