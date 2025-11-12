import React from 'react';

import { CardBody, CardBodyProps } from '@material-tailwind/react';

type Props = CardBodyProps & React.RefAttributes<HTMLDivElement>;

export const CustomCardBody: React.FC<Props> = ({ children, ...rest }) => {
  return <CardBody {...rest}>{children}</CardBody>;
};
