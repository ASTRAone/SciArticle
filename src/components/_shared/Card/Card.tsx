import React from 'react';

import { Card, CardProps } from '@material-tailwind/react';

type Props = CardProps & React.RefAttributes<HTMLDivElement>;

export const CustomCard: React.FC<Props> = ({ children, ...rest }) => {
  return <Card {...rest}>{children}</Card>;
};

export type { Props as CustomCardProps };
