import React from 'react';

import { Badge, BadgeProps } from '@material-tailwind/react';

type Props = BadgeProps & React.RefAttributes<HTMLDivElement>;

export const CustomBadge: React.FC<Props> = ({ children, className, ...rest }) => {
  return (
    <Badge
      {...rest}
      className={className}
    >
      {children}
    </Badge>
  );
};
